import { PostCard } from "./PostCard";
import type { MdxResult } from "@/lib/mdx";

type Props = {
  posts: MdxResult<"blog">[];
};

export function BlogList({ posts }: Props) {
  if (posts.length === 0) {
    return (
      <p className="text-text-muted">
        No posts published yet. Check back soon.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="flex">
          <PostCard
            slug={post.slug}
            frontmatter={post.frontmatter}
            content={post.content}
          />
        </li>
      ))}
    </ul>
  );
}
