"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Trash2, Copy, Search, MapPin } from "lucide-react";
import { toast } from "sonner";
import type { SavedItem } from "@/lib/schemas";

export function SavedList() {
  const [items, setItems] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      const res = await fetch("/api/saved");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setItems(data);
    } catch {
      toast.error("Failed to load saved items");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/saved/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setItems((prev) => prev.filter((item) => item.id !== id));
      toast.success("Removed from saved");
    } catch {
      toast.error("Failed to delete item");
    }
  }

  function copyItinerary(destination: string, destItems: SavedItem[]) {
    const sorted = [...destItems].sort((a, b) => {
      if (a.day !== b.day) return a.day - b.day;
      const slotOrder = { morning: 0, afternoon: 1, night: 2 };
      return (
        (slotOrder[a.slot as keyof typeof slotOrder] ?? 0) -
        (slotOrder[b.slot as keyof typeof slotOrder] ?? 0)
      );
    });

    let text = `✈️ ${destination}\n\n`;
    let currentDay = 0;

    for (const item of sorted) {
      if (item.day !== currentDay) {
        currentDay = item.day;
        text += `📅 Day ${item.day}\n`;
      }
      text += `  ${item.slot.charAt(0).toUpperCase() + item.slot.slice(1)}: ${item.title} — ${item.why}\n`;
    }

    navigator.clipboard.writeText(text);
    toast.success("Itinerary copied to clipboard!");
  }

  const filtered = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = filtered.reduce<Record<string, SavedItem[]>>((acc, item) => {
    if (!acc[item.destination]) acc[item.destination] = [];
    acc[item.destination].push(item);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-11 w-full" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20 space-y-4">
        <div className="text-6xl">🗺️</div>
        <h2 className="text-2xl font-bold text-white">No saved spots yet</h2>
        <p className="text-zinc-400">
          Generate an itinerary and save the spots you love!
        </p>
        <Button variant="accent" onClick={() => (window.location.href = "/")}>
          Start exploring
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <Input
          placeholder="Search saved spots..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {Object.keys(grouped).length === 0 && search && (
        <div className="text-center py-12">
          <p className="text-zinc-400">No results for &ldquo;{search}&rdquo;</p>
        </div>
      )}

      {Object.entries(grouped).map(([destination, destItems]) => (
        <div key={destination} className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-violet-400" />
              {destination}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyItinerary(destination, destItems)}
              className="text-zinc-400 hover:text-white"
            >
              <Copy className="w-4 h-4 mr-1" />
              Copy itinerary
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {destItems.map((item) => (
              <Card key={item.id} className="group">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-white text-sm">
                      {item.title}
                    </h4>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 h-8 w-8 text-zinc-500 hover:text-red-400"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-zinc-400">{item.why}</p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      Day {item.day}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      {item.slot}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      {item.type}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
