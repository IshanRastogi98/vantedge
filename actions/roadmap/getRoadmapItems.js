"use server";

import {
  getRoadmapById,
  getRoadmapItems,
  getRoadmapTopics,
} from "@/services/roadmapService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getRoadmapItems]";

/**
 * Server Action — returns a page of roadmap items + current roadmap + topic stats.
 *
 * @param {string} userId
 * @param {string} roadmapId
 * @param {{ lastOrderIndex?: number|null, pageSize?: number }} opts
 */
export async function getRoadmapPage(userId, roadmapId, opts = {}) {
  devLog(TAG, "Input:", { userId, roadmapId, opts });
  try {
    if (!userId) return createResponse(false, null, "User ID is required.");
    if (!roadmapId) return createResponse(false, null, "Roadmap ID is required.");

    const [roadmap, page, topics] = await Promise.all([
      getRoadmapById(userId, roadmapId),
      getRoadmapItems(userId, roadmapId, opts),
      opts.lastOrderIndex === null || opts.lastOrderIndex === undefined
        ? getRoadmapTopics(userId, roadmapId)
        : Promise.resolve(null), // only fetch topics on first page load
    ]);

    if (!roadmap) {
      return createResponse(false, null, "Roadmap not found.");
    }

    devLog(TAG, "Output:", {
      items: page.items.length,
      hasMore: page.hasMore,
      lastOrderIndex: page.lastOrderIndex,
    });

    return createResponse(true, {
      roadmap,
      items: page.items,
      hasMore: page.hasMore,
      lastOrderIndex: page.lastOrderIndex,
      topics, // null on subsequent pages — caller merges
    });
  } catch (err) {
    devError(TAG, "Error:", err);
    return createResponse(false, null, err.message || "Failed to fetch roadmap items.");
  }
}
