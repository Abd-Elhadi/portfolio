export type DiagramNodeKind =
  "actor" | "core" | "service" | "store" | "external" | "guard" | "output" | "legacy";

export type DiagramNode = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  kind: DiagramNodeKind;
  description: string;
};

export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  bidirectional?: boolean;
};

export type DiagramSpec = {
  id: string;
  title: string;
  /** Plain-language text alternative describing the whole diagram. */
  summary: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};
