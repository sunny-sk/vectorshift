import { Card, CardContent } from "@/components/ui/card";
import { FieldLabel } from "@/components/ui/field";
import { useStore } from "@/store/store";
import clsx from "clsx";
import { createContext, useContext, Children, isValidElement } from "react";
import { Handle as RFHandle, Position } from "reactflow";

const NodeContext = createContext(null);

const useNodeId = () => {
  const ctx = useContext(NodeContext);
  if (!ctx) throw new Error("Node.* parts must be rendered inside <Node>");
  return ctx.id;
};

export const Node = ({ id = "id", title, className, style, children }) => {
  const removeNode = useStore((state) => state.removeNode);
  const validElements = Children.toArray(children).filter(isValidElement);
  const left = validElements.filter(
    (c) => c.type === Node.Handle && c.props.position === "left"
  );
  const right = validElements.filter(
    (c) => c.type === Node.Handle && c.props.position === "right"
  );
  const body = validElements.filter((c) => c.type !== Node.Handle);
  return (
    <NodeContext.Provider value={{ id }}>
      <Card
        style={style}
        className={clsx(
          "group relative w-64 gap-0 overflow-visible py-2 shadow-sm transition-[width] duration-200",
          className
        )}
      >
        <button
          type="button"
          aria-label="Remove node"
          onClick={() => removeNode(id)}
          className="nodrag absolute top-1.5 right-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground/70 opacity-0 transition-all duration-150 hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3 w-3"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        {left}
        <CardContent className="flex flex-col gap-2 px-3 pb-1 text-sm">
          {body}
        </CardContent>
        {right}
      </Card>
    </NodeContext.Provider>
  );
};

Node.Handle = ({ type, position, id: handleId, ...props }) => {
  const id = useNodeId();
  return (
    <RFHandle
      type={type}
      position={position === "left" ? Position.Left : Position.Right}
      id={`${id}-${handleId}`}
      {...props}
    />
  );
};
Node.Label = ({ label = "Label", className }) => {
  return (
    <FieldLabel className={clsx("text-sm", className)}>{label}</FieldLabel>
  );
};
Node.Body = ({ children, className, allowToDrag = false }) => (
  <div className={clsx(allowToDrag ? "" : "nodrag", className)}>{children}</div>
);
