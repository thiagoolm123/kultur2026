"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bookmark,
  Sun,
  Sunset,
  Moon,
  UtensilsCrossed,
  Tent,
  Music,
  Palette,
  TreePine,
  ShoppingBag,
  Bath,
} from "lucide-react";
import type { Itinerary, ItineraryItem } from "@/lib/schemas";
import { useAuth } from "@/components/auth-provider";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Props = {
  itinerary: Itinerary;
};

const slotIcons = {
  morning: Sun,
  afternoon: Sunset,
  night: Moon,
};

const slotLabels = {
  morning: "Morning",
  afternoon: "Afternoon",
  night: "Night",
};

const typeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  food: UtensilsCrossed,
  activity: Tent,
  nightlife: Music,
  culture: Palette,
  nature: TreePine,
  shopping: ShoppingBag,
  relax: Bath,
};

const typeColors: Record<string, string> = {
  food: "text-orange-400",
  activity: "text-emerald-400",
  nightlife: "text-pink-400",
  culture: "text-blue-400",
  nature: "text-green-400",
  shopping: "text-yellow-400",
  relax: "text-cyan-400",
};

export function ItineraryView({ itinerary }: Props) {
  const { user } = useAuth();
  const router = useRouter();

  async function handleSave(
    item: ItineraryItem,
    day: number,
    slot: "morning" | "afternoon" | "night"
  ) {
    if (!user) {
      toast.error("Sign in to save items", {
        action: {
          label: "Sign in",
          onClick: () => router.push("/auth"),
        },
      });
      return;
    }

    try {
      const res = await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: itinerary.destination,
          day,
          slot,
          title: item.title,
          type: item.type,
          why: item.why,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save");
      }

      toast.success(`Saved "${item.title}"!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save item");
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <p className="text-sm text-violet-400 font-semibold uppercase tracking-wider">
          3-day itinerary
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-white">
          {itinerary.destination}
        </h2>
        <Badge variant="outline" className="mt-2">
          {itinerary.vibe}
        </Badge>
      </div>

      {itinerary.days.map((day) => (
        <div key={day.day} className="space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="bg-violet-600 text-white text-sm font-bold w-8 h-8 rounded-lg flex items-center justify-center">
              {day.day}
            </span>
            Day {day.day}
          </h3>

          {(["morning", "afternoon", "night"] as const).map((slot) => {
            const SlotIcon = slotIcons[slot];
            return (
              <div key={slot} className="space-y-3">
                <div className="flex items-center gap-2 text-zinc-400">
                  <SlotIcon className="w-4 h-4" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    {slotLabels[slot]}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {day.slots[slot].map((item, idx) => {
                    const TypeIcon = typeIcons[item.type] || Tent;
                    const color = typeColors[item.type] || "text-zinc-400";
                    return (
                      <Card
                        key={idx}
                        className="group hover:border-zinc-700 transition-all duration-200"
                      >
                        <CardContent className="p-4 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <TypeIcon className={`w-4 h-4 shrink-0 ${color}`} />
                              <h4 className="font-bold text-white text-sm truncate">
                                {item.title}
                              </h4>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="shrink-0 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => handleSave(item, day.day, slot)}
                              title="Save this spot"
                            >
                              <Bookmark className="w-4 h-4" />
                            </Button>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed">
                            {item.why}
                          </p>
                          <Badge variant="outline" className="text-[10px]">
                            {item.type}
                          </Badge>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
