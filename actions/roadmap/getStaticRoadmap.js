"use server";

// serves the static roadmap definition — no firestore here
// user progress is fetched client-side where firebase auth is active
import {
  ROADMAP_ID,
  ROADMAP_TITLE,
  ROADMAP_ITEMS,
  ROADMAP_TOPICS,
  ROADMAP_META,
} from "@/lib/data/roadmapData";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getStaticRoadmap]";

export async function getStaticRoadmap() {
  devLog(TAG, "serving static roadmap");
  try {
    return createResponse(true, {
      id: ROADMAP_ID,
      title: ROADMAP_TITLE,
      totalProblems: ROADMAP_META.totalProblems,
      topicCount: ROADMAP_META.topicCount,
      items: ROADMAP_ITEMS,
      topics: ROADMAP_TOPICS,
    });
  } catch (err) {
    devError(TAG, "error:", err);
    return createResponse(false, null, "Failed to load roadmap definition.");
  }
}
