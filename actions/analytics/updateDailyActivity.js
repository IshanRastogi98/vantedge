
import { updateDailyActivity } from "@/services/analyticsService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[updateDailyActivity]";

export async function updateActivity(userId) {
  devLog(TAG, "Input:", { userId });
  try {
    if (!userId) {
      return createResponse(false, null, "User ID is required.");
    }

    const result = await updateDailyActivity(userId);
    const response = createResponse(true, result);
    devLog(TAG, "Output:", result);
    return response;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(
      false,
      null,
      error.message || "Failed to update daily activity."
    );
  }
}
