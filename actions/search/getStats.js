"use server";

import { fetchStats } from "@/services/leetcodeService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getStats]";

export async function getGlobalStats() {
  devLog(TAG, "getGlobalStats");
  try {
    const stats = await fetchStats();
    return createResponse(true, stats);
  } catch (error) {
    devError(TAG, "getGlobalStats Error:", error);
    return createResponse(false, null, error.message || "Failed to fetch stats.");
  }
}
