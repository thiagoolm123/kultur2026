"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ItineraryView } from "@/components/results/itinerary-view";
import { DestinationSuggestions } from "@/components/results/destination-suggestions";
import { ItinerarySkeleton, VibeProfileSkeleton } from "@/components/results/skeleton-loader";
import { ArrowLeft } from "lucide-react";
import type { Itinerary, VibeProfile } from "@/lib/schemas";

type TripParams = {
  mode: "destination" | "vibe" | "write";
  destination?: string;
  vibe?: string;
  vibeText?: string;
  budget?: string;
  pace?: string;
};

export default function ResultsPage() {
  const router = useRouter();
  const [params, setParams] = useState<TripParams | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [vibeProfile, setVibeProfile] = useState<VibeProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [itineraryLoading, setItineraryLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("kultur-trip");
    if (!stored) {
      router.push("/");
      return;
    }

    const parsed = JSON.parse(stored) as TripParams;
    setParams(parsed);

    if (parsed.destination) {
      generateItinerary(parsed);
    } else if (parsed.mode === "write" && parsed.vibeText) {
      fetchVibeProfile(parsed.vibeText);
    } else if (parsed.mode === "vibe" && parsed.vibe) {
      fetchVibeProfile(`I want a ${parsed.vibe} trip`);
    } else {
      router.push("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchVibeProfile(vibeText: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/vibe-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vibeText }),
      });
      if (!res.ok) throw new Error("Failed to analyze vibe");
      const data: VibeProfile = await res.json();
      setVibeProfile(data);
    } catch {
      setError("Something went wrong analyzing your vibe. Try again!");
    } finally {
      setLoading(false);
    }
  }

  async function generateItinerary(tripParams: TripParams) {
    setLoading(true);
    setItineraryLoading(true);
    setError(null);
    try {
      const body: Record<string, unknown> = {
        destination: tripParams.destination,
      };
      if (tripParams.vibe) body.vibe = tripParams.vibe;
      if (tripParams.budget) body.budget = tripParams.budget;
      if (tripParams.pace) body.pace = tripParams.pace;
      if (vibeProfile) body.vibeProfile = vibeProfile;

      const res = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed to generate itinerary");
      const data: Itinerary = await res.json();
      setItinerary(data);
    } catch {
      setError("Failed to generate your itinerary. Give it another shot!");
    } finally {
      setLoading(false);
      setItineraryLoading(false);
    }
  }

  function handleDestinationSelect(city: string, country: string) {
    const destination = `${city}, ${country}`;
    setItineraryLoading(true);
    generateItinerary({
      ...params!,
      destination,
    });
  }

  if (!params) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => router.push("/")}
        className="text-zinc-400 hover:text-white"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Start over
      </Button>

      {error && (
        <div className="text-center py-12 space-y-4">
          <div className="text-5xl">😵</div>
          <p className="text-red-400 font-medium">{error}</p>
          <Button variant="accent" onClick={() => router.push("/")}>
            Try again
          </Button>
        </div>
      )}

      {!error && loading && !vibeProfile && !itinerary && (
        <>
          {params.destination ? (
            <ItinerarySkeleton />
          ) : (
            <VibeProfileSkeleton />
          )}
        </>
      )}

      {!error && vibeProfile && !itinerary && !itineraryLoading && (
        <DestinationSuggestions
          vibeProfile={vibeProfile}
          onSelect={handleDestinationSelect}
          loading={itineraryLoading}
        />
      )}

      {!error && itineraryLoading && vibeProfile && (
        <ItinerarySkeleton />
      )}

      {!error && itinerary && (
        <ItineraryView itinerary={itinerary} />
      )}
    </div>
  );
}
