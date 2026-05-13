export type AffiliateEntry = {
  destination: string;
  network: string;
  lastVerifiedAt: string; // ISO date
};

export const affiliateLinks: Record<string, AffiliateEntry> = {
  // Add real affiliate slugs here as tools are onboarded.
  // Example (remove before launch):
  // "heidi-health": {
  //   destination: "https://heidihealth.com/?ref=aitoolcompare",
  //   network: "direct",
  //   lastVerifiedAt: "2026-05-13",
  // },

};
