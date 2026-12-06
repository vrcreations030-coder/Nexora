PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO categories (id, slug, name, description, sort_order) VALUES
  ('cat_phones', 'smartphones', 'Smartphones', 'Phones and flagship devices', 1),
  ('cat_audio', 'audio', 'Audio & Earbuds', 'Earbuds, neckbands and headphones', 2),
  ('cat_charging', 'charging', 'Charging Gear', 'Chargers, cables and power essentials', 3),
  ('cat_accessories', 'accessories', 'Accessories', 'Mobile accessories and everyday tech', 4);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  brand TEXT,
  category TEXT NOT NULL REFERENCES categories(slug),
  short_description TEXT,
  image_url TEXT,
  specs_json TEXT NOT NULL DEFAULT '{}',
  price_inr INTEGER CHECK (price_inr IS NULL OR price_inr >= 0),
  availability TEXT NOT NULL DEFAULT 'unknown' CHECK (availability IN ('in_stock','out_of_stock','preorder','unknown')),
  source_name TEXT,
  source_url TEXT,
  affiliate_url TEXT,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending','verified','rejected')),
  publish_status TEXT NOT NULL DEFAULT 'draft' CHECK (publish_status IN ('draft','published','archived')),
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (verification_status != 'verified' OR (source_name IS NOT NULL AND source_url LIKE 'https://%' AND verified_at IS NOT NULL)),
  CHECK (affiliate_url IS NULL OR affiliate_url LIKE 'https://%')
);
CREATE INDEX IF NOT EXISTS idx_products_public_category ON products(publish_status, verification_status, category, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);

CREATE TABLE IF NOT EXISTS product_price_history (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  price_inr INTEGER NOT NULL CHECK (price_inr >= 0),
  currency TEXT NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  checked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending','verified','rejected')),
  CHECK (verification_status != 'verified' OR source_url LIKE 'https://%')
);
CREATE INDEX IF NOT EXISTS idx_price_history_product_time ON product_price_history(product_id, checked_at DESC);

CREATE TABLE IF NOT EXISTS deals (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT,
  merchant_name TEXT NOT NULL,
  offer_url TEXT NOT NULL,
  affiliate_url TEXT,
  current_price_inr INTEGER CHECK (current_price_inr IS NULL OR current_price_inr >= 0),
  original_price_inr INTEGER CHECK (original_price_inr IS NULL OR original_price_inr >= 0),
  starts_at TEXT,
  ends_at TEXT,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending','verified','rejected')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (verification_status != 'verified' OR (verified_at IS NOT NULL AND offer_url LIKE 'https://%')),
  CHECK (affiliate_url IS NULL OR affiliate_url LIKE 'https://%')
);
CREATE INDEX IF NOT EXISTS idx_deals_public ON deals(status, verification_status, ends_at, verified_at DESC);

CREATE TABLE IF NOT EXISTS admin_audit_log (
  id TEXT PRIMARY KEY,
  actor_id TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_admin_audit_time ON admin_audit_log(created_at DESC);
