import type { Edge, Node } from "@xyflow/react";
import { CATEGORIES, CATEGORY_MAP } from "./categories";
import type { Stack } from "./types";

const ROOT_ID = "__root__";
const CATEGORY_PREFIX = "__cat__";
const CATEGORY_RADIUS = 260;
const TECH_RADIUS = 560;
const MIN_WEDGE = Math.PI / 8;

export interface BuildResult {
  nodes: Node[];
  edges: Edge[];
  relatedEdges: Edge[];
}

export function buildGraph(stacks: Stack[]): BuildResult {
  const usedCategories = CATEGORIES.filter((cat) =>
    stacks.some((s) => s.category === cat.id),
  );

  const techsByCategory = new Map<string, Stack[]>();
  for (const stack of stacks) {
    const arr = techsByCategory.get(stack.category) ?? [];
    arr.push(stack);
    techsByCategory.set(stack.category, arr);
  }

  type Wedge = {
    cat: (typeof usedCategories)[number];
    techs: Stack[];
    size: number;
    start: number;
    end: number;
    center: number;
  };

  const totalTechs = stacks.length;
  const rawWedges: Wedge[] = usedCategories.map((cat) => {
    const techs = techsByCategory.get(cat.id) ?? [];
    const proportional = (techs.length / totalTechs) * 2 * Math.PI;
    return {
      cat,
      techs,
      size: Math.max(MIN_WEDGE, proportional),
      start: 0,
      end: 0,
      center: 0,
    };
  });

  const totalRaw = rawWedges.reduce((s, w) => s + w.size, 0);
  const scale = (2 * Math.PI) / totalRaw;
  let cursor = -Math.PI / 2;
  for (const w of rawWedges) {
    w.size *= scale;
    w.start = cursor;
    w.end = cursor + w.size;
    w.center = cursor + w.size / 2;
    cursor = w.end;
  }

  const nodes: Node[] = [
    {
      id: ROOT_ID,
      type: "root",
      position: { x: 0, y: 0 },
      data: { label: "Tech Stack" },
      draggable: false,
    },
  ];
  const edges: Edge[] = [];

  for (const w of rawWedges) {
    const catX = CATEGORY_RADIUS * Math.cos(w.center);
    const catY = CATEGORY_RADIUS * Math.sin(w.center);
    const catNodeId = CATEGORY_PREFIX + w.cat.id;

    nodes.push({
      id: catNodeId,
      type: "category",
      position: { x: catX, y: catY },
      data: { label: w.cat.label, color: w.cat.color },
      draggable: false,
    });
    edges.push({
      id: `${ROOT_ID}-${catNodeId}`,
      source: ROOT_ID,
      target: catNodeId,
      style: { stroke: w.cat.color, strokeWidth: 2 },
    });

    const numTechs = w.techs.length;
    const padding = w.size * 0.08;
    const span = Math.max(0, w.size - padding * 2);
    const start = w.start + padding;

    w.techs.forEach((tech, idx) => {
      const techAngle =
        numTechs === 1
          ? w.center
          : start + (idx / (numTechs - 1)) * span;
      const techX = TECH_RADIUS * Math.cos(techAngle);
      const techY = TECH_RADIUS * Math.sin(techAngle);

      nodes.push({
        id: tech.id,
        type: "tech",
        position: { x: techX, y: techY },
        data: {
          label: tech.name,
          tagline: tech.tagline,
          color: w.cat.color,
          stackId: tech.id,
        },
      });
      edges.push({
        id: `${catNodeId}-${tech.id}`,
        source: catNodeId,
        target: tech.id,
        style: { stroke: w.cat.color, strokeWidth: 1.2, opacity: 0.55 },
      });
    });
  }

  const relatedEdges: Edge[] = [];
  for (const stack of stacks) {
    if (!stack.related) continue;
    for (const targetId of stack.related) {
      if (!stacks.find((s) => s.id === targetId)) continue;
      const edgeId = `rel-${[stack.id, targetId].sort().join("-")}`;
      if (relatedEdges.find((e) => e.id === edgeId)) continue;
      relatedEdges.push({
        id: edgeId,
        source: stack.id,
        target: targetId,
        style: { stroke: "#64748b", strokeDasharray: "4 4", strokeWidth: 1.5 },
        animated: false,
      });
    }
  }

  return { nodes, edges, relatedEdges };
}

export { CATEGORY_MAP };
