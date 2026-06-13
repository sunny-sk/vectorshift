import { Button } from "@/components/ui/button";
import { preparePipelinePayload } from "@/lib/utils";
import { postPipelineParse } from "@/services/dataService";
import { useStore } from "@/store/store";
import { toast } from "sonner";

export const SubmitButton = () => {
  const clear = useStore((state) => state.clear);
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const hasContent = useStore(
    (state) => state.nodes.length > 0 || state.edges.length > 0
  );

  const onSubmitHandler = async () => {
    const payload = preparePipelinePayload(nodes, edges);
    const res = await postPipelineParse(payload);
    if (res?.status === "parsed") {
      const graphType = res.is_dag ? "acyclic" : "cyclic";
      const message = `Pipeline parsed successfully with ${res.num_nodes} nodes and ${res.num_edges} edges — graph is ${graphType}`;
      if (res.is_dag) {
        toast.success(message);
      } else {
        toast.warning(message);
      }
    } else {
      toast.error("Failed to parse pipeline");
    }
  };

  return (
    <div className="absolute top-6 right-3 z-10 flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        onClick={clear}
        disabled={!hasContent}
      >
        Clear
      </Button>
      <Button
        disabled={!hasContent}
        type="button"
        className="px-6"
        onClick={onSubmitHandler}
      >
        Submit
      </Button>
    </div>
  );
};
