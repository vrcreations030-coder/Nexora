export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string | null;
  image_url: string | null;
  specifications_json: string;
  source_name: string;
  source_url: string;
  verified_at: string;
  data_checked_at: string;
}

export interface Deal {
  id: string;
  product_id: string;
  product_name: string;
  product_slug: string;
  merchant_name: string;
  price_paise: number;
  original_price_paise: number | null;
  currency: "INR";
  offer_url: string;
  source_url: string;
  verified_at: string;
  last_checked_at: string;
  starts_at: string | null;
  ends_at: string | null;
}

export interface CataloguePage<T> {
  items: T[];
  count: number;
  limit: number;
}

export interface ProductPage extends CataloguePage<Product> {
  freshness_window_days: number;
}

export interface DealPage extends CataloguePage<Deal> {
  checked_at: string;
  freshness_window_hours: number;
}
