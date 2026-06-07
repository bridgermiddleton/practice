import Anthropic from "@anthropic-ai/sdk";
import { Recommendation } from "./types";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY automatically

export async function getRecommendations(preferences: string): Promise<Recommendation[]> {
  const prompt = `You are a recommendation engine. Based on the user's preferences, suggest 3 items.
User preferences: "${preferences}"
Return ONLY a JSON array (no markdown) of objects shaped { "id": string, "title": string, "description": string }. One sentence per description.`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-6", // swap to "claude-haiku-4-5-20251001" for faster/cheaper reps
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const first = message.content[0];
  const text = first.type === "text" ? first.text : "";
  const cleaned = text.replace(/```json\n?|```/g, "").trim(); // tolerate stray fences
  return JSON.parse(cleaned) as Recommendation[];
}