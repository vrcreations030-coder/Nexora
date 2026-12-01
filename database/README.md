# NEXORA Database

NEXORA uses Cloudflare D1 (SQLite) with versioned SQL migrations.

## Apply migrations

After creating a D1 database and adding its database ID to `worker/wrangler.toml`, run:

```bash
npx wrangler d1 migrations apply nexora-db --remote
```

For local development:

```bash
npx wrangler d1 migrations apply nexora-db --local
```

## Data integrity rules

- Public product endpoints return only published and verified products.
- Public deal endpoints return only published and verified deals within their active date window.
- Product and deal records retain source URLs and verification timestamps.
- Prices are stored as integer paise to avoid floating-point currency errors.
- WhatsApp, email and SMS consent is explicit and can be revoked.
- Administrative actions have an audit-log table.

No sample or fabricated product/deal records are inserted by this migration.
