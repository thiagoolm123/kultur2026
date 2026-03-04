"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DestinationTab } from "@/components/home/destination-tab";
import { VibePickerTab } from "@/components/home/vibe-picker-tab";
import { WriteVibeTab } from "@/components/home/write-vibe-tab";
import { cn } from "@/lib/utils";
import { Sparkles, MapPin, Pen } from "lucide-react";

const tabs = [
  { id: "destination", label: "Destination", icon: MapPin },
  { id: "vibe", label: "Vibe Picker", icon: Sparkles },
  { id: "write", label: "Write My Vibe", icon: Pen },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function HomePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("destination");

  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [pace, setPace] = useState("");
  const [vibe, setVibe] = useState("");
  const [vibeText, setVibeText] = useState("");
  const [loading, setLoading] = useState(false);

  function canSubmit(): boolean {
    switch (activeTab) {
      case "destination":
        return destination.trim().length > 0;
      case "vibe":
        return vibe.length > 0;
      case "write":
        return vibeText.trim().length > 0;
    }
  }

  function handleSubmit() {
    if (!canSubmit()) return;
    setLoading(true);

    const params: Record<string, string> = {};

    switch (activeTab) {
      case "destination":
        params.mode = "destination";
        params.destination = destination.trim();
        if (budget) params.budget = budget;
        if (pace) params.pace = pace;
        break;
      case "vibe":
        params.mode = "vibe";
        params.vibe = vibe;
        if (destination.trim()) params.destination = destination.trim();
        if (budget) params.budget = budget;
        if (pace) params.pace = pace;
        break;
      case "write":
        params.mode = "write";
        params.vibeText = vibeText.trim();
        if (destination.trim()) params.destination = destination.trim();
        if (budget) params.budget = budget;
        if (pace) params.pace = pace;
        break;
    }

    sessionStorage.setItem("kultur-trip", JSON.stringify(params));
    router.push("/results");
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center space-y-3">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Where to next?
          </h1>
          <p className="text-zinc-400 text-lg">
            Your AI travel copilot. No cap.
          </p>
        </div>

        <div className="flex gap-1 p-1 bg-zinc-900 rounded-xl border border-zinc-800">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer",
                  activeTab === tab.id
                    ? "bg-violet-600 text-white shadow-md shadow-violet-600/25"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6">
          {activeTab === "destination" && (
            <DestinationTab
              destination={destination}
              setDestination={setDestination}
              budget={budget}
              setBudget={setBudget}
              pace={pace}
              setPace={setPace}
            />
          )}
          {activeTab === "vibe" && (
            <VibePickerTab
              vibe={vibe}
              setVibe={setVibe}
              destination={destination}
              setDestination={setDestination}
              budget={budget}
              setBudget={setBudget}
              pace={pace}
              setPace={setPace}
            />
          )}
          {activeTab === "write" && (
            <WriteVibeTab
              vibeText={vibeText}
              setVibeText={setVibeText}
              destination={destination}
              setDestination={setDestination}
              budget={budget}
              setBudget={setBudget}
              pace={pace}
              setPace={setPace}
            />
          )}
        </div>

        <Button
          variant="accent"
          size="lg"
          className="w-full text-base"
          disabled={!canSubmit() || loading}
          onClick={handleSubmit}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Planning...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Generate my trip
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
