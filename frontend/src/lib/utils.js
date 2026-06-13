import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function preparePipelinePayload(nodes, edges) {
  nodes = nodes.map((node) => {
    return {
      id: node.id,
      type: node.type,
    };
  });
  edges = edges.map((edge) => {
    return {
      id: edge.id,
      source: edge.source,
      target: edge.target,
    };
  });
  return { nodes: nodes, edges: edges };
}
