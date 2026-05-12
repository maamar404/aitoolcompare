import { siteConfig } from "@/config/site";

export const UTM_SOURCE = siteConfig.name.toLowerCase().replace(/\s+/g, "-");
export const UTM_MEDIUM = "affiliate";

export function buildUtmParams(campaign: string): string {
  const params = new URLSearchParams({
    utm_source: UTM_SOURCE,
    utm_medium: UTM_MEDIUM,
    utm_campaign: campaign,
  });
  return params.toString();
}

export const AFFILIATE_DISCLOSURE =
  "We earn a commission if you sign up through our affiliate links. Our reviews and rankings are independent — see our methodology for details.";

export const AFFILIATE_DISCLOSURE_HREF = "/disclosure";

export const AFFILIATE_LINK_PROPS = {
  rel: "sponsored noopener nofollow",
  target: "_blank",
} as const;
