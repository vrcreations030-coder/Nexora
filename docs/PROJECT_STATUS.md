# NEXORA — Project Status

Last updated: 2026-12-01

## Current checkpoint

- Working branch: `feature/product-data-foundation`
- Review: Draft pull request #1 targeting `main`
- Original main branch: unchanged by this implementation
- Safety backup: `backup/pre-rewrite-2026-12-01`
- Cloudflare D1 database `nexora-db` created in the owner's account.
- Real D1 binding ID configured in `worker/wrangler.toml`; no credentials or tokens are stored.

## Completed in the current development branch

- Added the initial Cloudflare D1 schema for products, source evidence, deals, price history, optional users, OTP challenges, hashed sessions, admin grants, notification consent and audit logs.
- Added read-only `GET /api/v1/products` and `GET /api/v1/deals` endpoints.
- Public catalogue responses exclude unpublished, unverified, stale records and non-HTTPS source/offer URLs.
- Product facts must have been checked within 90 days; deals must have been checked within 24 hours.
- Added typed frontend API client and catalogue data contracts.
- Connected the homepage search overlay to verified product search.
- Added a verified-deals section that never invents or seeds sample offers.
- Hardened CORS origin validation and restricted current preflight methods to GET.
- Added SQL migration validation to the backend CI workflow.
- Added D1 setup and deployment instructions.
- Configured the real D1 binding `DB` and migration directory in Wrangler.

## Design refinement checkpoint

- Completed a first editorial visual refinement of the existing homepage styles.
- Reduced generic neon/glow treatments and heavy gradients; introduced a more restrained dark editorial palette, clearer hierarchy, calmer surfaces, and consistent component borders.
- Refined desktop and mobile spacing, hover states, focus visibility preservation, and reduced-motion handling.
- This is a first visual pass, not a full product UX completion. Functional comparison, real catalogue browsing, admin review tools, and real content remain outstanding.

## Latest verification

Previous verified commit: `cc6a5c89fac6deb9bebc042ef10ac5b0e80aa647`

- Frontend TypeScript + Vite build: PASS
- Backend TypeScript check/build: PASS
- D1 migration SQL validation: PASS

The new account-specific Wrangler binding change still requires CI verification. A successful build is not a production deployment or a complete security certification.

## External setup still required

1. Apply the initial D1 migration from the Worker project.
2. Configure the exact frontend origin as a Worker variable.
3. Deploy the Worker and verify health/products/deals endpoints.
4. Set the frontend's public `VITE_API_BASE_URL` and rebuild.

See `docs/deployment/README.md`.

## Not implemented or activated yet

- No live products or deals have been inserted.
- No product scraping/feed/API provider is connected.
- No affiliate IDs or partner links are configured.
- No OTP delivery provider is connected; paid providers require explicit owner approval.
- OTP/session/admin authorization handlers are not implemented yet.
- No admin CRUD or admin dashboard APIs are exposed.
- No WhatsApp/email/SMS notifications are sent.
- No production deployment or domain changes have been made.

## Next development sequence

1. Apply and verify the D1 migration.
2. Build a protected admin authentication and product/deal review workflow before any write endpoints.
3. Add approved, evidence-backed catalogue ingestion sources.
4. Connect real product/deal data to the frontend.
5. Add user OTP/session handlers only after the delivery provider and security design are approved.
6. Add price history automation, alerts and admin analytics.
7. Perform end-to-end, abuse, privacy and production security checks before launch.

## Locked operating rules

- Guest browsing remains available; account login is optional.
- Never publish fabricated product facts, prices or deals.
- WhatsApp digest requires explicit opt-in and STOP unsubscribe.
- Paid services require explicit approval.
- Never commit secrets or tokens.
- Do not merge or deploy production without explicit release approval.
