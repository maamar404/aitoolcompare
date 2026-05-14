import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Matches comparison slugs: two kebab-case segments joined by "-vs-"
const VS_RE = /^([a-z0-9-]+)-vs-([a-z0-9-]+)$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Compute the fully-canonical pathname in one pass so we issue at most one
  // redirect per request even when multiple normalisations apply.

  // Step 1: lowercase + trailing-slash removal (skip root "/")
  let canonical = pathname.toLowerCase();
  if (canonical !== "/" && canonical.endsWith("/")) {
    canonical = canonical.slice(0, -1);
  }

  // Step 2: comparison slug alphabetical ordering
  const compareMatch = canonical.match(/^\/compare\/(.+)$/);
  if (compareMatch) {
    const slug = compareMatch[1];
    if (slug) {
      const vsMatch = slug.match(VS_RE);
      if (vsMatch) {
        const [, a, b] = vsMatch;
        if (a && b && a > b) {
          canonical = `/compare/${b}-vs-${a}`;
        }
      }
    }
  }

  // Only redirect when something changed
  if (canonical !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = canonical;
    return NextResponse.redirect(url, { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Run on all paths except Next.js internals and static files
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|images/).*)",
  ],
};
