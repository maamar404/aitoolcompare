import { z } from "zod";

const faqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const reviewFrontmatterSchema = z.object({
  type: z.literal("review"),
  tool_slug: z.string().min(1),
  profession_slug: z.string().min(1),
  title: z.string().min(1).max(60),
  description: z.string().min(140).max(160),
  slug: z.string().min(1),
  rating: z.number().min(0).max(5),
  verdict_short: z.string().min(1),
  published_at: z.string().date(),
  last_data_updated_at: z.string().date(),
  reviewed_by: z.string().min(1),
  faqs: z.array(faqItemSchema).min(5),
});

export const comparisonFrontmatterSchema = z.object({
  type: z.literal("comparison"),
  tool_a_slug: z.string().min(1),
  tool_b_slug: z.string().min(1),
  primary_profession_slug: z.string().min(1),
  title: z.string().min(1).max(60),
  description: z.string().min(140).max(160),
  slug: z.string().min(1),
  verdict_one_liner: z.string().min(1),
  winner_price: z.string().min(1),
  winner_features: z.string().min(1),
  winner_compliance: z.string().min(1),
  winner_solo: z.string().min(1),
  winner_team: z.string().min(1),
  pick_a_when: z.array(z.string().min(1)).min(3).max(5),
  pick_b_when: z.array(z.string().min(1)).min(3).max(5),
  faqs: z.array(faqItemSchema).min(5),
  published_at: z.string().date(),
  last_data_updated_at: z.string().date(),
});

export const pillarFrontmatterSchema = z.object({
  type: z.literal("pillar"),
  profession_slug: z.string().min(1),
  title: z.string().min(1).max(60),
  description: z.string().min(140).max(160),
  slug: z.string().min(1),
  top_tools: z.array(z.string().min(1)).min(1),
  faqs: z.array(faqItemSchema).min(8),
});

export const blogPostFrontmatterSchema = z.object({
  type: z.literal("blog"),
  title: z.string().min(1).max(60),
  description: z.string().min(140).max(160),
  slug: z.string().min(1),
  excerpt: z.string().min(1),
  published_at: z.string().date(),
  updated_at: z.string().date(),
  tags: z.array(z.string().min(1)).min(1),
  author: z.string().min(1),
  cover_image: z.string().optional(),
  cover_image_alt: z.string().optional(),
});

export type ReviewFrontmatterInput = z.input<typeof reviewFrontmatterSchema>;
export type ComparisonFrontmatterInput = z.input<typeof comparisonFrontmatterSchema>;
export type PillarFrontmatterInput = z.input<typeof pillarFrontmatterSchema>;
export type BlogPostFrontmatterInput = z.input<typeof blogPostFrontmatterSchema>;
