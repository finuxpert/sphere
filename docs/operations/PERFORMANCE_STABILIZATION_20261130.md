# SPHERE performance stabilization — 30 November 2026 (WIB)

Status: infrastructure and database recovery PASS; application performance OPEN. Related: [Issue #111](https://github.com/finuxpert/sphere/issues/111). PROD promotion ON HOLD. Evidence: operator terminal output, not a controlled benchmark. No application deployment in this documentation change.

## Runtime checkpoint
DEV API release 81c85e62b04fd2c8d34c2b370d07d8dfbe87dc6b; PROD API release hourly-65b671f28a01. Both single Uvicorn processes, ports 8091/8092, shared PostgreSQL 18 main database. Runtime paths verified by process cwd; current source HEAD and UI not independently verified here.

## Infrastructure and maintenance
- Initial intermittent basic API and report timeouts; DEV API restarted at 09:27, basic probes recovered. PROD API not restarted.
- RAM 8 to 16 GB and CPU 6 to 8 vCPU hot-add; CPUs 6/7 manually onlined at 11:54:57. No VM reboot. At 12:09 available RAM 10 GiB, load 1.64, interval vmstat swap-in/out zero, CPU idle 93–100%.
- DEV report/trend timers temporarily paused, then configured for 30/60 minute intervals with lower service scheduling priority. PostgreSQL backend execution is not directly constrained by these service priorities. Timers restored after database recovery.
- PostgreSQL settings verified: shared_buffers 3 GB, work_mem 8 MB, maintenance_work_mem 256 MB, effective_cache_size 10 GB, track_io_timing on, max_connections 100, hash_mem_multiplier 2, max_parallel_workers 8, max_parallel_workers_per_gather 2. TimescaleDB 2.25.1 and pg_stat_statements 1.12 active; no pending restart or configuration errors.
- Incident: shutdown 11:56:57, startup failure 11:57:02 due to incorrect ALTER SYSTEM list quoting (both libraries treated as one filename). Recovery started 11:59:17, validated 11:59:31. Corrected offline auto.conf to shared_preload_libraries = 'timescaledb,pg_stat_statements'. Clean shutdown evidenced; no data restore. Both DEV and PROD affected by shared DB downtime (~2.5 minutes). Earlier backup contained the same invalid setting; do not blindly restore it. Future SQL syntax: ALTER SYSTEM SET shared_preload_libraries TO 'timescaledb', 'pg_stat_statements'; verify list before restart.
- Basic API recovery 8/8 HTTP 200, 0.305–1.806 seconds. No further restart authorized by this record.

## Measured report precompute
| Stage | 11:31 run (s) | 12:05 run (s) |
|---|---:|---:|
| Total service wall time | 188.936 | 75.799 |
| Monthly report | 151.58 | 62.66 |
| Weekly report (week starting Nov 30) | 35.57 | 11.57 |
| Monthly pressure | 37.77 | 8.64 |
| Monthly previous aggregate | 40.74 | 13.63 |
| Monthly historical baseline | 23.36 | 9.16 |

Both runs FINAL=PASS; previous week Nov 23 skipped fresh. Monthly rows 2812 vs 2813. Earlier run overlapped trend precompute; cache, concurrency and source data differ, so improvement is observational, not isolated tuning causality. Original Weekly Host Summary browser issue for Nov 23–29 remains unverified.

## SQL evidence (post-restart sample around 12:10)
| Query ID | Calls | Total ms | Max ms | Temp blocks written |
|---|---:|---:|---:|---:|
| 6774452765197525414 | 4 | 55314.40 | 28458.54 | 474569 |
| -9031428583290465962 | 4 | 39685.77 | 23465.77 | 88721 |
| 1548670501047247881 | 12 | 33445.70 | 17821.24 | 0 |
| -2089654938133102930 | 3 | 23337.75 | 9122.49 | 851440 |
| 1286840135774273982 | 1 | 13152.57 | 13152.57 | 321729 |
| 7604335828299800363 | 2 | 11851.18 | 7959.00 | 408862 |
| 4873417044358343099 | 2 | 8245.01 | 8121.32 | 269321 |

Six spilling queries above wrote ~18.4 GiB cumulatively (8 KiB blocks), not concurrent disk occupancy. Database lifetime counter: 117849 temp files, pg_size_pretty(temp_bytes) = 7204 GB, zero deadlocks, stats_reset blank; interval unknown. No active queries at deep assessment sample. Do not reset counters. Query -2089654938133102930 temp read/write time 1733/4779 ms cumulative; 1286840135774273982 582/1775 ms.

## Source mapping and open hypotheses
- DEV backend/rundeck_evaluation.py lines 487/559 host_signal CTE; split DISTINCT gate at 440, strategy log at 1298. PROD backend/rundeck_prod_compat_evaluation.py line 409 and rundeck_evaluation.py line 402.
- backend/rundeck_monthly_pressure.py around 277 DEV /276 PROD: DISTINCT collection/host checks, ordered DISTINCT arrays, time-tolerance join using ABS(EXTRACT(...)). Potential row multiplication; execution plan required.
- backend/rundeck_job_history.py line 120: query 1548670501047247881 uses UNION ALL with NOT EXISTS deduplication across workload_observations and top_consumers, filters host/key/type/time. Preserve deduplication semantics.
- Consumer percentile aggregation uses multiple percentile_cont calls, JSON PSS extraction, complete collection filtering and DISTINCT. Assess shared sorts, projection width, predicate pushdown and anti-join indexes.
- DEV backend/rundeck_api_core.py lines 155/184; PROD backend/rundeck_prod_compat_api.py lines 75/103: monthly workloads and hosts routes. Verify snapshot lookup, cache key, pagination and cold-path behavior before changing.
- PROD monthly October filtered request limit=8 timed out at 12:03:16; later HTTP 200 at 12:09:01 and 12:09:21, latency not recorded. Intermittent issue remains open. No proof pagination recomputes all rows yet.

## Next engineering checkpoint
1. Read current DEV source and tests; reconcile source with deployed release. Use Issue #111 rather than duplicate tracking.
2. Capture full normalized SQL and actual bind values safely, inspect existing indexes, EXPLAIN without execution first. Run bounded EXPLAIN ANALYZE only on approved isolated DEV/test workload; shared DB means DEV queries can affect PROD.
3. Compare query-specific work_mem and narrow projections, predicate pushdown, deduplication and aggregation alternatives with exact result parity. No global memory increase or speculative indexes.
4. Assess snapshot-first reads, closed-period invalidation, single-flight/cache behavior, and isolation of heavy reporting from basic API. Preserve source provenance, freshness, missing-data semantics and SM37 authority.
5. Measure cold/warm p50/p95 and concurrent basic API during precompute. Validate original weekly Nov 23–29 and October monthly route, browser/PDF parity, no recurring 504. Proposed targets basic API <=2s, cached reports <=1s, weekly host summary <=3s, monthly report <=5s; not achieved evidence.
6. Review incremental aggregation and TimescaleDB hypertable feasibility separately; extension active does not mean hypertables exist (earlier inventory zero). Migration requires explicit approval.
7. Separate follow-ups: pg_ls_waldir permission error (least privilege), OS audit backlog lost counter 118, timer schedule persistence and CPU online persistence after reboot.

No code change, migration, new index, service restart or deployment in this documentation PR. CI/review pending; PROD promotion remains ON HOLD. Runtime tuning already performed on shared infrastructure is explicitly recorded above. Raw logs, credentials and client identifiers intentionally omitted.
