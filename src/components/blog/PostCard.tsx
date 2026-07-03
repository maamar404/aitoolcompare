import Image from "next/image";
import Link from "next/link";
import readingTime from "reading-time";
import type { BlogFrontmatter } from "@/types";

type Props = {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
};

export function PostCard({ slug, frontmatter, content }: Props) {
  const readStats = readingTime(content);

  return (
    <article className="group flex w-full flex-col border border-border bg-bg-subtle overflow-hidden transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted">
      {/* Cover image */}
      {frontmatter.cover_image && (
        <Link href={`/blog/${slug}`} tabIndex={-1} aria-hidden="true">
          <div className="relative h-56 w-full overflow-hidden bg-bg-muted">
            <Image
              src={frontmatter.cover_image}
              alt={frontmatter.cover_image_alt ?? frontmatter.title}
              fill
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        </Link>
      )}

      <div className="flex flex-col gap-4 p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-medium text-text-subtle"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold leading-snug text-text">
          <Link
            href={`/blog/${slug}`}
            className="transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {frontmatter.title}
          </Link>
        </h2>

        {/* Excerpt */}
        <p className="text-sm leading-relaxed text-text-muted line-clamp-3">
          {frontmatter.excerpt}
        </p>

        {/* Meta */}
        <div className="mt-auto flex flex-wrap items-center gap-3 text-xs text-text-subtle">
          <span>{frontmatter.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={frontmatter.published_at}>
            {new Date(frontmatter.published_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{readStats.text}</span>
        </div>
      </div>
    </article>
  );
}
