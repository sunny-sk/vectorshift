import { useState } from "react";
import { Position } from "reactflow";
import { Node } from "./Node";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || "add");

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
      <Node.Label label="Math" />
      <Node.Body className="flex flex-col gap-3 pt-1">
        <Field>
          <FieldLabel
            htmlFor={`${id}-op`}
            className="text-xs text-muted-foreground"
          >
            Operation
          </FieldLabel>
          <Select value={operation} onValueChange={setOperation}>
            <SelectTrigger id={`${id}-op`} className="h-8 w-full">
              <SelectValue placeholder="Select operation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="add">Add (+)</SelectItem>
              <SelectItem value="subtract">Subtract (−)</SelectItem>
              <SelectItem value="multiply">Multiply (×)</SelectItem>
              <SelectItem value="divide">Divide (÷)</SelectItem>
              <SelectItem value="power">Power (^)</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </Node.Body>
      <Node.Handle type="source" position={Position.Right} id="result" />
    </Node>
  );
};
