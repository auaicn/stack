"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";

export function RootNode({ data }: NodeProps) {
  const label = (data as { label: string }).label;
  return (
    <div className="rounded-full bg-slate-900 px-5 py-3 text-center text-white shadow-lg ring-2 ring-slate-700">
      <div className="text-sm font-semibold">{label}</div>
      <Handle type="source" position={Position.Bottom} className="!opacity-0" />
    </div>
  );
}

export function CategoryNode({ data }: NodeProps) {
  const { label, color } = data as { label: string; color: string };
  return (
    <div
      className="rounded-xl px-3.5 py-2 text-white shadow-md ring-1 ring-white/20"
      style={{ backgroundColor: color }}
    >
      <Handle type="target" position={Position.Top} className="!opacity-0" />
      <div className="text-xs font-semibold">{label}</div>
      <Handle type="source" position={Position.Bottom} className="!opacity-0" />
    </div>
  );
}

export function TechNode({ data, selected }: NodeProps) {
  const { label, color } = data as {
    label: string;
    color: string;
  };
  return (
    <div
      className={`rounded-lg bg-white px-2.5 py-1 text-xs text-slate-900 shadow transition ${
        selected
          ? "ring-2 ring-offset-1"
          : "ring-1 ring-slate-200 hover:ring-slate-400"
      }`}
      style={
        selected
          ? ({ ["--tw-ring-color" as string]: color } as React.CSSProperties)
          : undefined
      }
    >
      <Handle type="target" position={Position.Top} className="!opacity-0" />
      <div className="flex items-center gap-1.5 whitespace-nowrap">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span className="font-medium">{label}</span>
      </div>
      <Handle type="source" position={Position.Bottom} className="!opacity-0" />
    </div>
  );
}
