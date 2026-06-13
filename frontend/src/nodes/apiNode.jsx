import { useState } from "react";
import { Position } from "reactflow";
import { Node } from "./Node";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const ApiNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || "https://api.example.com");
  const [method, setMethod] = useState(data?.method || "GET");

  return (
    <Node id={id}>
      <Node.Handle
        type="target"
        position={Position.Left}
        id="body"
        style={{ top: "50%" }}
      />
      <Node.Label label="API Request" />
      <Node.Body className="flex flex-col gap-3 pt-1">
        <Field>
          <FieldLabel
            htmlFor={`${id}-method`}
            className="text-xs text-muted-foreground"
          >
            Method
          </FieldLabel>
          <Select value={method} onValueChange={setMethod}>
            <SelectTrigger id={`${id}-method`} className="h-8 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GET">GET</SelectItem>
              <SelectItem value="POST">POST</SelectItem>
              <SelectItem value="PUT">PUT</SelectItem>
              <SelectItem value="PATCH">PATCH</SelectItem>
              <SelectItem value="DELETE">DELETE</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel
            htmlFor={`${id}-url`}
            className="text-xs text-muted-foreground"
          >
            URL
          </FieldLabel>
          <Input
            id={`${id}-url`}
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="h-8 font-mono text-xs"
          />
        </Field>
      </Node.Body>
      <Node.Handle
        type="source"
        position={Position.Right}
        id="response"
        style={{ top: "35%" }}
      />
      <Node.Handle
        type="source"
        position={Position.Right}
        id="error"
        style={{ top: "70%" }}
      />
    </Node>
  );
};
