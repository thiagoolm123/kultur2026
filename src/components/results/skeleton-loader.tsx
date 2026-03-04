"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function ItinerarySkeleton() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-3">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-5 w-40" />
      </div>

      {[1, 2, 3].map((day) => (
        <div key={day} className="space-y-4">
          <Skeleton className="h-8 w-32" />
          {["morning", "afternoon", "night"].map((slot) => (
            <div key={slot} className="space-y-3">
              <Skeleton className="h-5 w-24" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function VibeProfileSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="text-center space-y-3">
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-5 w-72 mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-48 w-full" />
        ))}
      </div>
    </div>
  );
}
