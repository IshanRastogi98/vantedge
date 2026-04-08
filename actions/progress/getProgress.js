
import {
  getProgress,
  getSolvedProblems,
  getTopicProgress,
} from "@/services/progressService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getProgress]";

export async function getUserProgress(userId) {
  devLog(TAG, "Input:", { userId });
  try {
    if (!userId) {
      return createResponse(false, null, "User ID is required.");
    }

    const [progress, solvedProblems, topicProgress] = await Promise.all([
      getProgress(userId),
      getSolvedProblems(userId),
      getTopicProgress(userId),
    ]);

    const result = createResponse(true, {
      ...progress,
      solvedProblems,
      topicProgress,
      totalSolved: solvedProblems.length,
    });

    devLog(TAG, "Output:", {
      totalSolved: solvedProblems.length,
      topicCount: topicProgress.length,
    });
    return result;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to fetch progress.");
  }
}
