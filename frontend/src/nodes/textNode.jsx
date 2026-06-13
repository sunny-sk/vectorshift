import { useState, useMemo } from "react";
import { Node } from "./Node";
import { Textarea } from "@/components/ui/textarea";

const BASE_WIDTH = 256;
const MAX_WIDTH = 384;
const GROW_START = 67;
const GROW_END = 135;

// Matches `{{ variableName }}` where variableName is a valid JS identifier.
// `g` flag so we can count all matches in the text.
const VARIABLE_PATTERN = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const variableMatches = useMemo(
    () => currText.match(VARIABLE_PATTERN) ?? [],
    [currText]
  );

  const width = useMemo(() => {
    const progress = (currText.length - GROW_START) / (GROW_END - GROW_START);
    const clamped = Math.min(1, Math.max(0, progress));
    return BASE_WIDTH + clamped * (MAX_WIDTH - BASE_WIDTH);
  }, [currText]);

  const comps = useMemo(() => {
    // Strip braces/whitespace, then de-dupe via Set so `{{name}} {{name}}`
    // only produces one handle. Set preserves insertion order, so handle
    // positions stay stable as the user types.
    const vars = [
      ...new Set(
        variableMatches.map((v) => v.replace("{{", "").replace("}}", "").trim())
      ),
    ];
    const comps = vars.map((variableName, index) => {
      return (
        <Node.Handle
          style={{ top: `${((index + 1) * 100) / (vars.length + 1)}%` }}
          key={index}
          type="target"
          position="left"
          id={`variable-${variableName}`}
        />
      );
    });
    return comps;
  }, [variableMatches]);

  return (
    <Node id={id} style={{ width }}>
      {comps}
      <Node.Label
        label={`Text`}
      />
      <Node.Body>
        <Textarea
          placeholder="Enter text"
          value={currText}
          onChange={handleTextChange}
        />
      </Node.Body>
      <Node.Handle type="source" position="right" id="output" />
    </Node>
  );
};
