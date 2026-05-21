import Link from "next/link";
import { getAllMdx, type MdxResult } from "@/lib/mdx";

export function LatestBlog() {
  let posts: MdxResult<"blog">[];
  try {
    posts = getAllMdx("blog")
      .sort(
        (a, b) =>
          new Date(b.frontmatter.published_at).getTime() -
          new Date(a.frontmatter.published_at).getTime(),
      )
      .slice(0, 3);
  } catch {
    posts = [];
  }

  if (posts.length === 0) return null;

  const [featured, ...rest] = posts;

  return (
    <section aria-labelledby="blog-heading" className="border-t border-border py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
              From the blog
            </p>
            <h2
              id="blog-heading"
              className="text-3xl font-bold tracking-tight text-text md:text-4xl"
            >
              Industry takes worth reading
            </h2>
          </div>
          <Link
            href="/blog"
            className="shrink-0 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            All posts →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Featured post — takes 2 columns */}
          {featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-bg p-6 transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 lg:col-span-2"
            >
              <div className="flex flex-wrap gap-1.5">
                {featured.frontmatter.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent-bg px-2.5 py-0.5 text-xs font-semibold text-accent-text"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xl font-bold leading-snug text-text group-hover:text-accent transition-colors duration-150 md:text-2xl">
                {featured.frontmatter.title}
              </p>
              <p className="text-sm leading-relaxed text-text-muted line-clamp-3">
                {featured.frontmatter.excerpt}
              </p>
              <div className="mt-auto flex items-center justify-between text-xs text-text-subtle pt-4 border-t border-border">
                <span>{featured.frontmatter.author}</span>
                <time dateTime={featured.frontmatter.published_at}>
                  {new Date(featured.frontmatter.published_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </div>
            </Link>
          )}

          {/* Secondary posts — stack in 1 column */}
          <div className="flex flex-col gap-4">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-3 rounded-2xl border border-border bg-bg p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 flex-1"
              >
                <div className="flex flex-wrap gap-1.5">
                  {post.frontmatter.tags.slice(0, 1).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-medium text-text-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="font-bold text-text group-hover:text-accent transition-colors duration-150 leading-snug">
                  {post.frontmatter.title}
                </p>
                <time className="text-xs text-text-subtle" dateTime={post.frontmatter.published_at}>
                  {new Date(post.frontmatter.published_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
