#!/usr/bin/env bash
set -Eeuo pipefail

SOURCE=/root/rundeck-sphere-dev
API_CURRENT=/opt/sphere-rundeck-dev/current
WEB_CURRENT=/var/www/sphere-dev/current
NGINX_SITE=/etc/nginx/sites-available/sphere.astraotoparts.co.id

# Guard the isolated development deployment with explicit diagnostics.
CURRENT_BRANCH="$(git -C "$SOURCE" branch --show-current)"
if [[ "$CURRENT_BRANCH" != "rundeck-sphere-dev" ]]; then
  echo "DEPLOY BLOCKED: expected branch rundeck-sphere-dev, found ${CURRENT_BRANCH:-unknown}" >&2
  exit 2
fi
if [[ -n "$(git -C "$SOURCE" status --porcelain)" ]]; then
  echo "DEPLOY BLOCKED: working tree is not clean" >&2
  git -C "$SOURCE" status --short >&2
  exit 2
fi

REVISION=$(git -C "$SOURCE" rev-parse HEAD)
DEPLOY_START_SECONDS=$SECONDS
SHORT_REVISION="${REVISION:0:7}"
# A proven healthy, exact active release is a read-only no-op. This does NOT approve
# a new SHA, disable migration guards, restart services, or alter PROD.
if [[ "$(readlink -f "$API_CURRENT" 2>/dev/null || true)" == "/opt/sphere-rundeck-dev/releases/$REVISION" &&
      "$(readlink -f "$WEB_CURRENT" 2>/dev/null || true)" == "/var/www/sphere-dev/releases/$REVISION" &&
      -f "$WEB_CURRENT/index.html" ]] &&
   grep -Rqs "$SHORT_REVISION" "$WEB_CURRENT/assets" &&
   systemctl is-active --quiet sphere-rundeck-api.service &&
   curl --noproxy '*' -fsS --max-time 6 http://127.0.0.1:8091/health >/dev/null &&
   curl --noproxy '*' --resolve 'sphere.astraotoparts.co.id:443:127.0.0.1' -fsS --max-time 8 https://sphere.astraotoparts.co.id/dev/ >/dev/null &&
   SPHERE_LOCAL_NGINX_SMOKE=1 bash "$SOURCE/ops/rundeck/smoke-network-trends-dev.sh" >/dev/null &&
   SPHERE_LOCAL_NGINX_SMOKE=1 bash "$SOURCE/ops/rundeck/smoke-custom-window-dev.sh" >/dev/null; then
  echo "FINAL=PASS DEV=ALREADY_CURRENT SHA=$REVISION DB_MIGRATION=UNCHANGED API_RESTART=SKIPPED DURATION=${SECONDS}s"
  exit 0
fi

# Fail BEFORE changing credentials, Nginx, releases, services or the DB.
# A live env file may retain migrations=true for historical reasons.
# An explicit, revision-bound operator decision is mandatory for this run.
RUN_DEV_MIGRATIONS="$(sed -n 's/^SPHERE_RUN_DEV_MIGRATIONS=//p' /etc/sphere/rundeck-dev.env 2>/dev/null | tail -n 1 | tr -d '\r' || true)"
MIGRATION_DECISION="${SPHERE_DEV_MIGRATION_DECISION:-}"
if [[ "$RUN_DEV_MIGRATIONS" == "true" ]]; then
  if [[ "${SPHERE_DEV_MIGRATION_APPROVED_SHA:-}" != "$REVISION" ]]; then
    echo "DEPLOY BLOCKED: migrations enabled; revision-bound approval missing" >&2
    exit 42
  fi
  case "$MIGRATION_DECISION" in
    skip)
      echo "DEV MIGRATION DECISION=SKIP (explicit approved release)"
      ;;
    apply)
      echo "DEV MIGRATION DECISION=APPLY (requires exact DEV DB target and separate backup proof)"
      ;;
    *)
      echo "DEPLOY BLOCKED: choose explicit skip/apply after DB revision review" >&2
      exit 42
      ;;
  esac
elif [[ "$RUN_DEV_MIGRATIONS" != "false" && -n "$RUN_DEV_MIGRATIONS" ]]; then
  echo "DEPLOY BLOCKED: migration setting is not an exact boolean" >&2
  exit 42
else
  MIGRATION_DECISION="skip"
fi

SHORT_REVISION="${REVISION:0:7}"
APP_VERSION="$(sed -n "s/^export const APP_VERSION = '\([^']*\)'.*/\1/p" "$SOURCE/src/app/version.js" | head -n 1)"
RELEASE=/opt/sphere-rundeck-dev/releases/$REVISION
WEB=/var/www/sphere-dev/releases/$REVISION
PREVIOUS_API=$(readlink -f "$API_CURRENT" 2>/dev/null || true)
PREVIOUS_WEB=$(readlink -f "$WEB_CURRENT" 2>/dev/null || true)
PROD_WEB=$(readlink -f /var/www/sphere.astraotoparts.co.id/current)
PROD_API=$(readlink -f /opt/sphere/current)
PROD_RUNDECK_API=$(readlink -f /opt/sphere-rundeck-prod/current 2>/dev/null || true)
PROD_HASH=$(sha256sum "$PROD_WEB/index.html")
NGINX_BACKUP=$(mktemp /root/sphere-nginx-before-dev.XXXXXX)
cp "$NGINX_SITE" "$NGINX_BACKUP"

cleanup() {
  rm -f "$NGINX_BACKUP" \
    /tmp/sphere-dev-health.json \
    /tmp/sphere-dev-evaluation.json \
    /tmp/sphere-dev-platform.json \
    /tmp/sphere-dev-metrics.txt \
    /tmp/sphere-dev-watchdog-events.json \
    /tmp/sphere-dev-smoke.html \
    /tmp/sphere-dev-public-latest.json \
    /tmp/sphere-prod-public-latest.json \
    /tmp/sphere-prod-public-hosts.json \
    /tmp/sphere-prod-public-platform.json
}

rollback() {
  local status=$?
  trap - ERR
  set +e
  echo
  echo "DEPLOY FAILED - rolling back /dev"
  if [[ -n "$PREVIOUS_API" && -d "$PREVIOUS_API" ]]; then
    ln -sfn "$PREVIOUS_API" "$API_CURRENT"
  fi
  if [[ -n "$PREVIOUS_WEB" && -d "$PREVIOUS_WEB" ]]; then
    ln -sfn "$PREVIOUS_WEB" "$WEB_CURRENT"
  fi
  cp "$NGINX_BACKUP" "$NGINX_SITE"
  systemctl daemon-reload
  systemctl restart sphere-rundeck-api.service
  nginx -t >/dev/null 2>&1 && systemctl reload nginx
  if [[ "$RELEASE" != "$PREVIOUS_API" ]]; then
    rm -rf -- "$RELEASE"
  fi
  if [[ "$WEB" != "$PREVIOUS_WEB" ]]; then
    rm -rf -- "$WEB"
  fi
  echo "DEV ROLLED BACK TO $(basename "${PREVIOUS_API:-unknown}")"
  exit "$status"
}

assert_json_file() {
  local path="$1"
  python3 - "$path" <<'PY'
import json
import sys
from pathlib import Path

path = Path(sys.argv[1])
raw = path.read_text(errors='replace')
if raw.lstrip().lower().startswith('<!doctype') or raw.lstrip().lower().startswith('<html'):
    raise SystemExit(f"HTML returned where JSON was required: {path}")
json.loads(raw)
PY
}

# Public Nginx probes may time out transiently even on the server's own IP.
# Preserve all DEV/PROD HTTP and JSON contracts: retry ONLY connect/timeout
# failures, and never interpret repeated failure as deployment success.
smoke_get() {
  local url="$1"
  local path="$2"
  local timeout="${3:-15}"
  local label="${4:-HTTP_GET}"
  local attempts="${5:-2}"
  local attempt rc timing
  local -a route=()
  # This is an on-host deployment contract. Keep the actual HTTPS hostname,
  # TLS validation, Host routing and real Nginx/PROD checks, but avoid unreliable
  # self-connections to the server's primary IP (10.14.90.79).
  if [[ "$url" == https://sphere.astraotoparts.co.id/* ]]; then
    route=(--resolve 'sphere.astraotoparts.co.id:443:127.0.0.1')
  fi
  for (( attempt=1; attempt<=attempts; attempt++ )); do
    if timing="$(curl --noproxy '*' "${route[@]}" -fsS --connect-timeout 4 --max-time "$timeout" \
      -o "$path" \
      -w 'http=%{http_code} tcp=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s' \
      "$url")"; then
      echo "SMOKE_PASS label=$label attempt=$attempt $timing"
      return 0
    else
      rc=$?
      echo "SMOKE_ERROR label=$label attempt=$attempt curl_exit=$rc $timing" >&2
    fi
    if (( attempt < attempts && (rc == 28 || rc == 7) )); then
      echo "SMOKE_RETRY label=$label reason=transient_connection_or_timeout delay_seconds=2" >&2
      sleep 2
    else
      echo "SMOKE_FAIL label=$label curl_exit=$rc attempts_used=$attempt" >&2
      return "$rc"
    fi
  done
}

fetch_json() {
  local url="$1"
  local path="$2"
  local timeout="${3:-15}"
  local label="${4:-JSON_GET}"
  local attempts="${5:-2}"
  smoke_get "$url" "$path" "$timeout" "$label" "$attempts"
  assert_json_file "$path"

}

trap rollback ERR
trap cleanup EXIT

test -n "$APP_VERSION"
test -f "$SOURCE/dist/index.html"
grep -q '/dev/assets/' "$SOURCE/dist/index.html"
if ! grep -Rqs "$APP_VERSION" "$SOURCE/dist/assets" || ! grep -Rqs "$SHORT_REVISION" "$SOURCE/dist/assets"; then
  echo "DEPLOY BLOCKED: DEV dist is stale." >&2
  echo "Expected artifact: v$APP_VERSION · $SHORT_REVISION" >&2
  echo "Run: bash ops/rundeck/qa-build-dev.sh" >&2
  exit 2
fi
echo "DEV ARTIFACT VERIFIED v$APP_VERSION · $SHORT_REVISION"
install -d -m 0755 "$RELEASE" "$WEB"
git -C "$SOURCE" archive HEAD | tar -x -C "$RELEASE"
cp -a "$SOURCE/dist/." "$WEB/"
python3 -m compileall -q "$RELEASE/backend"

if ! test -x /opt/sphere-rundeck-dev/venv/bin/python; then
  /opt/sphere/tools/bin/uv venv --python /opt/sphere/current/.venv/bin/python /opt/sphere-rundeck-dev/venv
fi
if [[ -n "$PREVIOUS_API" && -x /opt/sphere-rundeck-dev/venv/bin/python ]] &&
   cmp -s "$PREVIOUS_API/backend/requirements.txt" "$RELEASE/backend/requirements.txt"; then
  echo "PYTHON_DEPENDENCIES=UNCHANGED"
elif [[ -n "${SPHERE_OFFLINE_WHEELHOUSE:-}" ]]; then
  # An offline bundle must never silently fall through to PyPI or the internet.
  test -d "$SPHERE_OFFLINE_WHEELHOUSE"
  if test -x /opt/sphere/tools/bin/uv; then
    /opt/sphere/tools/bin/uv pip install --offline --no-index \
      --find-links "$SPHERE_OFFLINE_WHEELHOUSE" \
      --python /opt/sphere-rundeck-dev/venv/bin/python \
      -r "$RELEASE/backend/requirements.txt"
  else
    /opt/sphere-rundeck-dev/venv/bin/python -m pip install --no-index \
      --find-links "$SPHERE_OFFLINE_WHEELHOUSE" \
      -r "$RELEASE/backend/requirements.txt"
  fi
elif test -x /opt/sphere/tools/bin/uv; then
  /opt/sphere/tools/bin/uv pip install --python /opt/sphere-rundeck-dev/venv/bin/python -r "$RELEASE/backend/requirements.txt"
else
  /opt/sphere-rundeck-dev/venv/bin/pip install -r "$RELEASE/backend/requirements.txt"
fi

install -d -o sphere -g sphere -m 0750 /var/lib/sphere/ingestion /var/lib/sphere/infra-ingestion
for folder in inbox processing archive rejected manifests; do
  install -d -o sphere -g sphere -m 0750 "/var/lib/sphere/ingestion/$folder"
done
for folder in archive manifests; do
  install -d -o sphere -g sphere -m 0750 "/var/lib/sphere/infra-ingestion/$folder"
done

# Credentials stay server-side. systemd copies them into the private runtime
# credential directory; the legacy env paths remain fallback-only.
test -s /etc/sphere/rundeck-readonly.token
chown root:sphere /etc/sphere/rundeck-readonly.token
chmod 0640 /etc/sphere/rundeck-readonly.token
if test -s /etc/sphere/rundeck-runner.token; then
  chown root:sphere /etc/sphere/rundeck-runner.token
  chmod 0640 /etc/sphere/rundeck-runner.token
fi

# Never execute Alembic implicitly merely because an old env flag is true.
# APPLY is possible only after separate revision/backup review and the exact
# target check inside migrate-dev.sh. SKIP makes no DB schema changes.
if [[ "$RUN_DEV_MIGRATIONS" == "true" && "$MIGRATION_DECISION" == "apply" ]]; then
  "$RELEASE/ops/rundeck/migrate-dev.sh" "$RELEASE"
fi

# Replace only the DEV managed block. The updater refuses any legacy migration
# that would consume a production marker, preventing a DEV deploy from deleting
# the production /api routing block.
python3 "$RELEASE/ops/rundeck/update-nginx-block.py" \
  --site "$NGINX_SITE" \
  --snippet "$RELEASE/ops/rundeck/nginx-dev.conf" \
  --name DEV \
  --anchor '    location = /sap-api' \
  --legacy-marker '    # SPHERE isolated Rundeck development' \
  --protect '    # SPHERE production Rundeck API routing' \
  --protect '    # BEGIN SPHERE PROD ROUTING'

grep -q '# BEGIN SPHERE DEV ROUTING' "$NGINX_SITE"
grep -q '# END SPHERE DEV ROUTING' "$NGINX_SITE"
grep -Eq '# SPHERE production Rundeck API routing|# BEGIN SPHERE PROD ROUTING' "$NGINX_SITE"
nginx -t > /tmp/sphere-dev-nginx-check.log 2>&1 || {
  cat /tmp/sphere-dev-nginx-check.log >&2
  exit 1
}
echo "NGINX_CONFIG=PASS"

install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-api.service" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-poller.service" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-poller.timer" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-infra-poller.service" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-infra-poller.timer" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-infra-aop-prod-test.service" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-infra-aop-prod-test.timer" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-watchdog.service" /etc/systemd/system/
install -m 0644 "$RELEASE/ops/rundeck/sphere-rundeck-watchdog.timer" /etc/systemd/system/

# Runner credential is optional while Collect Now remains disabled.
install -d -m 0755 /etc/systemd/system/sphere-rundeck-api.service.d
RUNNER_DROPIN=/etc/systemd/system/sphere-rundeck-api.service.d/10-rundeck-runner-credential.conf
if test -s /etc/sphere/rundeck-runner.token; then
  cat > "$RUNNER_DROPIN" <<'EOF'
[Service]
LoadCredential=rundeck-runner:/etc/sphere/rundeck-runner.token
EOF
  chmod 0644 "$RUNNER_DROPIN"
else
  rm -f "$RUNNER_DROPIN"
fi

install -d -m 0755 /etc/systemd/system/sphere-rundeck-watchdog.service.d
WATCHDOG_RUNNER_DROPIN=/etc/systemd/system/sphere-rundeck-watchdog.service.d/10-rundeck-runner-credential.conf
if test -s /etc/sphere/rundeck-runner.token; then
  cat > "$WATCHDOG_RUNNER_DROPIN" <<'EOF'
[Service]
LoadCredential=rundeck-runner:/etc/sphere/rundeck-runner.token
EOF
  chmod 0644 "$WATCHDOG_RUNNER_DROPIN"
else
  rm -f "$WATCHDOG_RUNNER_DROPIN"
fi

systemctl daemon-reload

# Transactional activation. Any failing command below triggers rollback().
ln -sfn "$RELEASE" "$API_CURRENT"
ln -sfn "$WEB" "$WEB_CURRENT"
systemctl enable sphere-rundeck-api.service sphere-rundeck-poller.timer sphere-rundeck-infra-poller.timer sphere-rundeck-infra-aop-prod-test.timer sphere-rundeck-watchdog.timer >/dev/null
systemctl restart sphere-rundeck-api.service
systemctl enable --now sphere-rundeck-poller.timer sphere-rundeck-infra-poller.timer sphere-rundeck-infra-aop-prod-test.timer sphere-rundeck-watchdog.timer >/dev/null
COLLECTOR_PHASE_START=$SECONDS
systemctl start sphere-rundeck-poller.service
printf 'DEPLOY_PHASE=PERFORMANCE_POLLER SECONDS=%s\n' "$((SECONDS-COLLECTOR_PHASE_START))"

start_oneshot_with_retry() {
  local service="$1"
  local attempts="${2:-2}"
  local delay="${3:-3}"
  local attempt
  for attempt in $(seq 1 "$attempts"); do
    if systemctl start "$service"; then
      return 0
    fi
    echo "SERVICE RETRY ${service} attempt=${attempt}/${attempts}" >&2
    # Emit the real systemd failure/phase instead of only the generic rollback line.
    systemctl show "$service" -p Result -p ExecMainStatus -p TimeoutStartUSec --no-pager >&2 || true
    journalctl -u "$service" -n 18 --no-pager --output=short-iso >&2 || true
    systemctl reset-failed "$service" >/dev/null 2>&1 || true
    (( attempt < attempts )) && sleep "$delay"
  done
  echo "SERVICE FAILED ${service} after ${attempts} attempts" >&2
  return 1
}

# Infrastructure ingestion depends on a read-only Rundeck call. A single network/
# API stall must not roll the whole DEV release back when an immediate retry is healthy.
COLLECTOR_PHASE_START=$SECONDS
start_oneshot_with_retry sphere-rundeck-infra-poller.service 2 3
printf 'DEPLOY_PHASE=INFRA_AOQ SECONDS=%s\n' "$((SECONDS-COLLECTOR_PHASE_START))"
COLLECTOR_PHASE_START=$SECONDS
systemctl start sphere-rundeck-infra-aop-prod-test.service
printf 'DEPLOY_PHASE=INFRA_AOP SECONDS=%s\n' "$((SECONDS-COLLECTOR_PHASE_START))"
COLLECTOR_PHASE_START=$SECONDS
systemctl start sphere-rundeck-watchdog.service
printf 'DEPLOY_PHASE=WATCHDOG SECONDS=%s\n' "$((SECONDS-COLLECTOR_PHASE_START))"
systemctl reload nginx

# Local API restart is allowed a bounded warm-up window.
HEALTH_OK=0
for attempt in {1..20}; do
  if curl --noproxy '*' -fsS --max-time 3 http://127.0.0.1:8091/health -o /tmp/sphere-dev-health.json 2>/dev/null; then
    HEALTH_OK=1
    break
  fi
  sleep 1
done
test "$HEALTH_OK" = 1
assert_json_file /tmp/sphere-dev-health.json
python3 - /tmp/sphere-dev-health.json <<'PY'
import json
import sys
with open(sys.argv[1]) as file:
    data = json.load(file)
print(f"DEV_HEALTH=PASS source={data.get('source')} latest={((data.get('latest') or {}).get('collection_id'))}")
PY

# Evaluation SQL is part of the release contract.
# Evaluation performs several retained-history aggregates on a cold API process.
# No success without the complete 1D evaluation contract. Cold historical SQL can
# exceed 30s while its process-local cache warms after an API restart; give that
# single request a finite 90s budget without spawning competing retry queries.
EVALUATION_SMOKE_START=$SECONDS
echo 'EVALUATION_SMOKE_START=1D_COLD_START TIMEOUT_SECONDS=90'
fetch_json 'http://127.0.0.1:8091/evaluation/workloads?period=1d&type=ALL&limit=5' /tmp/sphere-dev-evaluation.json 90 DEV_EVALUATION_1D 1
echo "EVALUATION_SMOKE_HTTP_JSON=PASS SECONDS=$((SECONDS-EVALUATION_SMOKE_START))"
grep -q '"period":"1d"' /tmp/sphere-dev-evaluation.json
grep -q '"wp_excess_association_pct"' /tmp/sphere-dev-evaluation.json
python3 - /tmp/sphere-dev-evaluation.json <<'PY'
import json
import sys
with open(sys.argv[1]) as file:
    data = json.load(file)
page = data.get("page") or {}
runtime = data.get("runtime") or {}
print(f"EVALUATION_SMOKE_SUMMARY period={data.get('period')} total={page.get('total')} returned={page.get('returned')} cache={runtime.get('cache')} duration_ms={runtime.get('duration_ms')}")
PY

# Public DEV web and API must both resolve through Nginx.
SMOKE_PHASE_START=$SECONDS
smoke_get 'https://sphere.astraotoparts.co.id/dev/' /tmp/sphere-dev-smoke.html 15 DEV_WEB 2
grep -q '/dev/assets/' /tmp/sphere-dev-smoke.html
fetch_json 'https://sphere.astraotoparts.co.id/dev/api/collections/latest' /tmp/sphere-dev-public-latest.json 15 DEV_COLLECTIONS 2
grep -q '"collection_id"' /tmp/sphere-dev-public-latest.json
smoke_get 'https://sphere.astraotoparts.co.id/dev/api/metrics' /tmp/sphere-dev-metrics.txt 15 DEV_METRICS 2
grep -q 'sphere_collection_age_seconds' /tmp/sphere-dev-metrics.txt
grep -q 'sphere_rundeck_execution_stuck' /tmp/sphere-dev-metrics.txt
fetch_json 'https://sphere.astraotoparts.co.id/dev/api/watchdog/events?limit=5' /tmp/sphere-dev-watchdog-events.json 15 DEV_WATCHDOG_EVENTS 2
grep -q '"items"' /tmp/sphere-dev-watchdog-events.json
SPHERE_LOCAL_NGINX_SMOKE=1 bash "$RELEASE/ops/rundeck/smoke-watchdog-dev.sh" 'https://sphere.astraotoparts.co.id/dev'
# Ensure the DEV API and public proxy both accept the new network trend metrics.
SPHERE_LOCAL_NGINX_SMOKE=1 bash "$RELEASE/ops/rundeck/smoke-network-trends-dev.sh" 'http://127.0.0.1:8091' 'https://sphere.astraotoparts.co.id/dev/api'
# Custom Range must agree across local/public API on CPU, RAM, Network and saved evidence.
SPHERE_LOCAL_NGINX_SMOKE=1 bash "$RELEASE/ops/rundeck/smoke-custom-window-dev.sh" 'http://127.0.0.1:8091' 'https://sphere.astraotoparts.co.id/dev/api'

printf 'DEPLOY_PHASE=DEV_SMOKES SECONDS=%s\n' "$((SECONDS-SMOKE_PHASE_START))"
SMOKE_PHASE_START=$SECONDS
# Cross-environment contract: a DEV deploy is not successful unless the existing
# production Rundeck routes still return JSON. This specifically prevents the
# HTML-as-JSON incident caused by an over-broad Nginx block replacement.
fetch_json 'https://sphere.astraotoparts.co.id/api/collections/latest' /tmp/sphere-prod-public-latest.json 15 PROD_COLLECTIONS 2
grep -q '"collection_id"' /tmp/sphere-prod-public-latest.json
fetch_json 'https://sphere.astraotoparts.co.id/api/history/hosts/latest' /tmp/sphere-prod-public-hosts.json 15 PROD_HOSTS 2
fetch_json 'https://sphere.astraotoparts.co.id/api/platform/health' /tmp/sphere-prod-public-platform.json 15 PROD_PLATFORM 2
grep -q '"status"' /tmp/sphere-prod-public-platform.json

test "$(readlink -f /var/www/sphere.astraotoparts.co.id/current)" = "$PROD_WEB"
test "$(readlink -f /opt/sphere/current)" = "$PROD_API"
if [[ -n "$PROD_RUNDECK_API" ]]; then
  test "$(readlink -f /opt/sphere-rundeck-prod/current 2>/dev/null || true)" = "$PROD_RUNDECK_API"
fi
test "$(sha256sum "$PROD_WEB/index.html")" = "$PROD_HASH"

printf 'DEPLOY_PHASE=PROD_SMOKES SECONDS=%s\n' "$((SECONDS-SMOKE_PHASE_START))"
# Keep a bounded rollback window instead of accumulating every deploy forever.
KEEP="$(sed -n 's/^SPHERE_RELEASES_KEEP=//p' /etc/sphere/rundeck-dev.env 2>/dev/null | tail -n 1 | tr -d '\r' || true)"
[[ "$KEEP" =~ ^[1-9][0-9]*$ ]] || KEEP=5
prune_releases() {
  local root=$1
  local current=$2
  local keep=$3
  local kept=0
  local path
  local -a releases=()
  mapfile -t releases < <(
    find "$root" -mindepth 1 -maxdepth 1 -type d -regextype posix-extended -regex '.*/[0-9a-f]{40}' -printf '%T@ %p\n' \
      | sort -nr | awk '{print $2}'
  )
  for path in "${releases[@]}"; do
    if [[ "$path" == "$current" ]]; then
      kept=$((kept + 1))
      continue
    fi
    if (( kept < keep )); then
      kept=$((kept + 1))
      continue
    fi
    rm -rf -- "$path"
  done
}
prune_releases /opt/sphere-rundeck-dev/releases "$(readlink -f "$API_CURRENT")" "$KEEP"
prune_releases /var/www/sphere-dev/releases "$(readlink -f "$WEB_CURRENT")" "$KEEP"

# Report platform health only after release cleanup so the visible count is final.
fetch_json 'https://sphere.astraotoparts.co.id/dev/api/platform/health' /tmp/sphere-dev-platform.json 15 DEV_PLATFORM 2
python3 - /tmp/sphere-dev-platform.json <<'PY'
import json
import sys
with open(sys.argv[1]) as file:
    data = json.load(file)
print(f"DEV_PLATFORM=PASS status={data.get('status', 'unknown')}")
PY

trap - ERR
printf '\nPRODUCTION ROUTING VERIFIED\nPRODUCTION UNCHANGED\nDEV REVISION %s\nROLLBACK READY %s\nRELEASES RETAINED %s\n' \
  "$REVISION" "$(basename "${PREVIOUS_API:-none}")" "$KEEP"
printf 'DEPLOY_DURATION_SECONDS=%s\n' "$((SECONDS-DEPLOY_START_SECONDS))"
