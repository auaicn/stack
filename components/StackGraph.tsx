"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type NodeMouseHandler,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { buildGraph } from "@/lib/layout";
import type { Stack } from "@/lib/types";
import { CategoryNode, RootNode, TechNode } from "./nodes";
import { StackPanel } from "./StackPanel";

const nodeTypes = {
  root: RootNode,
  category: CategoryNode,
  tech: TechNode,
};

interface StackGraphProps {
  stacks: Stack[];
}

export function StackGraph({ stacks }: StackGraphProps) {
  const { nodes, edges, relatedEdges } = useMemo(
    () => buildGraph(stacks),
    [stacks],
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onNodeClick: NodeMouseHandler = useCallback((_event, node) => {
    if (node.type === "tech") {
      setSelectedId(node.id);
    }
  }, []);

  const onNodeMouseEnter: NodeMouseHandler = useCallback((_event, node) => {
    if (node.type === "tech") {
      setHoveredId(node.id);
    }
  }, []);

  const onNodeMouseLeave: NodeMouseHandler = useCallback(() => {
    setHoveredId(null);
  }, []);

  const activeId = hoveredId ?? selectedId;

  const visibleEdges = useMemo(() => {
    if (!activeId) return edges;
    const related = relatedEdges.filter(
      (e) => e.source === activeId || e.target === activeId,
    );
    return [...edges, ...related];
  }, [activeId, edges, relatedEdges]);

  const selected = selectedId
    ? stacks.find((s) => s.id === selectedId) ?? null
    : null;

  if (!mounted) {
    return <div className="h-full w-full" />;
  }

  return (
    <div className="relative h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={visibleEdges}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        onNodeMouseEnter={onNodeMouseEnter}
        onNodeMouseLeave={onNodeMouseLeave}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        proOptions={{ hideAttribution: true }}
        nodesDraggable
      >
        <Background gap={24} color="#e2e8f0" />
        <Controls showInteractive={false} />
        <MiniMap pannable zoomable className="!bg-white/80" />
      </ReactFlow>
      <StackPanel stack={selected} onClose={() => setSelectedId(null)} />
    </div>
  );
}
