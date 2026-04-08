"use server";

import { fetchProblemsByTopic, fetchAllTopics } from "@/services/leetcodeService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getProblemsByTopic]";

export async function getProblemsByTopic(topicSlug, limit = 50, skip = 0) {
  devLog(TAG, "Input:", { topicSlug, limit, skip });
  try {
    if (!topicSlug) {
      return createResponse(false, null, "Topic slug is required.");
    }

    const data = await fetchProblemsByTopic(topicSlug, limit, skip);
    const response = createResponse(true, data);
    devLog(TAG, "Output:", { problemCount: Array.isArray(data.problems) ? data.total : 0, page: data.skip / data.limit, limit: data.limit });
    return response;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to fetch problems.");
  }
}

export async function getTopics() {
  devLog(TAG, "getTopics");
  try {
    const topics = await fetchAllTopics();
    const response = createResponse(true, topics);
    devLog(TAG, "Output:", { topicCount: topics.length });
    return response;
  } catch (error) {
    devError(TAG, "getTopics Error:", error);
    return createResponse(false, null, error.message || "Failed to fetch topics.");
  }
}
