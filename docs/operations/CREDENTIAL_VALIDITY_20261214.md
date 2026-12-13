# Credential validity and recovery checkpoint — 14 December 2026

## Operator-reported recovery

The operator reported successful DEV and PROD reader rotations (separate credential paths), final availability HTTP 200 / NORMAL / 22 services for both APIs, fresh performance ingestion, and backfill of 506 performance executions plus 1,021 AOQ and 1,020 AOP infrastructure executions (8,651 expected host snapshots across restored collections). No restart, redeploy or SAP job action was reported. The 8–10 December performance source gap remains; no synthetic samples. The candidate DEV Runner authenticated but job and execution read endpoints returned HTTP 403; its token was not activated. Runner run/kill remains unverified.

## Read-only validity register

The existing private ingestion-root file `credential-lifecycle.json` may contain three keys: `reader` (DEV), `prod_reader`, and `runner` (DEV). For each record, enter the exact timezone-aware `expires_at` and `reported_at` from the operator's verified Rundeck metadata. Optional `issued_at` enables the proportional validity bar; omit it if unknown. Optional `deployment_state` is one of IN_USE, BLOCKED or PENDING (operator-reported, not live verification). For an unactivated Runner candidate report BLOCKED rather than claiming it is installed. Preserve separate active-credential metadata; do not register a candidate's expiry as the active credential's expiry.

Do not put token values, account free text, raw responses, or secrets in the register, Git or frontend. Unregistered/historical observations display Unknown in the compact indicator. Remaining time uses server-calculated expiry; the display updates with the existing platform health refresh. 7-day and 1-day visual thresholds signal urgency; the existing backend retains 7/3/1-day states. A reported future expiry is not authentication or ACL proof. Renew remains administrator-only; no POST or credential changes are introduced.

## Deployment and QA

DEV first. Confirm exact metadata after rotation and maintain the register outside Git. Run backend token lifecycle tests, frontend token validity tests and normal DEV QA; verify sidebar at desktop/mobile widths, Collector token cards, unknown and blocked states, and unchanged PROD. PROD promotion requires separate review. The source change does not itself update live metadata or deploy anything.
