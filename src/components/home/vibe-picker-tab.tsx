"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

type Props = {
  vibe: string;
  setVibe: (v: string) => void;
  destination: string;
  setDestination: (v: string) => void;
  budget: string;
  setBudget: (v: string) => void;
  pace: string;
  setPace: (v: string) => void;
};

const vibes = [
  { value: "party", label: "🎉 Party" },
  { value: "healing", label: "🧘 Healing" },
  { value: "adventure", label: "🏔️ Adventure" },
  { value: "foodie", label: "🍜 Foodie" },
  { value: "culture", label: "🎨 Culture" },
];

const budgets = ["low", "mid", "high"];
const paces = ["chill", "balanced", "packed"];

export function VibePickerTab({
  vibe,
  setVibe,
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
        <Label>Pick your vibe</Label>
        <div className="flex flex-wrap gap-2">
          {vibes.map((v) => (
            <Badge
              key={v.value}
              variant={vibe === v.value ? "active" : "default"}
              onClick={() => setVibe(vibe === v.value ? "" : v.value)}
              className="text-sm py-2 px-4"
            >
              {v.label}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="vibe-dest">Destination (optional)</Label>
        <Input
          id="vibe-dest"
          placeholder="Leave blank for surprise picks"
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
