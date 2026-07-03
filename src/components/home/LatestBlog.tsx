import Image from "next/image";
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

  return (
    <section aria-labelledby="blog-heading" className="py-16 md:py-20">
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2
            id="blog-heading"
            className="text-3xl font-semibold tracking-tight text-text"
          >
            From the blog
          </h2>
          <Link
            href="/blog"
            className="shrink-0 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            All posts →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col border border-border bg-bg-subtle overflow-hidden transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              {post.frontmatter.cover_image && (
                <div className="relative h-56 w-full overflow-hidden bg-bg-muted">
                  <Image
                    src={post.frontmatter.cover_image}
                    alt={post.frontmatter.cover_image_alt ?? post.frontmatter.title}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              )}
              <div className="flex flex-col gap-3 p-6">
                <div className="flex flex-wrap gap-1.5">
                  {post.frontmatter.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-medium text-text-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="font-semibold text-text group-hover:text-accent transition-colors duration-150 leading-snug">
                  {post.frontmatter.title}
                </p>
                <p className="text-sm leading-relaxed text-text-muted line-clamp-2">
                  {post.frontmatter.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between text-xs text-text-subtle">
                  <span>{post.frontmatter.author}</span>
                  <time dateTime={post.frontmatter.published_at}>
                    {new Date(post.frontmatter.published_at).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" },
                    )}
                  </time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
