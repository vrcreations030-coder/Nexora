PRAGMA foreign_keys = ON;

-- Launch records are private by default. Only source-verified, published rows
-- are exposed by the public API. No sample launch data is inserted.
CREATE TABLE IF NOT EXISTS product_launches (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  product_name TEXT NOT NULL,
  brand TEXT NOT NULL,
  device_type TEXT NOT NULL CHECK (device_type IN ('smartphones','laptops')),
  launch_date TEXT,
  launch_date_status TEXT NOT NULL DEFAULT 'unconfirmed' CHECK (launch_date_status IN ('official','expected','unconfirmed')),
  price_inr INTEGER CHECK (price_inr IS NULL OR price_inr >= 0),
  price_status TEXT NOT NULL DEFAULT 'not_announced' CHECK (price_status IN ('official','expected','not_announced')),
  information_status TEXT NOT NULL CHECK (information_status IN ('confirmed','expected','rumour')),
  summary TEXT,
  specs_json TEXT NOT NULL DEFAULT '{}',
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending','verified','rejected')),
  publish_status TEXT NOT NULL DEFAULT 'draft' CHECK (publish_status IN ('draft','published','archived')),
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (source_url LIKE 'https://%'),
  CHECK (verification_status != 'verified' OR verified_at IS NOT NULL),
  CHECK (launch_date IS NULL OR launch_date GLOB '????-??-??'),
  CHECK (price_status != 'official' OR price_inr IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS idx_launches_public ON product_launches(publish_status, verification_status, device_type, information_status, launch_date);
CREATE INDEX IF NOT EXISTS idx_launches_updated ON product_launches(updated_at DESC);
