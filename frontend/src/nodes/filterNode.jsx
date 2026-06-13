import { useState } from "react";
import { Position } from "reactflow";
import { Node } from "./Node";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const FilterNode = ({ id, data }) => {
  const [predicate, setPredicate] = useState(
    data?.predicate || "item => item.active"
  );

  return (
    <Node id={id}>
      <Node.Handle type="target" position={Position.Left} id="list" />
      <Node.Label label="Filter" />
      <Node.Body className="flex flex-col gap-3 pt-1">
        <Field>
          <FieldLabel
            htmlFor={`${id}-predicate`}
            className="text-xs text-muted-foreground"
          >
            Predicate
          </FieldLabel>
          <Input
            id={`${id}-predicate`}
            type="text"
            value={predicate}
            onChange={(e) => setPredicate(e.target.value)}
            className="h-8 font-mono text-xs"
          />
        </Field>
      </Node.Body>
      <Node.Handle type="source" position={Position.Right} id="filtered" />
    </Node>
  );
};
