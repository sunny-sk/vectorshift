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

export const ParserNode = ({ id, data }) => {
  const [format, setFormat] = useState(data?.format || "JSON");

  return (
    <Node id={id}>
      <Node.Handle type="target" position={Position.Left} id="input" />
      <Node.Label label="Parser" />
      <Node.Body className="flex flex-col gap-3 pt-1">
        <Field>
          <FieldLabel
            htmlFor={`${id}-format`}
            className="text-xs text-muted-foreground"
          >
            Format
          </FieldLabel>
          <Select value={format} onValueChange={setFormat}>
            <SelectTrigger id={`${id}-format`} className="h-8 w-full">
              <SelectValue placeholder="Select format" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="JSON">JSON</SelectItem>
              <SelectItem value="CSV">CSV</SelectItem>
              <SelectItem value="XML">XML</SelectItem>
              <SelectItem value="YAML">YAML</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </Node.Body>
      <Node.Handle type="source" position={Position.Right} id="parsed" />
    </Node>
  );
};
