export type AgentStatus =
  | "idle"
  | "working"
  | "complete";

export type Agent = {
  id: string;
  name: string;
  role: string;
  description: string;
  status: AgentStatus;
  color: string;
};

export type LaunchResult = {
  positioning: string;
  audience: string[];
  usp: string[];
  headline: string;
  strategy: string[];
  risks: string[];
};