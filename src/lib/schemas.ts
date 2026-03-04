import { z } from "zod";

export const paceSchema = z.enum(["chill", "balanced", "packed"]);
export const budgetSchema = z.enum(["low", "mid", "high"]);
export const slotSchema = z.enum(["morning", "afternoon", "night"]);
export const vibeTagSchema = z.enum(["party", "healing", "adventure", "foodie", "culture"]);
export const itemTypeSchema = z.enum([
  "food",
  "activity",
  "nightlife",
  "culture",
  "nature",
  "shopping",
  "relax",
]);

export const vibeProfileSchema = z.object({
  vibe_label: z.string(),
  vibe_tags: z.array(z.string()),
  pace: paceSchema,
  budget: budgetSchema,
  destination_suggestions: z
    .array(
      z.object({
        city: z.string(),
        country: z.string(),
        why: z.string(),
      })
    )
    .length(3),
});

export type VibeProfile = z.infer<typeof vibeProfileSchema>;

export const itineraryItemSchema = z.object({
  title: z.string().max(80),
  type: itemTypeSchema,
  why: z.string(),
});

export const daySlotsSchema = z.object({
  morning: z.array(itineraryItemSchema).length(2),
  afternoon: z.array(itineraryItemSchema).length(2),
  night: z.array(itineraryItemSchema).length(2),
});

export const itineraryDaySchema = z.object({
  day: z.number(),
  slots: daySlotsSchema,
});

export const itinerarySchema = z.object({
  destination: z.string(),
  vibe: z.string(),
  days: z.array(itineraryDaySchema).length(3),
});

export type Itinerary = z.infer<typeof itinerarySchema>;
export type ItineraryItem = z.infer<typeof itineraryItemSchema>;

export const generateItineraryInputSchema = z.object({
  destination: z.string().min(1),
  vibe: z.string().optional(),
  vibeProfile: vibeProfileSchema.optional(),
  pace: paceSchema.optional(),
  budget: budgetSchema.optional(),
});

export const vibeProfileInputSchema = z.object({
  vibeText: z.string().min(1).max(1000),
});

export const saveItemInputSchema = z.object({
  destination: z.string().min(1),
  day: z.number().int().min(1).max(3),
  slot: slotSchema,
  title: z.string().min(1),
  type: itemTypeSchema,
  why: z.string().min(1),
});

export type SavedItem = {
  id: string;
  user_id: string;
  destination: string;
  day: number;
  slot: string;
  title: string;
  type: string;
  why: string;
  created_at: string;
};
