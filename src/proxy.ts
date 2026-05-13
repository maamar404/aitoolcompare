import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Enforce alphabetical slug order for comparison URLs.
// /compare/b-vs-a → 301 → /compare/a-vs-b
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const match = /^\/compare\/([^/]+)-vs-([^/]+)\/?$/.exec(pathname);
  if (match) {
    const [, left, right] = match;
    // Both segments defined (noUncheckedIndexedAccess guard)
    if (left && right && left > right) {
      const canonical = `/compare/${right}-vs-${left}`;
      return NextResponse.redirect(new URL(canonical, request.url), 301);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/compare/:slug*"],
};
