#!/usr/bin/env bash
# Isolated report time and token metadata update.
set -Eeuo pipefail
umask 077

SOURCE=/root/rundeck-sphere-prod
API=/opt/sphere-rundeck-prod
RELEASES="$API/releases"
CURRENT="$API/current"
SERVICE=sphere-rundeck-prod-api.service
PY="$API/venv/bin/python"
BASE='http://127.0.0.1:8092'

[[ "$EUID" == 0 ]] || { echo 'BLOCKED: root required'; exit 2; }
exec 9>/run/lock/sphere-prod-api-compat.lock
flock -n 9 || { echo 'BLOCKED: another PROD API release is active'; exit 2; }

cd "$SOURCE"
[[ "$(git branch --show-current)" == rundeck-sphere-prod ]] || {
  echo 'BLOCKED: expected PROD branch'; exit 2;
}
[[ -z "$(git status --porcelain)" ]] || {
  echo 'BLOCKED: dirty PROD checkout'; exit 2;
}
git fetch --no-tags origin rundeck-sphere-prod >/dev/null
[[ "$(git rev-parse HEAD)" == "$(git rev-parse origin/rundeck-sphere-prod)" ]] || {
  echo 'BLOCKED: PROD source differs from origin; use git merge --ff-only'; exit 2;
}

SHA="$(git rev-parse HEAD)"
SHORT="${SHA:0:12}"
PREVIOUS="$(readlink -f "$CURRENT" 2>/dev/null || true)"
[[ -d "$PREVIOUS" && "$PREVIOUS" == "$RELEASES/"* ]] || {
  echo 'BLOCKED: active PROD API release is invalid'; exit 2;
}
[[ -x "$PY" ]] && systemctl is-active --quiet "$SERVICE" || {
  echo 'BLOCKED: PROD API is not running'; exit 2;
}
PROD_WEB="$(readlink -f /var/www/sphere.astraotoparts.co.id/current)"
DEV_API="$(readlink -f /opt/sphere-rundeck-dev/current)"
DEV_WEB="$(readlink -f /var/www/sphere-dev/current)"
test -d "$PROD_WEB" && test -d "$DEV_API" && test -d "$DEV_WEB"

BASE_SHA=65b671f28a0140679d966d3527d7c2d6b16190b4
MODULES=(backend/rundeck_prod_compat_api.py backend/rundeck_prod_compat_evaluation.py backend/rundeck_prod_monthly_storage.py backend/rundeck_platform.py)
grep -Fq 'def bucketed_host_trend(' "$PREVIOUS/backend/rundeck_monthly_pressure.py" || { echo "BLOCKED: hourly prerequisite missing"; exit 2; }
for m in "${MODULES[@]}"; do
  test -f "$PREVIOUS/$m" && test ! -L "$PREVIOUS/$m" || exit 2
done
RELEASE="$RELEASES/report-times-$SHORT"
[[ ! -e "$RELEASE" && ! -L "$RELEASE" ]] || {
  echo "BLOCKED: destination already exists $RELEASE"; exit 2;
}

TMP="$(mktemp -d /tmp/sphere-prod-hourly.XXXXXXXX)"
CREATED=0
CUTOVER=0
finish() {
  rc=$?
  trap - EXIT
  set +e
  if (( rc != 0 && CUTOVER == 1 )); then
    echo 'ROLLBACK=START'
    ln -s "$PREVIOUS" "$API/.report-times-rollback-$$" &&
      mv -Tf "$API/.report-times-rollback-$$" "$CURRENT"
    systemctl restart "$SERVICE"
    rollback_ready=0
    for _ in $(seq 1 30); do
      if systemctl is-active --quiet "$SERVICE" &&
         curl --noproxy '*' -fsS --max-time 2 -o /dev/null "$BASE/openapi.json" 2>/dev/null; then
        rollback_ready=1
        break
      fi
      sleep 1
    done
    if [[ "$(readlink -f "$CURRENT")" == "$PREVIOUS" && "$rollback_ready" == 1 ]]; then
      echo 'ROLLBACK=RESTORED_PREVIOUS_PROD_API HTTP_READY=PASS'
    else
      echo 'ROLLBACK=FAILED_MANUAL_INTERVENTION_REQUIRED' >&2
    fi
  fi
  if (( rc != 0 && CREATED == 1 )) &&
     [[ "$(readlink -f "$CURRENT" 2>/dev/null)" != "$RELEASE" ]]; then
    rm -rf -- "$RELEASE"
  fi
  rm -f "$API/.report-times-next-$$" "$API/.report-times-rollback-$$"
  rm -rf -- "$TMP"
  exit "$rc"
}
trap finish EXIT
trap "exit 130" INT TERM HUP

echo "=== PROD REPORT TIMES PREFLIGHT ==="
echo "SOURCE_SHA=$SHA ACTIVE_BEFORE=$PREVIOUS SCOPE=REPORT_TIMES_AND_METADATA"
echo '=== BASELINE AVAILABILITY (READ ONLY) ==='
BASELINE_CODE="$(curl --noproxy '*' -sS --max-time 15 -o "$TMP/availability-before.json" -w '%{http_code}' "$BASE/availability/latest")"
[[ "$BASELINE_CODE" == 200 || "$BASELINE_CODE" == 503 ]] || {
  echo "BLOCKED: unexpected pre-existing availability HTTP=$BASELINE_CODE"; exit 2;
}
echo "AVAILABILITY_BASELINE_HTTP=$BASELINE_CODE"

echo '=== OFFLINE UNIT TESTS ==='
"$PY" -m unittest -q \
  backend.tests.test_rundeck_prod_hourly_pressure \
  backend.tests.test_rundeck_prod_compat_api \
  backend.tests.test_rundeck_network_prod_contract
"$PY" -m unittest -q backend.tests.test_prod_report_times
echo 'OFFLINE_QA=PASS'

echo '=== STAGE ISOLATED API RELEASE ==='
cp -a -- "$PREVIOUS" "$RELEASE"
test ! -L "$RELEASE/backend" && test -d "$RELEASE/backend" || exit 2
CREATED=1
# Reconcile each staged file against the known pre-report source.
for m in "${MODULES[@]}"; do
  git show "$BASE_SHA:$m" > "$TMP/base.py"
  "$PY" "$SOURCE/ops/rundeck/stage-report-module.py" "$PREVIOUS/$m" "$TMP/base.py" "$SOURCE/$m" "$RELEASE/$m"
  echo "STAGED=$m"
  chmod --reference="$PREVIOUS/$m" "$RELEASE/$m"
  chown --reference="$PREVIOUS/$m" "$RELEASE/$m"
done
TOKEN=backend/rundeck_token_lifecycle.py
[[ ! -e "$RELEASE/$TOKEN" && ! -L "$RELEASE/$TOKEN" ]] || { echo "BLOCKED: token module already exists"; exit 2; }
install -m 0644 "$SOURCE/$TOKEN" "$RELEASE/$TOKEN"
# Copy only validated timestamps and status enums from the local read-only health response.
# The PROD operator register takes priority. No credential or raw health file is copied.
mkdir -m 0755 "$RELEASE/backend/reported-metadata"
if curl --noproxy '*' -fsS --max-time 15 "$BASE/platform/health" -o "$TMP/before.json" &&
   curl --noproxy '*' -fsS --max-time 15 http://127.0.0.1:8091/platform/health -o "$TMP/dev.json"; then
  "$PY" - "$TMP/dev.json" "$RELEASE/backend/reported-metadata/credential-lifecycle.json" <<'PY'
import sys,json,datetime
metadata={}
for item in (json.load(open(sys.argv[1])).get("token_management") or {}).get("items",[]):
    key=item.get("kind")
    if key not in ("reader","prod_reader","runner") or item.get("source")!="operator-register":
        continue
    fields={}
    for src,dst in (("issued_at","issued_at"),("expires_at","expires_at"),("last_reported_at","reported_at")):
        try:
            stamp=datetime.datetime.fromisoformat(item.get(src))
            if stamp.tzinfo: fields[dst]=stamp.isoformat()
        except (ValueError,TypeError):
            pass
    if item.get("deployment_state") in ("IN_USE","PENDING","BLOCKED"):
        fields["deployment_state"]=item["deployment_state"]
    if fields: metadata[key]=fields
with open(sys.argv[2],"w") as out: json.dump(metadata,out)
print("REGISTER_METADATA_COUNT=",len(metadata))
PY
  chmod 0644 "$RELEASE/backend/reported-metadata/credential-lifecycle.json"
fi
(cd "$RELEASE" && "$PY" -m py_compile "${MODULES[@]}" "$TOKEN")
# Run the exact-window tests against the isolated package before changing current.
(cd "$RELEASE" && "$PY" - "$SOURCE/backend/tests/test_prod_report_times.py" <<'PY'
import sys, runpy, pathlib
from backend import rundeck_prod_monthly_storage as storage
from backend import rundeck_prod_compat_evaluation as evaluation
from backend import rundeck_platform as platform
from backend import rundeck_prod_compat_api as api
from backend import rundeck_token_lifecycle as tokens
for module in (storage, evaluation, platform, api, tokens):
    if pathlib.Path(module.__file__).resolve().parent != pathlib.Path.cwd() / "backend":
        raise SystemExit("BLOCKED: test loaded a different backend")
import inspect
for endpoint in (storage.monthly_storage, api.monthly_workload_hosts, api.monthly_workload_evaluation):
    if not {"start_time","end_time"} <= set(inspect.signature(endpoint).parameters):
        raise SystemExit("BLOCKED: missing timed route")
path = sys.argv[1]
sys.argv = [path, "-q"]
runpy.run_path(path, run_name="__main__")
PY
)
echo "STAGED_REPORT_QA=PASS"
printf 'source_sha=%s\noriginal_api=%s\n' "$SHA" "$PREVIOUS" > "$RELEASE/.sphere-report-times-manifest"
[[ "$(readlink -f "$CURRENT")" == "$PREVIOUS" ]] || exit 2
echo '=== ACTIVATE PROD API ONLY ==='
ln -s "$RELEASE" "$API/.report-times-next-$$"
mv -Tf "$API/.report-times-next-$$" "$CURRENT"
CUTOVER=1
systemctl restart "$SERVICE"

ready=0
for attempt in $(seq 1 45); do
  if systemctl is-active --quiet "$SERVICE" &&
     curl --noproxy '*' -fsS --max-time 2 -o /dev/null "$BASE/openapi.json" 2>/dev/null; then
    ready=1
    echo "API_HTTP_READY=PASS ATTEMPT=$attempt"
    break
  fi
  sleep 1
done
[[ "$ready" == 1 ]] || { echo 'API_HTTP_READY=FAIL'; exit 1; }

echo '=== LIVE PROD SMOKE ==='
for endpoint in collections/latest infra/hosts evaluation/top-consumers?range=1h; do
  curl --noproxy '*' -fsS --max-time 25 -o /dev/null "$BASE/$endpoint"
  echo "API_ROUTE=PASS $endpoint"
done

query="month=2026-12&start_date=2026-12-07&end_date=2026-12-13&start_time=00:00&end_time=23:59"
curl --noproxy '*' -fsS --max-time 60 "$BASE/evaluation/workloads/monthly/hosts?$query" -o "$TMP/hosts.json"
curl --noproxy '*' -fsS --max-time 60 "$BASE/infra/monthly-storage?$query" -o "$TMP/storage.json"
curl --noproxy '*' -fsS --max-time 120 "$BASE/evaluation/workloads/monthly?$query&limit=1" -o "$TMP/full.json"
curl --noproxy '*' -fsS --max-time 20 "$BASE/platform/health" -o "$TMP/health.json"
"$PY" - "$TMP" "$query" <<'PY'
import json,sys,urllib.parse
def read(name):
    with open(sys.argv[1]+"/"+name+".json") as f: return json.load(f)
for name in ("hosts","storage","full"):
    data=read(name)
    required=dict(urllib.parse.parse_qsl(sys.argv[2]),period="custom")
    if any(data.get(k)!=v for k,v in required.items()): raise SystemExit("Scope mismatch: "+name)
    if name=="hosts" and not (data.get("preview_only") and data.get("quality") and data.get("monthly_pressure")): raise SystemExit("Preview failed")
    if name=="storage" and not isinstance(data.get("items"),list): raise SystemExit("Missing storage")
    if name=="full" and not (data.get("page",{}).get("scope")=="FULL_EVALUATED_POPULATION" and data.get("monthly_errors") and data.get("monthly_pressure")): raise SystemExit("Incomplete report")
    print(name,"TIMED_SCOPE=PASS")
for item in read("health")["token_management"]["items"]:
    print(item["kind"],item["state"],item["deployment_state"])
PY
echo '=== AVAILABILITY NON-REGRESSION ==='
AFTER_CODE="$(curl --noproxy '*' -sS --max-time 15 -o "$TMP/availability-after.json" -w '%{http_code}' "$BASE/availability/latest")"
if [[ "$AFTER_CODE" == 200 ]]; then
  echo 'AVAILABILITY=PASS HTTP=200'
elif [[ "$BASELINE_CODE" == 503 && "$AFTER_CODE" == 503 ]] &&
     cmp -s "$TMP/availability-before.json" "$TMP/availability-after.json"; then
  echo 'AVAILABILITY=PREEXISTING_DEGRADED_HTTP_503 UNCHANGED=PASS'
else
  echo "BLOCKED: Availability regressed baseline=$BASELINE_CODE candidate=$AFTER_CODE" >&2
  exit 1
fi

[[ "$(readlink -f "$CURRENT")" == "$RELEASE" ]] || exit 1
[[ "$(readlink -f /var/www/sphere.astraotoparts.co.id/current)" == "$PROD_WEB" ]] || exit 1
[[ "$(readlink -f /opt/sphere-rundeck-dev/current)" == "$DEV_API" ]] || exit 1
[[ "$(readlink -f /var/www/sphere-dev/current)" == "$DEV_WEB" ]] || exit 1
systemctl is-active --quiet "$SERVICE"
echo "FINAL=PASS PROD_API_REPORT_TIMES_SHA=$SHA AVAILABILITY_HTTP=$AFTER_CODE WEB=UNCHANGED DEV=UNCHANGED DB_MIGRATION=SKIPPED ROLLBACK_PREVIOUS=$PREVIOUS"
