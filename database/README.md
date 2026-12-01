# NEXORA Database

NEXORA uses Cloudflare D1 (SQLite) with versioned SQL migrations.

## Migration

The initial schema is in `database/migrations/0001_initial_schema.sql`.

1. Create the D1 database in the Cloudflare account:

   ```bash
   cd worker
   npx wrangler d1 create nexora-db --update-config --binding DB
   ```

2. In the generated `[[d1_databases]]` block in `worker/wrangler.toml`, add:

   ```toml
   migrations_dir = "../database/migrations"
   ```

   Keep the real `database_id` returned by Wrangler. Never commit credentials or placeholder IDs.

3. Apply the migration:

   ```bash
   npm run db:migrate:remote
   ```

For local development, run `npm run db:migrate:local` instead. Wrangler's D1 binding supports a custom migration directory for this repository layout.

## Data integrity rules

- Public product endpoints return only published and verified products checked within 90 days.
- Public deal endpoints return only published and verified deals checked within 24 hours, and only when their related product data is also fresh.
- Date/time fields must be stored as ISO 8601 UTC strings so freshness and active-window comparisons are consistent.
- Product and deal records retain HTTPS source URLs and verification timestamps.
- Prices are stored as integer paise to avoid floating-point currency errors.
- WhatsApp, email and SMS consent is explicit and can be revoked.
- Administrative actions have an audit-log table.

No sample or fabricated product/deal records are inserted by this migration.
