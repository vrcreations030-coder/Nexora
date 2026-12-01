# NEXORA Database

NEXORA uses Cloudflare D1 (SQLite) with versioned SQL migrations.

## Migration

The initial schema is in `database/migrations/0001_initial_schema.sql`.

Before applying it, create a D1 database in the Cloudflare account and add its real database ID to the Worker configuration. Do not commit placeholder IDs or credentials.

Then apply the migration using Wrangler with the configured D1 binding:

```bash
cd worker
npx wrangler d1 migrations apply nexora-db --remote
```

For local development, use `--local` instead of `--remote`.

## Data integrity rules

- Public product endpoints return only published and verified products checked within 90 days.
- Public deal endpoints return only published and verified deals checked within 24 hours, and only when their related product data is also fresh.
- Product and deal records retain source URLs and verification timestamps.
- Prices are stored as integer paise to avoid floating-point currency errors.
- WhatsApp, email and SMS consent is explicit and can be revoked.
- Administrative actions have an audit-log table.

No sample or fabricated product/deal records are inserted by this migration.
