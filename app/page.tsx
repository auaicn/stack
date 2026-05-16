import { StackGraph } from "@/components/StackGraph";
import { CATEGORIES } from "@/lib/categories";
import { getAllStacks } from "@/lib/stacks";

export default function HomePage() {
  const stacks = getAllStacks();
  const usedCategories = CATEGORIES.filter((c) =>
    stacks.some((s) => s.category === c.id),
  );

  return (
    <main className="flex h-screen flex-col">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <div>
          <h1 className="text-sm font-semibold text-slate-900">
            Tech Stack Mindmap
          </h1>
          <p className="text-[11px] text-slate-500">
            노드를 클릭하면 해당 기술의 정리 노트를 볼 수 있어요.
          </p>
        </div>
        <ul className="flex flex-wrap items-center gap-3">
          {usedCategories.map((c) => (
            <li
              key={c.id}
              className="flex items-center gap-1.5 text-[11px] text-slate-600"
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              {c.label}
            </li>
          ))}
        </ul>
      </header>
      <section className="relative flex-1">
        <StackGraph stacks={stacks} />
      </section>
    </main>
  );
}
