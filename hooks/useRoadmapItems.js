"use client";

import { useState, useCallback, useMemo } from "react";
import { getStaticRoadmap } from "@/actions/roadmap/getStaticRoadmap";
import {
  getUserCompletedItems,
  toggleRoadmapItem,
} from "@/services/roadmapProgressService";
import { toast } from "sonner";

// two-phase load:
//   1. server action → static items (no auth needed)
//   2. client firestore → user completion state (auth active in browser)
export function useRoadmapItems(userId) {
  const [staticItems, setStaticItems] = useState([]);
  const [staticTopics, setStaticTopics] = useState({});
  const [completedMap, setCompletedMap] = useState({});
  const [roadmapMeta, setRoadmapMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [toggling, setToggling] = useState(new Set());

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);

    try {
      const staticResult = await getStaticRoadmap();
      if (!staticResult.success) throw new Error(staticResult.error);

      const { id, title, totalProblems, topicCount, items, topics } = staticResult.data;
      setStaticItems(items);
      setStaticTopics(topics);
      setRoadmapMeta({ id, title, totalProblems, topicCount });

      const cMap = await getUserCompletedItems(userId);
      setCompletedMap(cMap);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // merge static items with user's completion state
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

  // overall roadmap stats derived from merged items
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

  // per-topic completion stats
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

  // optimistic toggle — flips ui immediately, rolls back on failure
  const toggleItem = useCallback(
    async (itemId) => {
      if (toggling.has(itemId)) return;
      const item = staticItems.find((i) => i.id === itemId);
      if (!item) return;

      const wasCompleted = !!completedMap[itemId];
      const nowCompleted = !wasCompleted;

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

      try {
        await toggleRoadmapItem(userId, { id: item.id, title: item.title });
      } catch {
        // rollback on failure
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

  const displayItems = useMemo(() => {
    if (filter === "completed") return items.filter((i) => i.isCompleted);
    if (filter === "incomplete") return items.filter((i) => !i.isCompleted);
    return items;
  }, [items, filter]);

  // group displayItems by topic for the accordion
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
