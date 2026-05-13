import Link from "next/link";

export function AffiliateDisclosure() {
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
