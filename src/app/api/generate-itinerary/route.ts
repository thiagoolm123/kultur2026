import { NextResponse } from "next/server";
import { getOpenAI } from "@/lib/openai";
import {
  generateItineraryInputSchema,
  itinerarySchema,
} from "@/lib/schemas";
import { fallbackItinerary } from "@/lib/fallbacks";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again in a minute." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = generateItineraryInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { destination, vibe, vibeProfile, pace, budget } = parsed.data;

    const vibeContext = vibeProfile
      ? `The traveler's vibe: ${vibeProfile.vibe_label} (tags: ${vibeProfile.vibe_tags.join(", ")}). Pace: ${vibeProfile.pace}. Budget: ${vibeProfile.budget}.`
      : `Vibe: ${vibe || "explorer"}. Pace: ${pace || "balanced"}. Budget: ${budget || "mid"}.`;

    const completion = await getOpenAI().chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.9,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are a local travel expert. Generate a hyper-specific, Gen Z-friendly 3-day itinerary for ${destination}. Be specific — real place names, real restaurants, real spots. Not generic suggestions.

${vibeContext}

Return ONLY valid JSON in this exact format:
{
  "destination": "${destination}",
  "vibe": "short vibe label",
  "days": [
    {
      "day": 1,
      "slots": {
        "morning": [
          { "title": "specific place name (max 50 chars)", "type": "food|activity|nightlife|culture|nature|shopping|relax", "why": "one fun sentence in Gen Z tone" },
          { "title": "specific place name (max 50 chars)", "type": "food|activity|nightlife|culture|nature|shopping|relax", "why": "one fun sentence in Gen Z tone" }
        ],
        "afternoon": [
          { "title": "specific place name", "type": "type", "why": "reason" },
          { "title": "specific place name", "type": "type", "why": "reason" }
        ],
        "night": [
          { "title": "specific place name", "type": "type", "why": "reason" },
          { "title": "specific place name", "type": "type", "why": "reason" }
        ]
      }
    },
    { "day": 2, "slots": { ... } },
    { "day": 3, "slots": { ... } }
  ]
}

Each slot MUST have exactly 2 items. There MUST be exactly 3 days. Use real, specific place names.`,
        },
        {
          role: "user",
          content: `Plan a 3-day trip to ${destination}.`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) {
      return NextResponse.json(fallbackItinerary(destination));
    }

    const json = JSON.parse(raw);
    const result = itinerarySchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(fallbackItinerary(destination));
    }

    return NextResponse.json(result.data);
  } catch {
    return NextResponse.json(fallbackItinerary("your destination"));
  }
}
