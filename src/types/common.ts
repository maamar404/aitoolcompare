export type AffiliateLink = {
  slug: string;
  destination_url: string;
  tool_slug: string;
  utm_campaign?: string;
};

export type SearchIndexEntry = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  reading_time: string;
};
