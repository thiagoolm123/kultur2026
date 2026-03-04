import { NextResponse } from "next/server";
import { getOpenAI } from "@/lib/openai";
import { vibeProfileInputSchema, vibeProfileSchema } from "@/lib/schemas";
import { fallbackVibeProfile } from "@/lib/fallbacks";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = vibeProfileInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { vibeText } = parsed.data;

    const completion = await getOpenAI().chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.8,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are a travel vibe analyst. Extract a structured travel profile from the user's description.
Return ONLY valid JSON in this exact format:
{
  "vibe_label": "a catchy 2-3 word label for their travel style",
  "vibe_tags": ["tag1", "tag2", "tag3"],
  "pace": "chill" | "balanced" | "packed",
  "budget": "low" | "mid" | "high",
  "destination_suggestions": [
    { "city": "CityName", "country": "CountryName", "why": "One fun sentence why this fits their vibe" },
    { "city": "CityName", "country": "CountryName", "why": "One fun sentence why this fits their vibe" },
    { "city": "CityName", "country": "CountryName", "why": "One fun sentence why this fits their vibe" }
  ]
}
Always return exactly 3 destination suggestions. Be creative and specific.`,
        },
        {
          role: "user",
          content: vibeText,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) {
      return NextResponse.json(fallbackVibeProfile);
    }

    const json = JSON.parse(raw);
    const result = vibeProfileSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(fallbackVibeProfile);
    }

    return NextResponse.json(result.data);
  } catch {
    return NextResponse.json(fallbackVibeProfile);
  }
}
