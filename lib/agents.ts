import { Agent, LaunchResult } from "@/types";

export const agents: Agent[] = [
  {
    id: "researcher",
    name: "Nova",
    role: "Market Researcher",
    description:
      "Finds market opportunities, competitors and trends.",
    status: "idle",
    color: "violet",
  },
  {
    id: "strategist",
    name: "Atlas",
    role: "Product Strategist",
    description:
      "Turns research into product positioning.",
    status: "idle",
    color: "cyan",
  },
  {
    id: "audience",
    name: "Mira",
    role: "Audience Analyst",
    description:
      "Identifies the highest-value customer segments.",
    status: "idle",
    color: "pink",
  },
  {
    id: "copywriter",
    name: "Echo",
    role: "Launch Copywriter",
    description:
      "Creates messaging and launch copy.",
    status: "idle",
    color: "orange",
  },
  {
    id: "critic",
    name: "Sage",
    role: "Critical Reviewer",
    description:
      "Challenges weak assumptions and improves the strategy.",
    status: "idle",
    color: "emerald",
  },
];

export const demoResult: LaunchResult = {
  positioning:
    "An AI fitness coach designed specifically for developers who struggle to maintain consistent training around demanding work schedules.",

  audience: [
    "Software developers",
    "Remote engineering teams",
    "Startup founders",
    "Tech professionals with limited time",
  ],

  usp: [
    "Developer-focused fitness plans",
    "Adapts workouts around work schedules",
    "AI accountability system",
    "Short high-efficiency sessions",
  ],

  headline:
    "Ship better code. Build a stronger body.",

  strategy: [
    "Launch through developer communities",
    "Create short technical + fitness content",
    "Partner with developer influencers",
    "Offer a 14-day AI coaching challenge",
  ],

  risks: [
    "Crowded fitness app market",
    "Need strong differentiation",
    "Retention depends on personalized coaching quality",
  ],
};