
import { toggleProblemSolved } from "@/services/progressService";
import { updateDailyActivity } from "@/services/analyticsService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[toggleProblemStatus]";

export async function toggleProblemStatus(data) {
  devLog(TAG, "Input:", data);
  try {
    const { userId, problemId, title, difficulty, title_slug } = data;

    if (!userId || !problemId || !title || !difficulty) {
      return createResponse(false, null, "Missing required fields.");
    }

    const result = await toggleProblemSolved(userId, {
      problemId,
      title,
      difficulty,
      title_slug,
    });

    await updateDailyActivity(userId);

    const response = createResponse(true, result);
    devLog(TAG, "Output:", result);
    return response;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to toggle problem status.");
  }
}
