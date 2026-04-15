"use server";

import { toggleRoadmapItem } from "@/services/roadmapProgressService";
import { ROADMAP_ITEMS } from "@/lib/data/roadmapData";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[toggleRoadmapItem]";

/**
 * Server Action — toggles an item completion state.
 * Validates that itemId exists in the static roadmap (prevents phantom writes).
 *
 * @param {string} userId
 * @param {string} itemId
 */
export async function toggleRoadmapItemAction(userId, itemId) {
  devLog(TAG, "Input:", { userId, itemId });
  try {
    if (!userId) return createResponse(false, null, "User ID is required.");
    if (!itemId) return createResponse(false, null, "Item ID is required.");

    // Validate itemId exists in the authoritative static data
    const staticItem = ROADMAP_ITEMS.find((i) => i.id === itemId);
    if (!staticItem) {
      return createResponse(false, null, "Item not found in roadmap.");
    }

    // Pass only safe, server-validated fields to the service
    const safeItem = { id: staticItem.id, title: staticItem.title };
    const result = await toggleRoadmapItem(userId, safeItem);

    devLog(TAG, "Output:", result);
    return createResponse(true, result);
  } catch (err) {
    devError(TAG, "Error:", err);
    return createResponse(false, null, err.message || "Failed to toggle item.");
  }
}
