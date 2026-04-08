
import {
  getAnalytics,
  getDailyActivity,
} from "@/services/analyticsService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getAnalytics]";

export async function getUserAnalytics(userId) {
  devLog(TAG, "Input:", { userId });
  try {
    if (!userId) {
      return createResponse(false, null, "User ID is required.");
    }

    const [analytics, dailyActivity] = await Promise.all([
      getAnalytics(userId),
      getDailyActivity(userId, 30),
    ]);

    const result = createResponse(true, {
      ...analytics,
      dailyActivity,
    });

    devLog(TAG, "Output:", { streak: analytics.streak, activityDays: dailyActivity.length });
    return result;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to fetch analytics.");
  }
}
