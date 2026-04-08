"use server";

import { generateProgressSummary } from "@/services/aiService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[generateSummary]";

export async function generateSummary(rawData) {
  devLog(TAG, "Input rawData present");
  try {
    if (!rawData) {
      return createResponse(false, null, "Progress data is required.");
    }

    const topicSummary =
      rawData.topicProgress && rawData.topicProgress.length > 0
        ? rawData.topicProgress
          .map((t) => `${t.id}: ${t.count} solved (${t.completionPercentage}%)`)
          .join(", ")
        : "None yet";

    const progressData = {
      easyCount: rawData.easyCount || 0,
      mediumCount: rawData.mediumCount || 0,
      hardCount: rawData.hardCount || 0,
      totalSolved: rawData.totalSolved || 0,
      streak: rawData.streak || 0,
      topicProgress: topicSummary,
    };

    const summary = await generateProgressSummary(progressData);
    const result = createResponse(true, { summary });
    devLog(TAG, "Output: Summary generated successfully");
    return result;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to generate AI summary.");
  }
}
