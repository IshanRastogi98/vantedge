"use server";

import { searchProblems } from "@/services/leetcodeService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[searchContent]";

export async function searchContent(queryStr) {
  devLog(TAG, "Input:", { query: queryStr });
  try {
    if (!queryStr || queryStr.trim().length < 2) {
      return createResponse(false, null, "Search query must be at least 2 characters.");
    }

    const results = await searchProblems(queryStr.trim());
    const response = createResponse(true, results);
    devLog(TAG, "Output:", { resultCount: Array.isArray(results) ? results.length : 0 });
    return response;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to search problems.");
  }
}
