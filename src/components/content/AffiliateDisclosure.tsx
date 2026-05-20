import Link from "next/link";

export function AffiliateDisclosure() {
  return (
    <div className="not-prose my-10 text-center text-xs text-text-subtle">
      <p>
        Some links on this page point to vendor websites. We currently have no affiliate relationships — we earn nothing when you click.{" "}
        <Link
          href="/disclosure"
          className="underline underline-offset-2 transition-colors duration-150 hover:text-text"
        >
          Our reviews are always independent.
        </Link>
      </p>
    </div>
  );
}
