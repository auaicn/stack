export type CategoryId =
  | "language"
  | "frontend"
  | "backend"
  | "database"
  | "data"
  | "devops"
  | "cloud"
  | "mobile"
  | "ai";

export interface Category {
  id: CategoryId;
  label: string;
  color: string;
}

export interface StackMeta {
  id: string;
  name: string;
  category: CategoryId;
  tagline?: string;
  related?: string[];
}

export interface Stack extends StackMeta {
  content: string;
}
