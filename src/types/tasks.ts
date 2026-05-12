export type Task = {
  slug: string;
  name: string;
  description: string;
  profession_ids: string[];
  tool_slugs: string[];
  is_published: boolean;
};
