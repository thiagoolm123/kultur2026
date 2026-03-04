"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import type { VibeProfile } from "@/lib/schemas";

type Props = {
  vibeProfile: VibeProfile;
  onSelect: (city: string, country: string) => void;
  loading: boolean;
};

export function DestinationSuggestions({ vibeProfile, onSelect, loading }: Props) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <p className="text-sm text-violet-400 font-semibold uppercase tracking-wider">
          Your vibe
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-white">
          {vibeProfile.vibe_label}
        </h2>
        <div className="flex justify-center gap-2 flex-wrap">
          {vibeProfile.vibe_tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-zinc-300 mb-4 text-center">
          We think you&apos;d love...
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {vibeProfile.destination_suggestions.map((dest) => (
            <Card
              key={dest.city}
              className="group hover:border-violet-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-violet-400" />
                  {dest.city}
                </CardTitle>
                <CardDescription>{dest.country}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-zinc-400">{dest.why}</p>
                <Button
                  variant="accent"
                  className="w-full"
                  onClick={() => onSelect(dest.city, dest.country)}
                  disabled={loading}
                >
                  {loading ? "Planning..." : "Plan this trip →"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
