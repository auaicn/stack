"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { CATEGORY_MAP } from "@/lib/categories";
import type { Stack } from "@/lib/types";

interface StackPanelProps {
  stack: Stack | null;
  onClose: () => void;
}

export function StackPanel({ stack, onClose }: StackPanelProps) {
  if (!stack) return null;
  const category = CATEGORY_MAP[stack.category];

  return (
    <aside className="pointer-events-auto absolute right-0 top-0 z-10 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl">
      <header className="flex items-start justify-between gap-4 border-b border-slate-100 p-5">
        <div>
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium text-white"
            style={{ backgroundColor: category?.color ?? "#64748b" }}
          >
            {category?.label ?? stack.category}
          </div>
          <h2 className="mt-1.5 text-lg font-semibold text-slate-900">
            {stack.name}
          </h2>
          {stack.tagline ? (
            <p className="mt-0.5 text-xs text-slate-500">{stack.tagline}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </header>
      <div className="prose prose-slate max-w-none flex-1 overflow-y-auto p-5 text-xs">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {stack.content}
        </ReactMarkdown>
      </div>
    </aside>
  );
}
