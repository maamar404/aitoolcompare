export type FaqItem = {
  question: string;
  answer: string;
};

export type ReviewFrontmatter = {
  type: "review";
  tool_slug: string;
  profession_slug: string;
  title: string;
  description: string;
  slug: string;
  rating: number;
  verdict_short: string;
  published_at: string;
  last_data_updated_at: string;
  reviewed_by: string;
  faqs: FaqItem[];
};

export type ComparisonFrontmatter = {
  type: "comparison";
  tool_a_slug: string;
  tool_b_slug: string;
  primary_profession_slug: string;
  title: string;
  description: string;
  slug: string;
  verdict_one_liner: string;
  winner_price: string;
  winner_features: string;
  winner_compliance: string;
  winner_solo: string;
  winner_team: string;
  pick_a_when: string[];
  pick_b_when: string[];
  faqs: FaqItem[];
  published_at: string;
  last_data_updated_at: string;
};

export type PillarFrontmatter = {
  type: "pillar";
  profession_slug: string;
  title: string;
  description: string;
  slug: string;
  top_tools: string[];
  faqs: FaqItem[];
};

export type BlogFrontmatter = {
  type: "blog";
  title: string;
  description: string;
  slug: string;
  excerpt: string;
  published_at: string;
  updated_at: string;
  tags: string[];
  author: string;
  cover_image?: string;
  cover_image_alt?: string;
};

export type Review = ReviewFrontmatter & { content: string };
export type Comparison = ComparisonFrontmatter & { content: string };
export type Pillar = PillarFrontmatter & { content: string };
export type BlogPost = BlogFrontmatter & { content: string; reading_time: string };
