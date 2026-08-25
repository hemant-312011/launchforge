import { ChatGroq } from "@langchain/groq";
import { LaunchState } from "./state";

const llm = new ChatGroq({
  model: "openai/gpt-oss-20b",
  temperature: 0.3,
  maxTokens: 800,
});

export async function marketResearchAgent(
  state: typeof LaunchState.State
) {
  const response = await llm.invoke([
    {
      role: "system",
      content:
        "You are a senior market research specialist. Analyze product ideas practically.",
    },
    {
      role: "user",
      content: `
Product idea:
${state.idea}

Analyze:
- target users
- user problems
- competitors
- market opportunity
- risks

Give practical and concise findings.
`,
    },
  ]);

  return {
    marketResearch: response.content.toString(),
  };
}

export async function productAgent(
  state: typeof LaunchState.State
) {
  const response = await llm.invoke([
    {
      role: "system",
      content:
        "You are a senior product strategist specializing in MVP product design.",
    },
    {
      role: "user",
      content: `
Product idea:
${state.idea}

Market research:
${state.marketResearch}

Define:
- MVP
- core features
- user experience
- product positioning

Keep it practical.
`,
    },
  ]);

  return {
    productStrategy: response.content.toString(),
  };
}

export async function marketingAgent(
  state: typeof LaunchState.State
) {
  const response = await llm.invoke([
    {
      role: "system",
      content:
        "You are a senior startup marketing strategist.",
    },
    {
      role: "user",
      content: `
Product idea:
${state.idea}

Market research:
${state.marketResearch}

Product strategy:
${state.productStrategy}

Create:
- positioning
- messaging
- launch channels
- launch campaign

Keep it realistic.
`,
    },
  ]);

  return {
    marketingStrategy: response.content.toString(),
  };
}

export async function finalStrategistAgent(
  state: typeof LaunchState.State
) {
  const response = await llm.invoke([
    {
      role: "system",
      content:
        "You are a senior startup strategist. Combine the work of multiple specialists into one polished launch strategy.",
    },
    {
      role: "user",
      content: `
Product idea:
${state.idea}

    Return ONLY valid JSON with exactly these fields:
    {
      "positioning": "one concise positioning statement",
      "audience": ["3-5 target audience segments"],
      "usp": ["3-5 unique product benefits"],
      "headline": "one memorable launch headline",
      "strategy": ["4 practical launch steps"],
      "risks": ["3 key risks"]
    }

    Base every field on this product idea. Keep every string concise.
`,
    },
  ]);

  return {
    finalStrategy: response.content.toString(),
  };
}