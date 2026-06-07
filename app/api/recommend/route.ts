import { NextRequest, NextResponse } from "next/server";
import { getRecommendations } from "@/lib/agent";

export async function POST(req: NextRequest) {
  try {
    const { preferences, budget } = await req.json();

    if (typeof preferences !== "string" || preferences.trim().length === 0) {
      return NextResponse.json(
        { error: "preferences must be a non-empty string" },
        { status: 400 }
      );
    }

    if (preferences.length > 140) {
      return NextResponse.json(
        { error: "preferences must be 140 characters or fewer" },
        { status: 400 }
      );
    }

    if (typeof budget !== "number" || !isFinite(budget) || budget <= 0) {
      return NextResponse.json(
        { error: "budget must be a positive number" },
        { status: 400 }
      );
    }

    const recommendations = await getRecommendations(preferences ?? "", budget);
    return NextResponse.json({ recommendations });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to get recommendations" }, { status: 500 });
  }
}