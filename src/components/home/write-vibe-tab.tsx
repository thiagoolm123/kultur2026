"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  vibeText: string;
  setVibeText: (v: string) => void;
  destination: string;
  setDestination: (v: string) => void;
  budget: string;
  setBudget: (v: string) => void;
  pace: string;
  setPace: (v: string) => void;
};

const budgets = ["low", "mid", "high"];
const paces = ["chill", "balanced", "packed"];

export function WriteVibeTab({
  vibeText,
  setVibeText,
  destination,
  setDestination,
  budget,
  setBudget,
  pace,
  setPace,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="vibe-text">Describe your dream trip</Label>
        <Textarea
          id="vibe-text"
          placeholder="I want to eat street food at midnight, explore hidden temples, and dance on a rooftop bar..."
          value={vibeText}
          onChange={(e) => setVibeText(e.target.value)}
          className="min-h-[140px]"
        />
        <p className="text-xs text-zinc-500">
          Be as specific or as vague as you want — we&apos;ll figure out the rest.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="write-dest">Destination (optional)</Label>
        <Input
          id="write-dest"
          placeholder="Leave blank and we'll suggest places"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Budget</Label>
        <div className="flex gap-2">
          {budgets.map((b) => (
            <Badge
              key={b}
              variant={budget === b ? "active" : "default"}
              onClick={() => setBudget(budget === b ? "" : b)}
            >
              {b === "low" ? "💸 Budget" : b === "mid" ? "💰 Mid-range" : "💎 Luxury"}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Pace</Label>
        <div className="flex gap-2">
          {paces.map((p) => (
            <Badge
              key={p}
              variant={pace === p ? "active" : "default"}
              onClick={() => setPace(pace === p ? "" : p)}
            >
              {p === "chill" ? "🐌 Chill" : p === "balanced" ? "⚡ Balanced" : "🔥 Packed"}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
