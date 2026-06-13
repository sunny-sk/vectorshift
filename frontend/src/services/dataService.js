import { config } from "./config";
import { toast } from "sonner";

export const postPipelineParse = async (pipeline) => {
  try {
    const formData = new FormData();
    formData.append("pipeline", JSON.stringify(pipeline));
    const response = await fetch(`${config.apiUrl}/pipelines/parse`, {
      method: "POST",
      body: formData,
    });
    if (response.ok) {
      return response.json();
    } else {
      toast.error("Failed to parse pipeline");
    }
    return response.json();
  } catch (error) {
    console.error(error);
    toast.error("Failed to parse pipeline");
  }
};
