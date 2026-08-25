import { Annotation } from "@langchain/langgraph";

export const LaunchState = Annotation.Root({
  idea: Annotation<string>(),
  marketResearch: Annotation<string>(),
  productStrategy: Annotation<string>(),
  marketingStrategy: Annotation<string>(),
  finalStrategy: Annotation<string>(),
});