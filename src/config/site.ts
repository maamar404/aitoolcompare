import { env } from "@/lib/env";

export const siteConfig = {
  name: "Toolentra",
  url: env.NEXT_PUBLIC_SITE_URL,
  defaultTitle: "Toolentra — Independent AI Tool Reviews",
  defaultDescription:
    "Honest, independent reviews and comparisons of AI tools for professionals — therapists, real estate agents, teachers, and more. We research every tool in depth. We don't sell them.",
  defaultOgImage: "/images/og/default.png",
  twitterHandle: "@Toolentra",
} as const;

export type SiteConfig = typeof siteConfig;
