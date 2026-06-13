import { Position } from "reactflow";
import { Node } from "./Node";

export const LLMNode = ({ id, data }) => {
  return (
    <Node id={id}>
      <Node.Handle
        type="target"
        position={Position.Left}
        id="system"
        style={{ top: `${100 / 3}%` }}
      />
      <Node.Handle
        type="target"
        position={Position.Left}
        id="prompt"
        style={{ top: `${200 / 3}%` }}
      />
      <Node.Label label="LLM" />
      <Node.Body allowToDrag={true}>
      <span>This is a LLM.</span>
      </Node.Body>
      <Node.Handle type="source" position={Position.Right} id="response" />
    </Node>
  );
};
