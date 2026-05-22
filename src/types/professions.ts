export type Profession = {
  slug: string;
  name: string;
  name_plural: string;
  description: string;
  hero_image_url?: string;
  hero_image_alt?: string;
  top_tool_slugs: string[];
  task_ids: string[];
  is_published: boolean;
};
