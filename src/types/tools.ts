export type PricingTier = {
  name: string;
  monthly_usd: number | null;
  annual_usd?: number | null;
  per_unit_label?: string;
  features: string[];
  user_limit?: number | null;
  usage_limits?: Record<string, number>;
  is_recommended?: boolean;
};

export type Integration = {
  name: string;
  type: "native" | "zapier" | "api" | "webhook";
  notes?: string;
};

export type Tool = {
  // Identity
  slug: string;
  name: string;
  tagline: string;
  description_short: string;
  description_long: string;

  // Visuals
  logo_url: string;
  hero_screenshot_url?: string;

  // Links
  website_url: string;
  affiliate_slug?: string;

  // Categorization
  category_ids: string[];
  primary_profession_ids: string[];
  task_ids: string[];

  // Vendor info
  founded_year?: number;
  hq_location?: string;

  // Compliance & security
  is_hipaa_compliant: boolean;
  hipaa_baa_available: boolean;
  is_soc2_compliant?: boolean;
  is_ferpa_compliant?: boolean;
  data_retention_policy?: string;
  trains_on_user_data: boolean;

  // Pricing
  has_free_tier: boolean;
  has_free_trial: boolean;
  trial_days?: number;
  starting_price_usd: number | null;
  pricing_model: "per-user" | "usage-based" | "flat" | "tiered" | "custom";
  pricing_tiers: PricingTier[];

  // Features & integrations
  key_features: string[];
  integrations: Integration[];

  // Editorial
  rating: number;
  pros: string[];
  cons: string[];
  best_for: string[];
  not_for: string[];
  verdict_short: string;

  // Meta
  last_reviewed_at: string;
  last_data_updated_at: string;
  is_published: boolean;
  affiliate_program_status: "active" | "pending" | "none";
};
