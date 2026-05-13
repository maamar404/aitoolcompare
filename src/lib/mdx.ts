import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { ZodError, ZodType } from "zod";
import type {
  ReviewFrontmatter,
  ComparisonFrontmatter,
  PillarFrontmatter,
  BlogFrontmatter,
} from "@/types";
import {
  reviewFrontmatterSchema,
  comparisonFrontmatterSchema,
  pillarFrontmatterSchema,
  blogPostFrontmatterSchema,
} from "@/lib/schemas";

const CONTENT_ROOT = path.join(process.cwd(), "content");

type FrontmatterMap = {
  reviews: ReviewFrontmatter;
  comparisons: ComparisonFrontmatter;
  pillars: PillarFrontmatter;
  blog: BlogFrontmatter;
};

type RootDirectory = keyof FrontmatterMap;

// A valid directory is either a root key or a root key followed by a sub-path.
type MdxDir = RootDirectory | `${RootDirectory}/${string}`;

// Extract the root key from a directory string so the return type is correct.
type RootOf<D extends MdxDir> = D extends `${infer R}/${string}`
  ? R extends RootDirectory
    ? R
    : never
  : D extends RootDirectory
  ? D
  : never;

export type MdxResult<D extends MdxDir> = {
  frontmatter: FrontmatterMap[RootOf<D>];
  content: string;
  slug: string;
};

type SchemaMap = {
  [K in RootDirectory]: ZodType<FrontmatterMap[K]>;
};

const schemaByDirectory: SchemaMap = {
  reviews: reviewFrontmatterSchema as ZodType<ReviewFrontmatter>,
  comparisons: comparisonFrontmatterSchema as ZodType<ComparisonFrontmatter>,
  pillars: pillarFrontmatterSchema as ZodType<PillarFrontmatter>,
  blog: blogPostFrontmatterSchema as ZodType<BlogFrontmatter>,
};

function resolveDir(directory: string): string {
  return path.join(CONTENT_ROOT, directory);
}

function pickSchema(directory: string): ZodType {
  const root = directory.split("/")[0] as RootDirectory;
  const schema = schemaByDirectory[root];
  if (!schema) {
    throw new Error(`No Zod schema registered for content directory: "${root}"`);
  }
  return schema;
}

export function getMdxBySlug<D extends MdxDir>(
  directory: D,
  slug: string,
): MdxResult<D> {
  // Validate schema registration before touching the filesystem.
  const schema = pickSchema(directory);

  const dir = resolveDir(directory);
  const filePath = path.join(dir, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    throw new Error(`MDX file not found: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  let frontmatter: FrontmatterMap[RootOf<D>];
  try {
    frontmatter = schema.parse(data) as FrontmatterMap[RootOf<D>];
  } catch (e) {
    if (e instanceof ZodError) {
      const issues = e.issues
        .map((i) => `[${i.path.join(".")}] ${i.message}`)
        .join("\n");
      throw new Error(`Invalid frontmatter in ${filePath}:\n${issues}`);
    }
    throw e;
  }

  return { frontmatter, content: content.trim(), slug };
}

export function getAllMdx<D extends MdxDir>(directory: D): MdxResult<D>[] {
  const dir = resolveDir(directory);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  return files.map((file) => getMdxBySlug(directory, file.replace(/\.mdx$/, "")));
}

export function getAllMdxSlugs(directory: string): string[] {
  const dir = resolveDir(directory);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}
