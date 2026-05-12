import { env } from "@/lib/env";

export const siteConfig = {
  name: "AiToolCompare",
  url: env.NEXT_PUBLIC_SITE_URL,
  defaultTitle: "AiToolCompare — Independent AI Tool Reviews",
  defaultDescription:
    "Honest, independent reviews and comparisons of AI tools for therapists, real estate agents, and teachers. We test the tools. We don't sell them.",
  defaultOgImage: "/images/og/default.png",
  twitterHandle: "@AiToolCompare",
} as const;

export type SiteConfig = typeof siteConfig;
