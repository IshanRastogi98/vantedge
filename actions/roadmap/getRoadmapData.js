"use server";

/**
 * Server Action — returns the full roadmap with user progress merged in.
 *
 * Data flow:
 *   lib/data/roadmapData.js (static, server-only)
 *     + progress/{userId}/roadmapItems/* (user completion state)
 *     → merged enriched item array
 *
 * Never exposes the raw data file to the client.
 */

import {
  ROADMAP_ID,
  ROADMAP_TITLE,
  ROADMAP_ITEMS,
  ROADMAP_TOPICS,
  ROADMAP_META,
} from "@/lib/data/roadmapData";
import { getUserCompletedItems } from "@/services/roadmapProgressService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getRoadmapData]";

/**
 * Returns roadmap items with isCompleted/completedAt merged from Firestore.
 * Computes overall + per-topic stats on the server.
 *
 * @param {string} userId
 */
export async function getRoadmapData(userId) {
  devLog(TAG, "Input:", { userId });
  try {
    if (!userId) return createResponse(false, null, "User ID is required.");

    // Fetch user's completion state (a flat map of itemId → { completedAt })
    const completedMap = await getUserCompletedItems(userId);

    // Merge static items with user progress
    const items = ROADMAP_ITEMS.map((item) => {
      const prog = completedMap[item.id];
      return {
        ...item,
        isCompleted: !!prog,
        completedAt: prog?.completedAt ?? null,
      };
    });

    // Compute overall stats
    const completedProblems = items.filter((i) => i.isCompleted).length;
    const completionPercentage =
      ROADMAP_META.totalProblems > 0
        ? Math.round((completedProblems / ROADMAP_META.totalProblems) * 100)
        : 0;

    // Compute per-topic stats
    const topicStats = {};
    for (const [topicId, def] of Object.entries(ROADMAP_TOPICS)) {
      const topicItems = items.filter((i) => i.topicId === topicId);
      const done = topicItems.filter((i) => i.isCompleted).length;
      topicStats[topicId] = {
        ...def,
        completed: done,
        completionPercentage:
          def.total > 0 ? Math.round((done / def.total) * 100) : 0,
      };
    }

    const roadmap = {
      id: ROADMAP_ID,
      title: ROADMAP_TITLE,
      totalProblems: ROADMAP_META.totalProblems,
      topicCount: ROADMAP_META.topicCount,
      completedProblems,
      completionPercentage,
    };

    devLog(TAG, "Output:", {
      total: ROADMAP_META.totalProblems,
      completed: completedProblems,
    });

    return createResponse(true, { roadmap, items, topicStats });
  } catch (err) {
    devError(TAG, "Error:", err);
    return createResponse(false, null, err.message || "Failed to load roadmap.");
  }
}
