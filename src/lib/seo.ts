import { siteConfig } from "@/config/site";
import type { Tool } from "@/types";
import type {
  ReviewFrontmatter,
  ComparisonFrontmatter,
  BlogFrontmatter,
  FaqItem,
} from "@/types";

type BlogPostSummary = {
  slug: string;
  title: string;
  datePublished: string;
  author: string;
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

function toolOfferSchema(tool: Tool) {
  if (tool.starting_price_usd === null) return undefined;
  return {
    "@type": "Offer",
    price: tool.starting_price_usd,
    priceCurrency: "USD",
    priceValidUntil: tool.last_data_updated_at,
    availability: "https://schema.org/InStock",
  };
}

// ── Organization ──────────────────────────────────────────────────────────────

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.defaultOgImage),
    sameAs: [] as string[],
  };
}

// ── WebSite (home page) ───────────────────────────────────────────────────────

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// ── Review page ───────────────────────────────────────────────────────────────

export function buildReviewSchema(tool: Tool, review: ReviewFrontmatter) {
  const pageUrl = absoluteUrl(
    `/for/${review.profession_slug}/${review.slug}`,
  );

  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    url: tool.website_url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: tool.description_short,
    image: absoluteUrl(tool.logo_url),
    offers: toolOfferSchema(tool),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
      reviewCount: 1,
    },
  };

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    name: review.title,
    url: pageUrl,
    reviewBody: review.verdict_short,
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    author: {
      "@type": "Person",
      name: review.reviewed_by,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    datePublished: review.published_at,
    dateModified: review.last_data_updated_at,
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: tool.name,
      url: tool.website_url,
    },
  };

  return [softwareApp, reviewSchema];
}

// ── Comparison page ───────────────────────────────────────────────────────────

export function buildComparisonSchema(
  toolA: Tool,
  toolB: Tool,
  comparison: ComparisonFrontmatter,
) {
  const pageUrl = absoluteUrl(`/compare/${comparison.slug}`);
  const ogImage = absoluteUrl(
    `/api/og?title=${encodeURIComponent(comparison.title)}&type=comparison`,
  );

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: comparison.title,
    description: comparison.description,
    url: pageUrl,
    image: [ogImage],
    datePublished: comparison.published_at,
    dateModified: comparison.last_data_updated_at,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mentions: [
      {
        "@type": "SoftwareApplication",
        name: toolA.name,
        url: toolA.website_url,
      },
      {
        "@type": "SoftwareApplication",
        name: toolB.name,
        url: toolB.website_url,
      },
    ],
  };
}

// ── Blog article ──────────────────────────────────────────────────────────────

export function buildArticleSchema(post: BlogFrontmatter) {
  const pageUrl = absoluteUrl(`/blog/${post.slug}`);
  const ogImage = absoluteUrl(
    `/api/og?title=${encodeURIComponent(post.title)}&type=blog`,
  );
  const schemaImage = post.cover_image
    ? [absoluteUrl(post.cover_image), ogImage]
    : [ogImage];

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: pageUrl,
    image: schemaImage,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

// ── Blog index ────────────────────────────────────────────────────────────────

export function buildBlogIndexSchema(posts: BlogPostSummary[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Blog — ${siteConfig.name}`,
    url: absoluteUrl("/blog"),
    description:
      "Industry analysis, deep dives, and honest opinions on AI tools for professionals — therapists, real estate agents, teachers, and more.",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.datePublished,
      author: {
        "@type": "Person",
        name: p.author,
      },
    })),
  };
}

// ── FAQPage ───────────────────────────────────────────────────────────────────

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// ── BreadcrumbList ────────────────────────────────────────────────────────────

export function buildBreadcrumbSchema(
  items: { label: string; href: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

// ── CollectionPage (pillar) ───────────────────────────────────────────────────

export function buildCollectionPageSchema({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(url),
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    hasPart: items.map((item) => ({
      "@type": "WebPage",
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

// ── Metadata helpers ──────────────────────────────────────────────────────────

export function buildCanonicalUrl(path: string): string {
  return absoluteUrl(path);
}

export function buildOgImageUrl(path?: string): string {
  return absoluteUrl(path ?? siteConfig.defaultOgImage);
}
