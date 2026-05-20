import Link from "next/link";

export function AffiliateDisclosure() {
  return (
    <div className="not-prose my-10 text-center text-xs text-text-subtle">
      <p>
        Some links on this page may be affiliate links or sponsored content — see our{" "}
        <Link
          href="/disclosure"
          className="underline underline-offset-2 transition-colors duration-150 hover:text-text"
        >
          disclosure policy
        </Link>
        . Sponsorship does not affect our editorial conclusions.
      </p>
    </div>
  );
}
