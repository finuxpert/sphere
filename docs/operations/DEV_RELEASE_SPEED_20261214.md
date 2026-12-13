# DEV release speed improvement

Observed on 14 December 2026: 116 s total, 25 s frontend QA/build, 88 s deployment, 3 s other stages. These are operator-observed measurements, not per-probe attribution.

The combined release automatically selects the existing guarded static-web deploy when the active API and web release SHAs are verified ancestors and all cumulative changes are confined to src/, public/, docs/ or Node regression-test files. Backend, dependencies, deployment scripts, configuration and unknown history retain full-stack release. Require explicit migration skip and active DEV API. The static path retains exact-SHA local QA, atomic switch, rollback, HTTPS and API checks (including Network and Custom), PROD pointers/hash verification and no service restarts, migrations or collector actions. It fails closed if ingestion health is not fresh. Set SPHERE_DEV_FORCE_FULL=1 to force the original full path.

The first installation of this enhancement is a full-stack release because deployment scripts changed. Later UI-only changes should avoid the cold API startup and evaluation, manual oneshot runs and service rewrites; actual speed needs live measurement. Full-stack now logs individual collector and smoke stage durations, without weakening existing gates. Same-SHA static reruns verify the immutable artifact rather than replacing it.

The combined wrapper serializes its invocations using flock; do not run standalone or offline releases concurrently. UI-only releases may have different API and web SHAs intentionally. The new automatic route does not prune static releases; retain existing rollback history and monitor disk usage until a full release's retention pass.
