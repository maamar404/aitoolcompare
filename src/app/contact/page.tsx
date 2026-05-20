import type { Metadata } from "next";
import { buildCanonicalUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Toolentra. Questions about reviews, partnership enquiries, corrections, or media inquiries.",
  alternates: { canonical: buildCanonicalUrl("/contact") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/contact"),
    title: "Contact — Toolentra",
    description: "Get in touch with the Toolentra editorial team.",
    siteName: siteConfig.name,
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]} />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text md:text-5xl">
            Contact us
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            Questions about reviews, factual corrections, or media enquiries.
            We read every message and respond within 2 business days.
          </p>
        </Container>
      </div>

      <Container className="py-12 md:py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px]">
          {/* Form */}
          <div className="max-w-xl">
            <ContactForm />
          </div>

          {/* Sidebar */}
          <aside>
            <div className="space-y-6 rounded-xl border border-border bg-bg-subtle p-6">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest text-text-subtle">
                  What we respond to
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-text-muted">
                  <li>Factual corrections to a review or comparison</li>
                  <li>Partnership and sponsorship enquiries</li>
                  <li>Questions about our methodology</li>
                  <li>Media and press enquiries</li>
                  <li>Privacy requests (include "Privacy Request" in subject)</li>
                </ul>
              </div>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest text-text-subtle">
                  What we don&apos;t respond to
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-text-muted">
                  <li>Vendor requests to improve a rating without editorial justification</li>
                  <li>Unsolicited guest post requests</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
