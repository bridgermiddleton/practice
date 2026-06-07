import { NextRequest, NextResponse } from "next/server";
import { getRecommendations } from "@/lib/agent";

export async function POST(req: NextRequest) {
  try {
    const { preferences } = await req.json();
    const recommendations = await getRecommendations(preferences ?? "");
    return NextResponse.json({ recommendations });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to get recommendations" }, { status: 500 });
  }
}