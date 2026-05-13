import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Site is noindex while operating on the Vercel preview domain.
  // Flip `disallow` to `allow` and update rules once a custom domain is live
  // and the global `robots: { index: false }` in layout.tsx is removed.
  return {
    rules: [
      {
        userAgent: "*",
        // Disallow everything until a real domain is in place
        disallow: "/",
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
