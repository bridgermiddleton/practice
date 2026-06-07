import Anthropic from "@anthropic-ai/sdk";
import { Recommendation } from "./types";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY automatically

export async function getRecommendations(preferences: string, budget: number): Promise<Recommendation[]> {
  const budgetInstruction = `The user has a budget of $${budget}. Every item MUST have a price at or below $${budget}. Do not suggest items that exceed this budget.`;

  const prompt = `You are a recommendation engine. Based on the user's preferences, suggest 3 items.
User preferences: "${preferences}"
${budgetInstruction}
Return ONLY a JSON array (no markdown) of objects shaped { "id": string, "title": string, "description": string, "price": number }. One sentence per description. Price should be a number with no currency symbols.`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-6", // swap to "claude-haiku-4-5-20251001" for faster/cheaper reps
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const first = message.content[0];
  const text = first.type === "text" ? first.text : "";
  const cleaned = text.replace(/```json\n?|```/g, "").trim(); // tolerate stray fences
  const parsed = JSON.parse(cleaned) as Recommendation[];

  return parsed.filter((r) => {
    if (typeof r.price !== "number" || !isFinite(r.price) || r.price < 0) return false;
    if (r.price > budget) return false;
    return true;
  });
}