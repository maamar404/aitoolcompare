import Link from "next/link";

export function AffiliateDisclosure() {
  return (
    <div className="not-prose my-10 text-center text-xs text-text-subtle">
      <p>
        Some links on this page are affiliate links — we may earn a small commission at no extra cost to you.{" "}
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
