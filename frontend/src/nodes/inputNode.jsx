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

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (value) => {
    setInputType(value);
  };

  return (
    <Node id={id}>
      <Node.Label label="Input" />
      <Node.Body className="flex flex-col gap-3 pt-1">
        <Field>
          <FieldLabel
            htmlFor={`${id}-name`}
            className="text-xs text-muted-foreground"
          >
            Name
          </FieldLabel>
          <Input
            id={`${id}-name`}
            type="text"
            value={currName}
            onChange={handleNameChange}
            className="h-8"
          />
        </Field>
        <Field>
          <FieldLabel
            htmlFor={`${id}-type`}
            className="text-xs text-muted-foreground"
          >
            Type
          </FieldLabel>
          <Select value={inputType} onValueChange={handleTypeChange}>
            <SelectTrigger id={`${id}-type`} className="h-8 w-full">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Text">Text</SelectItem>
              <SelectItem value="File">File</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </Node.Body>
      <Node.Handle type="source" position={Position.Right} id={`${id}-value`} />
    </Node>
  );
};
