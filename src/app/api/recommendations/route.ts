import { NextResponse } from "next/server";
import { generateRecommendations } from "@/lib/engine/recommend";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const environmentId = searchParams.get("environmentId");

  if (!environmentId) {
    return NextResponse.json(
      { error: "environmentId query parameter is required" },
      { status: 400 }
    );
  }

  try {
    const result = await generateRecommendations(environmentId);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    if (message.includes("No Environment found")) {
      return NextResponse.json({ error: "Environment not found" }, { status: 404 });
    }
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
