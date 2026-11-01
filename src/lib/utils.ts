import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Project } from "@/types/api";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const STATUS_LABELS: Record<Project["status"], string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  archived: "Archived",
  exploration: "Exploration",
};

/** "2026 · Shipped · Rust, SSI": the one-line summary under a project title. */
export function projectMeta(project: Project, { tags = true } = {}) {
  const parts = [String(project.year), STATUS_LABELS[project.status]];
  if (tags && project.tags.length) parts.push(project.tags.join(", "));
  return parts.join(" · ");
}
