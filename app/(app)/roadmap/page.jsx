"use client";

import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRoadmapItems } from "@/hooks/useRoadmapItems";
import { RoadmapChecklist } from "@/components/roadmap/RoadmapChecklist";
import { RoadmapProgressBar } from "@/components/roadmap/RoadmapProgressBar";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Map, AlertCircle, RefreshCw } from "lucide-react";

export default function RoadmapPage() {
  const { user } = useAuth();
  const {
    roadmap,
    topicStats,
    groupedItems,
    items,
    displayItems,
    loading,
    error,
    filter,
    toggling,
    load,
    toggleItem,
    setFilter,
  } = useRoadmapItems(user?.uid);

  useEffect(() => {
    if (user) load();
  }, [user]);

  // ── Skeleton ───────────────────────────────────────────────────────────────
  if (loading && !roadmap) {
    return (
      <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-9 w-56 rounded-xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  // ── Error ──────────────────────────────────────────────────────────────────
  if (error && !roadmap) {
    return (
      <div className="p-6 md:p-8 max-w-5xl mx-auto flex items-center justify-center min-h-[50vh]">
        <div className="glass-card p-12 text-center">
          <AlertCircle className="size-10 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Failed to load roadmap</h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={load} variant="outline" className="rounded-xl">
            <RefreshCw className="size-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl overflow-x-hidden mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-1">
          <Map className="size-6 text-primary" />
          {roadmap?.title ?? "Roadmap Tracker"}
        </h1>
        <p className="text-muted-foreground text-sm">
          Track your progress through the DSA roadmap. Every completed problem syncs to your global progress.
        </p>
      </div>

      {/* Progress */}
      {roadmap && (
        <RoadmapProgressBar
          roadmap={roadmap}
          topics={topicStats}
          expanded={topicStats.length > 0}
        />
      )}

      {/* Checklist */}
      <RoadmapChecklist
        groupedItems={groupedItems}
        items={items}
        displayItems={displayItems}
        filter={filter}
        setFilter={setFilter}
        toggling={toggling}
        toggleItem={toggleItem}
        loading={loading}
        roadmap={roadmap}
      />
    </div>
  );
}
