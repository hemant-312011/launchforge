import {
  END,
  START,
  StateGraph,
} from "@langchain/langgraph";

import { LaunchState } from "./state";

import {
  finalStrategistAgent,
} from "./agents";

const workflow = new StateGraph(LaunchState)
  .addNode("strategist", finalStrategistAgent)

  .addEdge(START, "strategist")
  .addEdge("strategist", END);

export const launchGraph = workflow.compile();