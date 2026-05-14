import Link from "next/link";

type Props = {
  /** Compact single-line variant for above-the-fold placement. */
  compact?: boolean;
};

export function AffiliateDisclosure({ compact = false }: Props) {
  if (compact) {
    return (
      <p className="text-xs text-text-subtle">
        <span className="font-medium text-text-muted">Affiliate disclosure:</span>{" "}
        We earn a commission on some links.{" "}
        <Link
          href="/disclosure"
          className="underline underline-offset-2 transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
        >
          See methodology
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="not-prose my-10 rounded-lg border border-border bg-bg-subtle px-5 py-4 text-sm text-text-muted">
      <p>
        <span className="font-semibold text-text">Affiliate disclosure:</span>{" "}
        We earn a commission if you sign up through our affiliate links. Our
        reviews and rankings are independent —{" "}
        <Link
          href="/disclosure"
          className="text-accent underline underline-offset-2 hover:text-accent-hover transition-colors duration-150"
        >
          see our methodology for details
        </Link>
        .
      </p>
    </div>
  );
}
