type Props = {
  /** Affiliate slug — routes through /go/[slug] and logs the click */
  slug?: string;
  /** Direct fallback URL when no affiliate slug is available */
  href?: string;
  label?: string;
  className?: string;
};

export function AffiliateCTA({ slug, href, label, className }: Props) {
  const destination = slug ? `/go/${slug}` : href;
  if (!destination) return null;

  const isAffiliate = Boolean(slug);
  const text = label ?? "Visit website";

  return (
    <a
      href={destination}
      rel={isAffiliate ? "sponsored noopener nofollow" : "noopener noreferrer"}
      target="_blank"
      className={`not-prose inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${className ?? ""}`}
    >
      {text}
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
