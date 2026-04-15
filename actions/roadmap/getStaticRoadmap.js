"use server";

/**
 * Server Action — returns ONLY the static roadmap structure.
 * NO Firestore access here. User progress is fetched client-side
 * where Firebase auth is active and security rules apply correctly.
 */

import {
  ROADMAP_ID,
  ROADMAP_TITLE,
  ROADMAP_ITEMS,
  ROADMAP_TOPICS,
  ROADMAP_META,
} from "@/lib/data/roadmapData";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getStaticRoadmap]";

/**
 * Returns the static roadmap definition.
 * Deliberately returns nothing from Firestore — clients merge their own progress.
 */
export async function getStaticRoadmap() {
  devLog(TAG, "Serving static roadmap");
  try {
    // Return a plain serializable object — never the raw module exports
    return createResponse(true, {
      id: ROADMAP_ID,
      title: ROADMAP_TITLE,
      totalProblems: ROADMAP_META.totalProblems,
      topicCount: ROADMAP_META.topicCount,
      items: ROADMAP_ITEMS,
      topics: ROADMAP_TOPICS,
    });
  } catch (err) {
    devError(TAG, "Error:", err);
    return createResponse(false, null, "Failed to load roadmap definition.");
  }
}
