import { NextResponse } from "next/server";

import { launchGraph } from "@/lib/agents/graph";
import { LaunchResult } from "@/types";

function parseLaunchResult(value: string): LaunchResult {
  const json = value.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
  return JSON.parse(json) as LaunchResult;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const idea = body.idea?.trim();

    if (!idea) {
      return NextResponse.json(
        {
          error: "Product idea is required.",
        },
        {
          status: 400,
        }
      );
    }

    const result = await launchGraph.invoke({
      idea,
      marketResearch: "",
      productStrategy: "",
      marketingStrategy: "",
      finalStrategy: "",
    });

    return NextResponse.json({
      success: true,
      result: parseLaunchResult(result.finalStrategy),
    });
  } catch (error) {
    console.error("Launch generation error:", error);

    if (error instanceof Error && error.message.includes("429")) {
      return NextResponse.json(
        {
          error: "Groq limit reached. Please wait 60 seconds and try once.",
        },
        { status: 429 },
      );
    }

    return NextResponse.json(
      {
        error: "Failed to generate launch strategy.",
      },
      {
        status: 500,
      }
    );
  }
}