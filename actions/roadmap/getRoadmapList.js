"use server";

import { getRoadmapList } from "@/services/roadmapService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getRoadmapList]";

/**
 * Server Action — returns all roadmaps (meta only) for the authenticated user.
 * @param {string} userId
 */
export async function getUserRoadmaps(userId) {
  devLog(TAG, "Input:", { userId });
  try {
    if (!userId) return createResponse(false, null, "User ID is required.");
    const roadmaps = await getRoadmapList(userId);
    devLog(TAG, "Output:", { count: roadmaps.length });
    return createResponse(true, roadmaps);
  } catch (err) {
    devError(TAG, "Error:", err);
    return createResponse(false, null, err.message || "Failed to fetch roadmaps.");
  }
}
