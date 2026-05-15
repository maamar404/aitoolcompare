import { NextRequest, NextResponse } from "next/server";
import { affiliateLinks } from "@/data/affiliate-links";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { UTM_SOURCE, UTM_MEDIUM } from "@/config/affiliates";
import { tools } from "@/data/tools";

export const runtime = "nodejs";

type Params = { params: Promise<{ slug: string }> };

export async function GET(request: NextRequest, { params }: Params) {
  const { slug } = await params;
  const entry = affiliateLinks[slug];

  if (!entry) {
    const tool = tools.find((t) => t.affiliate_slug === slug || t.slug === slug);
    if (tool) {
      return NextResponse.redirect(tool.website_url, { status: 302 });
    }
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Fire-and-forget click log — 100ms abort timeout so it never blocks the redirect
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 100);

  void Promise.resolve(
    createSupabaseServerClient()
      .from("affiliate_clicks")
      .insert({
        slug,
        referrer: request.headers.get("referer") ?? null,
        user_agent: request.headers.get("user-agent") ?? null,
      }),
  ).then(() => clearTimeout(timeout)).catch(() => clearTimeout(timeout));

  // Build destination URL with UTM params
  const destination = new URL(entry.destination);
  destination.searchParams.set("utm_source", UTM_SOURCE);
  destination.searchParams.set("utm_medium", UTM_MEDIUM);
  destination.searchParams.set("utm_campaign", slug);

  return NextResponse.redirect(destination.toString(), { status: 302 });
}
