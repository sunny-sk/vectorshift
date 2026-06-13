import { useState } from "react";
import { Position } from "reactflow";
import { Node } from "./Node";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const IfElseNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "{{value}} > 0");

  return (
    <Node id={id}>
      <Node.Handle
        type="target"
        position={Position.Left}
        id="value"
        style={{ top: "50%" }}
      />
      <Node.Label label="If / Else" />
      <Node.Body className="flex flex-col gap-3 pt-1">
        <Field>
          <FieldLabel
            htmlFor={`${id}-condition`}
            className="text-xs text-muted-foreground"
          >
            Condition
          </FieldLabel>
          <Input
            id={`${id}-condition`}
            type="text"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="h-8 font-mono text-xs"
          />
        </Field>
      </Node.Body>
      <Node.Handle
        type="source"
        position={Position.Right}
        id="true"
        style={{ top: "35%" }}
      />
      <Node.Handle
        type="source"
        position={Position.Right}
        id="false"
        style={{ top: "70%" }}
      />
    </Node>
  );
};
