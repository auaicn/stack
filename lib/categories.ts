import type { Category, CategoryId } from "./types";

export const CATEGORIES: Category[] = [
  { id: "language", label: "Language", color: "#6366f1" },
  { id: "frontend", label: "Frontend", color: "#06b6d4" },
  { id: "backend", label: "Backend", color: "#10b981" },
  { id: "database", label: "Database", color: "#f59e0b" },
  { id: "data", label: "Data", color: "#14b8a6" },
  { id: "devops", label: "DevOps", color: "#ef4444" },
  { id: "cloud", label: "Cloud", color: "#0ea5e9" },
  { id: "mobile", label: "Mobile", color: "#a855f7" },
  { id: "ai", label: "AI / ML", color: "#ec4899" },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;
