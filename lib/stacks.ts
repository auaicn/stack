import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Stack, StackMeta } from "./types";

const STACKS_DIR = path.join(process.cwd(), "content", "stacks");

export function getAllStacks(): Stack[] {
  if (!fs.existsSync(STACKS_DIR)) return [];

  const files = fs
    .readdirSync(STACKS_DIR)
    .filter((f) => f.endsWith(".md"));

  return files
    .map((file) => {
      const fullPath = path.join(STACKS_DIR, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(raw);
      const meta = data as StackMeta;
      return {
        ...meta,
        id: meta.id ?? file.replace(/\.md$/, ""),
        content,
      } satisfies Stack;
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
