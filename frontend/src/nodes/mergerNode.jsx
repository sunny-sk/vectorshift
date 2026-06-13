import { useState } from "react";
import { Position } from "reactflow";
import { Node } from "./Node";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const MergerNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator ?? ", ");

  return (
    <Node id={id}>
      <Node.Handle
        type="target"
        position={Position.Left}
        id="a"
        style={{ top: "35%" }}
      />
      <Node.Handle
        type="target"
        position={Position.Left}
        id="b"
        style={{ top: "70%" }}
      />
      <Node.Label label="Merger" />
      <Node.Body className="flex flex-col gap-3 pt-1">
        <Field>
          <FieldLabel
            htmlFor={`${id}-separator`}
            className="text-xs text-muted-foreground"
          >
            Separator
          </FieldLabel>
          <Input
            id={`${id}-separator`}
            type="text"
            value={separator}
            onChange={(e) => setSeparator(e.target.value)}
            className="h-8"
          />
        </Field>
      </Node.Body>
      <Node.Handle type="source" position={Position.Right} id="merged" />
    </Node>
  );
};
