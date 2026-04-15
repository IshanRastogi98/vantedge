"use client";

import { useState, useCallback, useMemo } from "react";
import { getStaticRoadmap } from "@/actions/roadmap/getStaticRoadmap";
import {
  getUserCompletedItems,
  toggleRoadmapItem,
} from "@/services/roadmapProgressService";
import { toast } from "sonner";

/**
 * useRoadmapItems
 *
 * Two-phase load:
 *   Phase 1 (server action) → static roadmap items from lib/data/roadmapData.js
 *   Phase 2 (client-side Firestore) → user's completion state from progress/{userId}/roadmapItems
 *
 * Firestore calls run client-side where Firebase auth is active.
 *
 * @param {string | undefined} userId
 */
export function useRoadmapItems(userId) {
  const [staticItems, setStaticItems] = useState([]); // from server action
  const [staticTopics, setStaticTopics] = useState({}); // from server action
  const [completedMap, setCompletedMap] = useState({}); // from Firestore client-side
  const [roadmapMeta, setRoadmapMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [toggling, setToggling] = useState(new Set());

  // ── Two-phase load ────────────────────────────────────────────────────────
  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);

    try {
      // Phase 1: static items (server action — no Firestore, no auth needed)
      const staticResult = await getStaticRoadmap();
      if (!staticResult.success) throw new Error(staticResult.error);

      const { id, title, totalProblems, topicCount, items, topics } = staticResult.data;
      setStaticItems(items);
      setStaticTopics(topics);
      setRoadmapMeta({ id, title, totalProblems, topicCount });

      // Phase 2: user progress (client-side Firestore — auth is active here)
      const cMap = await getUserCompletedItems(userId);
      setCompletedMap(cMap);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // ── Derived: items merged with completion state ────────────────────────────
  const items = useMemo(
    () =>
      staticItems.map((item) => {
        const prog = completedMap[item.id];
        return {
          ...item,
          isCompleted: !!prog,
          completedAt: prog?.completedAt ?? null,
        };
      }),
    [staticItems, completedMap]
  );

  // ── Derived: roadmap stats ─────────────────────────────────────────────────
  const roadmap = useMemo(() => {
    if (!roadmapMeta) return null;
    const completedProblems = items.filter((i) => i.isCompleted).length;
    return {
      ...roadmapMeta,
      completedProblems,
      completionPercentage:
        roadmapMeta.totalProblems > 0
          ? Math.round((completedProblems / roadmapMeta.totalProblems) * 100)
          : 0,
    };
  }, [items, roadmapMeta]);

  // ── Derived: per-topic stats ───────────────────────────────────────────────
  const topicStats = useMemo(() => {
    return Object.entries(staticTopics).map(([id, def]) => {
      const topicItems = items.filter((i) => i.topicId === id);
      const done = topicItems.filter((i) => i.isCompleted).length;
      return {
        id,
        ...def,
        completed: done,
        completionPercentage:
          def.total > 0 ? Math.round((done / def.total) * 100) : 0,
      };
    });
  }, [items, staticTopics]);

  // ── Optimistic toggle (client-side Firestore) ─────────────────────────────
  const toggleItem = useCallback(
    async (itemId) => {
      if (toggling.has(itemId)) return;
      const item = staticItems.find((i) => i.id === itemId);
      if (!item) return;

      const wasCompleted = !!completedMap[itemId];
      const nowCompleted = !wasCompleted;

      // 1. Optimistic update to completedMap
      setToggling((s) => new Set([...s, itemId]));
      setCompletedMap((prev) => {
        const next = { ...prev };
        if (nowCompleted) {
          next[itemId] = { completedAt: new Date().toISOString() };
        } else {
          delete next[itemId];
        }
        return next;
      });

      // 2. Client-side Firestore write (auth is active in browser)
      try {
        await toggleRoadmapItem(userId, { id: item.id, title: item.title });
      } catch {
        // Rollback
        setCompletedMap((prev) => {
          const next = { ...prev };
          if (wasCompleted) {
            next[itemId] = { completedAt: null };
          } else {
            delete next[itemId];
          }
          return next;
        });
        toast.error("Failed to update. Please try again.");
      } finally {
        setToggling((s) => {
          const next = new Set(s);
          next.delete(itemId);
          return next;
        });
      }
    },
    [userId, staticItems, completedMap, toggling]
  );

  // ── Filter + grouping ─────────────────────────────────────────────────────
  const displayItems = useMemo(() => {
    if (filter === "completed") return items.filter((i) => i.isCompleted);
    if (filter === "incomplete") return items.filter((i) => !i.isCompleted);
    return items;
  }, [items, filter]);

  const groupedItems = useMemo(() => {
    const groups = {};
    for (const item of displayItems) {
      if (!groups[item.topicId]) {
        groups[item.topicId] = { topicName: item.topic, items: [] };
      }
      groups[item.topicId].items.push(item);
    }
    return Object.entries(groups).map(([id, g]) => ({ id, ...g }));
  }, [displayItems]);

  return {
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
  };
}
