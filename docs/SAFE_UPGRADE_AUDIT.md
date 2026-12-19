# NEXORA Safe Upgrade Audit

**Audit date:** 2026-12-19  
**Repository:** vrcreations030-coder/Nexora  
**Protected baseline:** `main` at `8fd0845685526ac2ae3734b31f8615f3130ebb7c`  
**Backup branch:** `backup/main-snapshot-2026-12-19`  
**Upgrade branch:** `ai-upgrade/phase-0-foundation`

## Safety boundary

- Production `main` is not modified by this work.
- No production Cloudflare Worker deployment or D1 migration is authorized.
- All implementation changes must remain on the upgrade branch until separately reviewed and approved.
- Never commit API keys, tokens, customer data, or other secrets.
- Database migrations must be additive and reviewed; do not apply remote migrations during development.
- Affiliate, sponsored, and product claims must be traceable to authorized sources and clearly disclosed.

## Repository baseline observations

1. Default branch is `main`; the baseline commit is recorded above.
2. Current Worker has read-only routes for health, categories, products, deals, product price history, retailer offers, and product launches.
3. Worker D1 binding is named `DB` and points in Wrangler configuration to database `nexora-catalog`.
4. Four D1 migrations exist: catalogue, commerce analytics, retailer offers, and product launches.
5. Public product/deal routes only expose records marked both verified and published. This is a valuable data-integrity guard and must be preserved.
6. Worker has CORS and security-header middleware. A rate-limit response helper exists, but the inspected request entrypoint does not invoke a rate limiter or bind a limiter storage service.
7. The inspected Worker entrypoint exposes GET routes only. No authenticated admin write API was found in the route registrations.
8. Admin dashboard uses hard-coded sample posts/activity/chart values and displays preview/demo status.
9. Launch Desk explicitly stores drafts only in browser component state; verify/publish actions are local preview actions, not D1 writes.
10. README says D1 provisioning and frontend API base configuration remain to be done. This conflicts with the committed Wrangler D1 binding and needs deployment-side verification; do not infer remote database state from repository config.
11. Frontend and Worker build workflows exist. The most recent inspected main workflow runs were on 2026-12-06, with latest frontend build success and latest backend build success. Earlier failures are also present.
12. Open pull requests include #1 (product/data foundation, draft) and #9 (editorial redesign). Neither should be merged as part of this upgrade without review.

## Required verification before implementation

- Inspect the complete frontend API client and environment-variable handling.
- Inspect route validation, router behavior, all migration schemas, and current test coverage.
- Inspect Cloudflare deployment configuration without changing remote resources.
- Confirm D1 migration state through a read-only Cloudflare inspection if an authorized read-only connection is available. Do not run migrations.
- Confirm whether any product data sources or affiliate programs are already configured. Do not fabricate catalogue data.

## Upgrade backlog

### P0 — Stability and safe foundation
- Reconcile README, Wrangler, and deployment configuration.
- Add reproducible dependency installation/lockfiles and CI checks.
- Add Worker unit/integration tests for public read routes and verification filters.
- Add explicit rate limiting using a supported Cloudflare binding or safe edge control.
- Add environment validation and production-safe CORS configuration.
- Add monitoring/health checks without exposing secrets or internal diagnostics.

### P1 — Real commerce operations
- Build a secure admin authentication and authorization design before any write endpoints.
- Add audited product/deal/offer/launch draft CRUD and review/publish transitions.
- Add source registry and source-check history.
- Add approved merchant data adapters and affiliate link configuration.
- Add expiry checks and verified-price freshness policy.
- Add server-side outbound-click tracking with disclosure and abuse controls.

### P2 — AI commerce intelligence
- Add AI semantic query parsing and product matching over verified catalogue data.
- Add a shopping advisor that only recommends items supported by verified product facts.
- Add buying-guide drafting with source citations and human review.
- Add deal anomaly/expiry detection; AI must not invent discounts or prices.
- Keep model provider keys server-side; allow a local/manual fallback and never require paid AI for core browsing.

### P3 — Growth and user features
- Add opt-in price alerts and notification preferences.
- Add comparison UX and real price-history charts.
- Add analytics from server-recorded events, not client-supplied totals.
- Add SEO, accessibility, mobile performance, and end-to-end browser tests.

## Acceptance gates

A phase is not complete until:
- changes are confined to this branch;
- frontend build and Worker typecheck/build pass;
- relevant automated tests pass;
- Git diff is reviewed for secrets and accidental production configuration changes;
- no remote D1 migration or production deployment has been run;
- a concise verification report is recorded.
