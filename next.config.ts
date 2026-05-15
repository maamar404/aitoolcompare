import type { NextConfig } from "next";

// Supabase project hostname — used in CSP connect-src.
// This is the public URL prefix only (no key); safe to inline here.
const SUPABASE_HOST = "lfmsljhflartuweowkmd.supabase.co";

const securityHeaders = [
  // Prevent MIME-type sniffing
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  // Disallow embedding in iframes (clickjacking protection)
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  // Send full URL as referrer to same origin; only origin to cross-origin HTTPS
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  // Disable sensors and APIs the site never uses
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  // Content Security Policy
  // script-src: 'unsafe-inline' is required for Next.js inline hydration scripts
  //   and JSON-LD <script> tags on SSG pages. There is no nonce/hash alternative
  //   for fully static output without a custom server.
  // style-src: 'unsafe-inline' is required for Tailwind's runtime style injection
  //   and Next.js's own inline critical CSS.
  // img-src: data: covers base64 images; blob: covers next/image object URLs.
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      `connect-src 'self' https://${SUPABASE_HOST}`,
      "img-src 'self' data: blob: https:",
      "font-src 'self'",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
  // Strict Transport Security — 2 years, include subdomains
  // Only effective over HTTPS; Vercel handles the TLS termination.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    return [
      {
        // Apply to all routes
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
