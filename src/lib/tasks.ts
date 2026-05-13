import { tasks } from "@/data/tasks";
import type { Task } from "@/types";

export function getAllTasks(): Task[] {
  return tasks.filter((t) => t.is_published);
}

export function getTaskBySlug(slug: string): Task {
  const task = tasks.find((t) => t.slug === slug);
  if (!task) throw new Error(`Task not found: "${slug}"`);
  return task;
}

export function getTasksByProfession(professionSlug: string): Task[] {
  return tasks.filter(
    (t) => t.is_published && t.profession_ids.includes(professionSlug),
  );
}
