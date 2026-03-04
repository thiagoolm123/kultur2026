"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

type Props = {
  destination: string;
  setDestination: (v: string) => void;
  budget: string;
  setBudget: (v: string) => void;
  pace: string;
  setPace: (v: string) => void;
};

const budgets = ["low", "mid", "high"];
const paces = ["chill", "balanced", "packed"];

export function DestinationTab({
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
        <Label htmlFor="destination">Where to?</Label>
        <Input
          id="destination"
          placeholder="Tokyo, Bali, Berlin..."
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
