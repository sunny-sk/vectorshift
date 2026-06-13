import { DraggableNode } from "./draggableNode";

const nodes = [
  { type: "customInput", label: "Input" },
  { type: "llm", label: "LLM" },
  { type: "customOutput", label: "Output" },
  { type: "text", label: "Text" },
  { type: "parser", label: "Parser" },
  { type: "merger", label: "Merger" },
  { type: "ifElse", label: "If / Else" },
  { type: "math", label: "Math" },
  { type: "api", label: "API" },
  { type: "filter", label: "Filter" },
];

export const PipelineToolbar = () => {
  return (
    <div className="absolute top-4 left-4 z-10 flex w-fit max-w-[calc(100vw-14rem)] flex-wrap gap-2 rounded-xl border border-border bg-accent-foreground/10 p-2 backdrop-blur">
      {nodes.map((node) => (
        <DraggableNode key={node.type} type={node.type} label={node.label} />
      ))}
    </div>
  );
};
