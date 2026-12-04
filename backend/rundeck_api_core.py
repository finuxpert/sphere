"""Isolated /dev API for Rundeck collections and historical monitoring."""
from __future__ import annotations

import asyncio
import gzip
import json
import os
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.responses import FileResponse, Response, StreamingResponse

from backend.rundeck_alert_incidents import incident_history
from backend.rundeck_consumers import timeline_consumers
from backend.rundeck_evaluation import evaluation_report, monthly_host_preview
from backend.rundeck_incident import performance_incident_summary
from backend.rundeck_infra_api import router as infra_router
from backend.rundeck_job_history import current_sap_jobs, sap_job_history
from backend.rundeck_latest import latest_ready_host_metrics
from backend.rundeck_metrics import render_metrics
from backend.rundeck_monitoring import (
    alert_history,
    collection_history,
    disk_status,
    host_history,
    RETENTION_DAYS,
    timescale_status,
    top_consumer_history,
)
from backend.rundeck_platform import platform_health
from backend.rundeck_store import ROOT, collections, identifier
from backend.rundeck_watchdog import read_events as read_watchdog_events
from backend.rundeck_network_trends import app_network_trend
from backend import rundeck_trend_snapshots as trend_snapshots
from backend.rundeck_trends import (
    collection_timeline,
    collection_timeline_at,
    previous_calendar_month,
    resolve_range,
    trend_series,
    trend_series_bundle,
    validate_custom_window,
)

app = FastAPI(title="SPHERE Rundeck Development", docs_url=None, redoc_url=None)
app.include_router(infra_router)
WIB = ZoneInfo("Asia/Jakarta")
STALE_MINUTES = int(os.getenv("RUNDECK_STALE_MINUTES", "20"))


def _parse_time(value: str) -> datetime:
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        raise HTTPException(400, "Invalid ISO timestamp") from None
    return parsed if parsed.tzinfo else parsed.replace(tzinfo=timezone.utc)


def _wib(value: str | datetime | None) -> str | None:
    if not value:
        return None
    parsed = _parse_time(value) if isinstance(value, str) else value
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(WIB).isoformat()


def _view(row: dict) -> dict:
    expected = row.get("expected_hosts") or []
    received = row.get("received_hosts") or []
    return {
        **row,
        "collection_time_wib": _wib(row.get("finished_at")),
        "host_count": f"{len(received)} of {len(expected) or 5}",
    }


def _latest_ready() -> dict | None:
    return next((item for item in collections() if item.get("status") == "READY"), None)


def _stale(latest_row: dict | None) -> bool:
    if latest_row is None or not latest_row.get("finished_at"):
        return True
    finished = _parse_time(latest_row["finished_at"])
    return datetime.now(timezone.utc) - finished.astimezone(timezone.utc) > timedelta(minutes=STALE_MINUTES)


@app.get("/health")
def health():
    state = ROOT / "poller.json"
    latest_row = _latest_ready()
    ingestion = json.loads(state.read_text()) if state.exists() else {"status": "NOT_CONFIGURED"}
    return {
        "ok": ROOT.is_dir(),
        "source": "rundeck",
        "ingestion": ingestion,
        "latest": _view(latest_row) if latest_row else None,
        "rundeck_stale": _stale(latest_row),
        "stale_after_minutes": STALE_MINUTES,
        "storage": disk_status(ROOT) if ROOT.exists() else {"status": "UNKNOWN"},
        **timescale_status(),
    }


@app.get("/metrics", include_in_schema=False)
def metrics_endpoint():
    payload, content_type = render_metrics(ROOT)
    return Response(content=payload, media_type=content_type)


@app.get("/watchdog/events")
def watchdog_events(limit: int = Query(50, ge=1, le=200)):
    return {"items": read_watchdog_events(limit)}


@app.get("/platform/health")
def platform_health_endpoint():
    try:
        return platform_health(ROOT)
    except Exception as error:
        raise HTTPException(503, f"Platform health unavailable: {type(error).__name__}") from None


@app.get("/analysis/performance")
def performance_analysis():
    try:
        return performance_incident_summary()
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None
    except Exception as error:
        raise HTTPException(503, f"Performance analysis unavailable: {type(error).__name__}") from None


@app.get("/evaluation/workloads")
def workload_evaluation(
    period: str = Query("1d", pattern="^(1d|7d|30d)$"),
    consumer_type: str = Query("ALL", alias="type", pattern="^(ALL|JOB|PROGRAM)$"),
    limit: int = Query(30, ge=1, le=100),
    offset: int = Query(0, ge=0, le=100000),
    q: str = Query("", max_length=512),
    health: str = Query("ALL", pattern="^(ALL|REVIEW|ATTENTION|NORMAL|UNKNOWN)$"),
):
    try:
        return evaluation_report(period=period, consumer_type=consumer_type, limit=limit, offset=offset, query=q, health=health)
    except ValueError as error:
        raise HTTPException(400, str(error)) from None
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None
    except Exception as error:
        raise HTTPException(503, f"Performance evaluation unavailable: {type(error).__name__}") from None


@app.get("/evaluation/workloads/monthly")
def monthly_workload_evaluation(
    month: str = Query(..., pattern=r"^20[0-9]{2}-(0[1-9]|1[0-2])$"),
    week_start: str | None = Query(None, pattern=r"^20[0-9]{2}-[0-9]{2}-[0-9]{2}$"),
    start_date: str | None = Query(None, pattern=r"^20[0-9]{2}-[0-9]{2}-[0-9]{2}$"),
    end_date: str | None = Query(None, pattern=r"^20[0-9]{2}-[0-9]{2}-[0-9]{2}$"),
    start_time: str | None = Query(None, pattern=r"^([01][0-9]|2[0-3]):[0-5][0-9]$"),
    end_time: str | None = Query(None, pattern=r"^([01][0-9]|2[0-3]):[0-5][0-9]$"),
    consumer_type: str = Query("ALL", alias="type", pattern="^(ALL|JOB|PROGRAM)$"),
    limit: int = Query(25, ge=1, le=100),
    offset: int = Query(0, ge=0, le=100000),
    q: str = Query("", max_length=512),
    health: str = Query("ALL", pattern="^(ALL|REVIEW|ATTENTION|NORMAL|UNKNOWN)$"),
    pressure: str = Query("ALL", pattern="^(ALL|CPU|RAM|WP)$"),
    flag: str = Query("ALL", pattern="^(ALL|HIGH_CPU|HIGH_MEMORY|RECURRING)$"),
):
    """Calendar-month workload observations for the SPHERE-only manual Basis report."""
    try:
        return evaluation_report(
            period="custom" if start_date or end_date or start_time is not None or end_time is not None else "week" if week_start else "month", consumer_type=consumer_type, limit=limit,
            offset=offset, query=q, health=health, month=month, pressure=pressure, flag=flag,
            week_start=week_start, start_date=start_date, end_date=end_date, **({"start_time": start_time, "end_time": end_time} if start_time is not None or end_time is not None else {}),
        )
    except ValueError as error:
        raise HTTPException(400, str(error)) from None
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None
    except Exception as error:
        raise HTTPException(503, f"Monthly performance evaluation unavailable: {type(error).__name__}") from None


@app.get("/evaluation/workloads/monthly/hosts")
def monthly_workload_hosts(
    month: str = Query(..., pattern=r"^20[0-9]{2}-(0[1-9]|1[0-2])$"),
    week_start: str | None = Query(None, pattern=r"^20[0-9]{2}-[0-9]{2}-[0-9]{2}$"),
    start_date: str | None = Query(None, pattern=r"^20[0-9]{2}-[0-9]{2}-[0-9]{2}$"),
    end_date: str | None = Query(None, pattern=r"^20[0-9]{2}-[0-9]{2}-[0-9]{2}$"),
    start_time: str | None = Query(None, pattern=r"^([01][0-9]|2[0-3]):[0-5][0-9]$"),
    end_time: str | None = Query(None, pattern=r"^([01][0-9]|2[0-3]):[0-5][0-9]$"),
):
    """Read-only, host-only summary; does not claim workload evaluations are ready."""
    try:
        return monthly_host_preview(month, week_start=week_start, start_date=start_date, end_date=end_date, **({"start_time": start_time, "end_time": end_time} if start_time is not None or end_time is not None else {}))
    except ValueError as error:
        raise HTTPException(400, str(error)) from None
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None
    except Exception as error:
        raise HTTPException(503, f"Monthly host summary unavailable: {type(error).__name__}") from None


@app.get("/collections")
def list_collections(limit: int = Query(50, ge=1, le=500)):
    return {"items": [_view(row) for row in collections()[:limit]]}


@app.get("/collections/latest")
def latest():
    row = _latest_ready()
    if row is None:
        raise HTTPException(404, "No READY collection available")
    return _view(row)


@app.get("/collections/{collection_id}")
def metadata(collection_id: str):
    try:
        if identifier(collection_id.removeprefix("rundeck-")) != collection_id:
            raise ValueError()
    except ValueError:
        raise HTTPException(404, "Collection not found") from None
    path = ROOT / "manifests" / (collection_id + ".json")
    if not path.is_file():
        raise HTTPException(404, "Collection not found")
    return _view(json.loads(path.read_text()))


@app.get("/collections/{collection_id}/raw")
def raw_collection(collection_id: str):
    row = metadata(collection_id)
    path = (ROOT / row.get("raw_path", "missing")).resolve()
    if ROOT.resolve() not in path.parents or not path.is_file():
        raise HTTPException(404, "Raw collection not available")
    headers = {"Cache-Control": "no-store", "Content-Disposition": f'attachment; filename="{collection_id}.log"'}
    if path.suffix == ".gz":
        with gzip.open(path, "rb") as stream:
            return Response(stream.read(), media_type="text/plain", headers=headers)
    return FileResponse(path, media_type="text/plain", filename=collection_id + ".log", headers={"Cache-Control": "no-store"})


@app.get("/history/hosts")
def history_hosts(
    host: str | None = Query(None, max_length=120),
    days: int = Query(7, ge=1, le=90),
    limit: int = Query(20000, ge=1, le=100000),
):
    since = datetime.now(timezone.utc) - timedelta(days=days)
    try:
        return {"since": since, "days": days, "host": host, "items": host_history(host, since, limit)}
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/hosts/latest")
def history_hosts_latest():
    try:
        return latest_ready_host_metrics()
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/trend")
def history_trend(
    range_key: str = Query("24h", alias="range", pattern="^(custom|30m|1h|3h|6h|24h|7d|30d|90d|180d|365d|last_month)$"),
    bucket: str = Query("auto", pattern="^(auto|10m|30m|1h|6h|1d)$"),
    metric: str = Query("cpu", pattern="^(cpu|ram|load|iowait|swap|wp|network_rx|network_tx)$"),
    from_at: str | None = Query(None, max_length=64),
    to_at: str | None = Query(None, max_length=64),
):
    try:
        range_config = resolve_range(range_key)
        until = None
        if range_key == "custom":
            if not from_at or not to_at or bucket != "auto":
                raise ValueError("Custom requires from_at, to_at and bucket=auto")
            from_ts = datetime.fromisoformat(from_at.replace("Z", "+00:00"))
            to_ts = datetime.fromisoformat(to_at.replace("Z", "+00:00"))
            since, until = validate_custom_window(from_ts, to_ts)
        else:
            if from_at or to_at:
                raise ValueError("Explicit dates require range=custom")
            if range_key == "last_month":
                since, until = previous_calendar_month()
            else:
                since = datetime.now(timezone.utc) - timedelta(hours=range_config["hours"])
        network = metric in {"network_rx", "network_tx"}
        # DEV only: a recent precomputed 90D/180D/365D Network payload can be
        # returned as-is. The worker itself always bypasses snapshot reads.
        if network and bucket == "auto" and until is None and range_key in trend_snapshots.RANGES:
            stored = trend_snapshots.load(range_key, metric)
            if stored is not None:
                payload, freshness = stored
                return {**payload, "snapshot": freshness}
        series = (app_network_trend(since, range_key, bucket, metric, until=until)
                  if network else trend_series(since, range_key, bucket, metric, until=until))
        latest_row = None if network else _latest_ready()
        return {
            **series,
            "timezone": "Asia/Jakarta",
            "requested_window_start": since,
            "requested_window_end": until or datetime.now(timezone.utc),
            "configured_retention_days": RETENTION_DAYS,
            "requested_days": round(((until or datetime.now(timezone.utc)) - since).total_seconds() / 86400, 2),
            "latest_collection_at": (series.get("last_observed_at") if network else (latest_row or {}).get("finished_at")),
            "stale_after_minutes": STALE_MINUTES,
            "collection_cadence_seconds": max(60, int(os.getenv("SPHERE_COLLECTION_CADENCE_SECONDS", "600"))),
        }
    except ValueError as error:
        raise HTTPException(400, str(error)) from None
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/trends")
def history_trend_bundle(
    metrics: str = Query("cpu,ram,wp", min_length=3, max_length=40),
    range_key: str = Query("24h", alias="range", pattern="^(custom|30m|1h|3h|6h|24h|7d|30d|90d|180d|365d|last_month)$"),
    bucket: str = Query("auto", pattern="^(auto|10m|30m|1h|6h|1d)$"),
    from_at: str | None = Query(None, max_length=64),
    to_at: str | None = Query(None, max_length=64),
):
    """Share a single host-metric SQL scan across selected chart panels."""
    try:
        metric_keys = metrics.split(",")
        if (not 1 <= len(metric_keys) <= 4
                or len(set(metric_keys)) != len(metric_keys)
                or any(key not in {"cpu", "ram", "wp", "load", "iowait", "swap"} for key in metric_keys)):
            raise ValueError("metrics must list 1-4 unique host metrics")
        range_config = resolve_range(range_key)
        until = None
        if range_key == "custom":
            if not from_at or not to_at or bucket != "auto":
                raise ValueError("Custom requires from_at, to_at and bucket=auto")
            since, until = validate_custom_window(
                datetime.fromisoformat(from_at.replace("Z", "+00:00")),
                datetime.fromisoformat(to_at.replace("Z", "+00:00")),
            )
        else:
            if from_at or to_at:
                raise ValueError("Explicit dates require range=custom")
            if range_key == "last_month":
                since, until = previous_calendar_month()
            else:
                since = datetime.now(timezone.utc) - timedelta(hours=range_config["hours"])
        # Only the default CPU/RAM/WP grouping is precomputed; all custom
        # combinations retain their existing live, source-backed SQL.
        if (metric_keys == ["cpu", "ram", "wp"] and bucket == "auto"
                and until is None and range_key in trend_snapshots.RANGES):
            stored = trend_snapshots.load(range_key, "cpu,ram,wp")
            if stored is not None:
                payload, freshness = stored
                return {**payload, "snapshot": freshness}
        series = trend_series_bundle(since, range_key, bucket, metric_keys, until=until)
        latest_row = _latest_ready()
        for value in series.values():
            value.update({
                "timezone": "Asia/Jakarta",
                "requested_window_start": since,
                "requested_window_end": until or datetime.now(timezone.utc),
                "configured_retention_days": RETENTION_DAYS,
                "requested_days": round(((until or datetime.now(timezone.utc)) - since).total_seconds() / 86400, 2),
                "latest_collection_at": (latest_row or {}).get("finished_at"),
                "stale_after_minutes": STALE_MINUTES,
                "collection_cadence_seconds": max(60, int(os.getenv("SPHERE_COLLECTION_CADENCE_SECONDS", "600"))),
            })
        return {"series": series, "metrics": metric_keys}
    except ValueError as error:
        raise HTTPException(400, str(error)) from None
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None
    except Exception as error:
        raise HTTPException(503, f"Trend bundle unavailable: {type(error).__name__}") from None


@app.get("/history/alerts")
def history_alerts(days: int = Query(7, ge=1, le=90), limit: int = Query(500, ge=1, le=5000)):
    since = datetime.now(timezone.utc) - timedelta(days=days)
    try:
        return {"since": since, "days": days, "items": alert_history(since, limit)}
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/incidents")
def history_incidents(days: int = Query(7, ge=1, le=90), limit: int = Query(200, ge=1, le=1000)):
    since = datetime.now(timezone.utc) - timedelta(days=days)
    try:
        items = incident_history(since, limit=limit)
        active = sum(1 for item in items if item.get("state") == "ACTIVE")
        resolved = sum(1 for item in items if item.get("state") == "RESOLVED")
        return {
            "since": since,
            "days": days,
            "active": active,
            "resolved": resolved,
            "items": items,
        }
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/top-consumers")
def history_top_consumers(days: int = Query(90, ge=1, le=90), limit: int = Query(100, ge=1, le=1000)):
    since = datetime.now(timezone.utc) - timedelta(days=days)
    try:
        return {"since": since, "days": days, "items": top_consumer_history(since, limit)}
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/jobs/current")
def history_current_jobs(
    collection_id: str = Query(..., min_length=1, max_length=96),
    limit: int = Query(50, ge=1, le=100),
    host: str | None = Query(None, max_length=120),
):
    try:
        return current_sap_jobs(collection_id, limit=limit, host=host)
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/job")
def history_job(
    job: str = Query(..., min_length=1, max_length=512),
    host: str | None = Query(None, max_length=120),
    consumer_type: str | None = Query(None, alias="type", pattern="^(JOB|PROGRAM|PROCESS)$"),
    days: int = Query(90, ge=1, le=90),
    limit: int = Query(200, ge=1, le=1000),
):
    since = datetime.now(timezone.utc) - timedelta(days=days)
    try:
        return {
            "since": since,
            "days": days,
            **sap_job_history(job, since, host=host, consumer_type=consumer_type, limit=limit),
        }
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


@app.get("/history/collections")
def history_collections(days: int = Query(90, ge=1, le=90), limit: int = Query(2000, ge=1, le=13000)):
    since = datetime.now(timezone.utc) - timedelta(days=days)
    try:
        items = collection_history(since, limit)
    except RuntimeError:
        items = [_view(row) for row in collections()[:limit]]
    return {"since": since, "days": days, "items": items}


@app.get("/history/timeline")
def history_timeline(
    at: str,
    window_minutes: int = Query(5, ge=1, le=30),
    collection_id: str | None = Query(None, max_length=96),
):
    target = _parse_time(at)
    try:
        resolved_collection_id = collection_id
        if collection_id:
            items = collection_timeline(collection_id)
            correlation_mode = "collection"
        else:
            resolved_collection_id, items = collection_timeline_at(target, window_minutes)
            correlation_mode = "nearest-collection"
        for item in items:
            item["top_consumers"] = timeline_consumers(
                item["collection_id"],
                item["host"],
                item["collected_at"],
                limit=5,
            )
        return {
            "at": target,
            "window_minutes": window_minutes,
            "collection_id": resolved_collection_id,
            "correlation_mode": correlation_mode,
            "items": items,
        }
    except RuntimeError as error:
        raise HTTPException(503, str(error)) from None


# Collect Now is intentionally fail-closed until a real maintainer authentication
# boundary (trusted identity, role authorization, MFA/CSRF handling) is installed.
# A caller-controlled action or forwarded-user header is NOT authentication.
# Keep the historical route registered so existing UI/QA contracts are stable.
@app.get("/collect-now/status")
def collect_now_status():
    return {
        "enabled": False,
        "allowed": False,
        "ready": False,
        "readiness_reason": "MAINTAINER_AUTH_NOT_CONFIGURED",
    }


@app.post("/collect-now")
def trigger_collect_now(request: Request):
    raise HTTPException(403, "Collect Now requires verified maintainer authentication")


@app.get("/events")
async def events(request: Request):
    async def stream():
        last = None
        while True:
            if await request.is_disconnected():
                break
            row = _latest_ready()
            current = row.get("collection_id") if row else None
            if current and current != last:
                last = current
                yield f"event: collection_ready\ndata: {json.dumps({'collection_id': current})}\n\n"
            await asyncio.sleep(10)

    return StreamingResponse(stream(), media_type="text/event-stream", headers={"Cache-Control": "no-store"})