#!/usr/bin/env bash
# Fast, guarded combined DEV source refresh + QA + backend/web release.
set -Eeuo pipefail
SOURCE=/root/rundeck-sphere-dev
LOG=/tmp/sphere-dev-release-last.log
cd "$SOURCE"
# Serialize combined DEV release invocations (including their UI-only dispatch).
exec 9>/run/lock/sphere-dev-release.lock
flock -n 9 || { echo "FINAL=FAIL STAGE=LOCK DEV_RELEASE_ALREADY_RUNNING"; exit 1; }
START=$SECONDS
STAGE=SOURCE

report_failure() {
  local code="$1"
  echo "FINAL=FAIL STAGE=$STAGE SHA=$(git rev-parse --short HEAD 2>/dev/null || echo unknown) EXIT=$code"
  if [[ -f "$LOG" ]]; then
    if [[ "$STAGE" == BACKEND_UNIT_TESTS ]]; then
      echo "=== BACKEND UNIT TEST FAILURE ==="
      # Python unittest failures are indented and do not match the generic
      # 'FAIL ' filter. Include the traceback and assertion context.
      tail -n 100 "$LOG" || true
    else
      grep -E '^FAIL |^not ok |BLOCKED|QA FAILED|DEPLOY FAILED|error:' "$LOG" | head -n 25 || true
    fi
  fi
  echo "LOG=$LOG"
}
trap 'rc=$?; if ((rc != 0)); then report_failure "$rc"; fi' EXIT

test "$(git branch --show-current)" = "rundeck-sphere-dev"
test -z "$(git status --porcelain)"
# Record the installed source dependency contract before syncing the target revision.
# This catches new dependencies brought by a git fast-forward, even on an old host.
PREVIOUS_LOCK_SHA="$(sha256sum package-lock.json | awk '{print $1}')"
git fetch --no-tags origin rundeck-sphere-dev > "$LOG" 2>&1
git merge --ff-only origin/rundeck-sphere-dev >> "$LOG" 2>&1
SHA="$(git rev-parse HEAD)"
test -z "$(git status --porcelain)"
echo "SOURCE=PASS SHA=${SHA:0:8}"

# QA can fail even after a successful CI build when the host has old node_modules.
# Synchronize only this DEV checkout; never touch the PROD dependency directory.
STAGE=DEPENDENCIES
CURRENT_LOCK_SHA="$(sha256sum package-lock.json | awk '{print $1}')"
if [[ "$PREVIOUS_LOCK_SHA" != "$CURRENT_LOCK_SHA" ]] ||
   [[ ! -s node_modules/bootstrap/dist/css/bootstrap.min.css ]] ||
   ! npm ls bootstrap --depth=0 --silent >/dev/null 2>&1; then
  echo "DEPENDENCIES=SYNC (lockfile changed or Bootstrap missing)"
  if ! npm ci --prefer-offline --no-audit --no-fund >> "$LOG" 2>&1; then
    echo "DEPENDENCIES=FAIL (npm ci; inspect $LOG)"
    exit 1
  fi
  echo "DEPENDENCIES=INSTALLED"
else
  echo "DEPENDENCIES=REUSED"
fi
if [[ ! -s node_modules/bootstrap/dist/css/bootstrap.min.css ]] ||
   ! npm ls bootstrap --depth=0 --silent >/dev/null 2>&1; then
  echo "DEPENDENCIES=FAIL Bootstrap asset missing after synchronization" | tee -a "$LOG"
  exit 1
fi
echo "DEPENDENCIES=PASS"

# Use the existing rollback-capable static release for proven web-only changes.
# Do not infer backend compatibility from just the last Git fetch.
STAGE=RELEASE_SCOPE
API_PATH="$(readlink -f /opt/sphere-rundeck-dev/current 2>/dev/null || true)"
WEB_PATH="$(readlink -f /var/www/sphere-dev/current 2>/dev/null || true)"
source "$SOURCE/ops/rundeck/release-dev-scope.sh"
if [[ "${SPHERE_DEV_FORCE_FULL:-0}" != 1 &&
      "${SPHERE_DEV_MIGRATION_DECISION:-}" == skip &&
      "$API_PATH" == /opt/sphere-rundeck-dev/releases/* &&
      "$WEB_PATH" == /var/www/sphere-dev/releases/* &&
      -d "$API_PATH" && -d "$WEB_PATH" ]] &&
   sphere_dev_ui_only "$SOURCE" "$(basename "$API_PATH")" "$(basename "$WEB_PATH")" "$SHA" &&
   systemctl is-active --quiet sphere-rundeck-api.service; then
  echo "RELEASE_MODE=UI_ONLY API_SHA=$(basename "$API_PATH")"
  STAGE=UI_RELEASE
  UI_START=$SECONDS
  bash "$SOURCE/ops/rundeck/release-ui-dev.sh" "$SHA" >> "$LOG" 2>&1
  grep -E '^(QA_BUILD=PASS|UI_SMOKE=PASS|UI_ACTIVATION=|FINAL=PASS)' "$LOG" | tail -n 4
  echo "DEPLOY=PASS DB_MIGRATION=SKIPPED API_RESTART=SKIPPED UI_RELEASE_SECONDS=$((SECONDS-UI_START))"
  echo "FINAL=PASS DEV_SHA=${SHA:0:8} TOTAL_SECONDS=$((SECONDS-START)) PROD=UNCHANGED_BY_RELEASE_GUARDS"
  trap - EXIT
  exit 0
fi
echo "RELEASE_MODE=FULL_STACK"

STAGE=QA
QA_START=$SECONDS
bash ops/rundeck/qa-build-dev.sh >> "$LOG" 2>&1
echo "QA=PASS BUILD=PASS QA_SECONDS=$((SECONDS-QA_START))"

STAGE=BACKEND_UNIT_TESTS
/opt/sphere-rundeck-dev/venv/bin/python -m unittest \
  backend.tests.test_rundeck_evaluation_v1194 \
  backend.tests.test_rundeck_evaluation_paging_dev \
  backend.tests.test_rundeck_custom_window \
  backend.tests.test_rundeck_network_trends \
  backend.tests.test_rundeck_monthly_review \
  backend.tests.test_rundeck_weekly_report \
  backend.tests.test_rundeck_top_consumers \
  backend.tests.test_rundeck_workload_activity \
  backend.tests.test_rundeck_infra >> "$LOG" 2>&1
echo "BACKEND_TESTS=PASS"

STAGE=MIGRATION_GUARD
# An exact-SHA migration approval is issued only for an explicit operator SKIP
# with unchanged migration files relative to the active DEV release.
RUN_DEV_MIGRATIONS="$(sed -n 's/^SPHERE_RUN_DEV_MIGRATIONS=//p' /etc/sphere/rundeck-dev.env 2>/dev/null | tail -n 1 | tr -d '\r' || true)"
if [[ "$RUN_DEV_MIGRATIONS" == true ]]; then
  if [[ "${SPHERE_DEV_MIGRATION_DECISION:-}" != skip ]]; then
    echo "DEPLOY BLOCKED: run with SPHERE_DEV_MIGRATION_DECISION=skip after migration review" >> "$LOG"
    exit 42
  fi
  ACTIVE="$(basename "$(readlink -f /opt/sphere-rundeck-dev/current)")"
  if ! git cat-file -e "$ACTIVE^{commit}" 2>/dev/null ||
     ! git diff --quiet "$ACTIVE" "$SHA" -- backend/db/migrations; then
    echo "DEPLOY BLOCKED: migration scripts changed or active DEV commit unverified" >> "$LOG"
    exit 42
  fi
  export SPHERE_DEV_MIGRATION_APPROVED_SHA="$SHA"
fi

STAGE=DEPLOY
DEPLOY_START=$SECONDS
SPHERE_DEV_MIGRATION_DECISION=skip bash ops/rundeck/deploy-dev.sh >> "$LOG" 2>&1
echo "DEPLOY=PASS DB_MIGRATION=SKIPPED DEPLOY_SECONDS=$((SECONDS-DEPLOY_START))"
echo "FINAL=PASS DEV_SHA=${SHA:0:8} TOTAL_SECONDS=$((SECONDS-START)) PROD=UNCHANGED_BY_RELEASE_GUARDS"
trap - EXIT
