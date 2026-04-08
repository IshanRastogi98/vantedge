
import { devLog, devError } from "@/utils/helpers";

const TAG = "[LeetCodeService]";
const BASE_URL = "https://leetcode-api-pied.vercel.app";

const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000; 

async function cachedFetch(url, cacheKey) {

  const cached = await cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    devLog(TAG, `Cache hit: ${cacheKey}`);
    return cached.data;
  }

  devLog(TAG, `Fetching: ${url}`);
  const response = await fetch(url, {
    next: { revalidate: 600 }, 
  });

  if (!response.ok) {
    throw new Error(`LeetCode API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  cache.set(cacheKey, { data, timestamp: Date.now() });
  devLog(TAG, `Cached: ${cacheKey} (${Array.isArray(data) ? data.length + " items" : "object"})`);

  return data;
}

export async function fetchAllTopics() {
  devLog(TAG, "fetchAllTopics");
  try {
    const data = await cachedFetch(`${BASE_URL}/tags`, "topics");
    return data;
  } catch (error) {
    devError(TAG, "fetchAllTopics error:", error);
    throw new Error("Failed to fetch topics from LeetCode API.");
  }
}

export async function fetchProblemsByTopic(topicSlug, limit = 50, skip = 0) {
  devLog(TAG, "fetchProblemsByTopic", { topicSlug, limit, skip });
  try {
    const data = await cachedFetch(
      `${BASE_URL}/problems/tag/${topicSlug}?limit=${limit}&skip=${skip}`,
      `topic:${topicSlug}:${limit}:${skip}`
    );
    return data;
  } catch (error) {
    devError(TAG, "fetchProblemsByTopic error:", error);
    throw new Error(`Failed to fetch problems for topic: ${topicSlug}`);
  }
}

export async function fetchProblemDetails(idOrSlug) {
  devLog(TAG, "fetchProblemDetails", { idOrSlug });
  try {
    const data = await cachedFetch(
      `${BASE_URL}/problem/${idOrSlug}`,
      `problem:${idOrSlug}`
    );
    return data;
  } catch (error) {
    devError(TAG, "fetchProblemDetails error:", error);
    throw new Error(`Failed to fetch problem: ${idOrSlug}`);
  }
}

export async function searchProblems(query) {
  devLog(TAG, "searchProblems", { query });
  try {
    const data = await cachedFetch(
      `${BASE_URL}/search?query=${encodeURIComponent(query)}`,
      `search:${query}`
    );
    return data;
  } catch (error) {
    devError(TAG, "searchProblems error:", error);
    throw new Error("Failed to search problems.");
  }
}

export async function fetchProblemsByDifficulty(difficulty) {
  devLog(TAG, "fetchProblemsByDifficulty", { difficulty });
  try {
    const data = await cachedFetch(
      `${BASE_URL}/problems/filter?difficulty=${difficulty}`,
      `difficulty:${difficulty}`
    );
    return data;
  } catch (error) {
    devError(TAG, "fetchProblemsByDifficulty error:", error);
    throw new Error(`Failed to fetch ${difficulty} problems.`);
  }
}

export async function fetchStats() {
  devLog(TAG, "fetchStats");
  try {
    const data = await cachedFetch(`${BASE_URL}/stats`, "stats");
    return data;
  } catch (error) {
    devError(TAG, "fetchStats error:", error);
    throw new Error("Failed to fetch problem statistics.");
  }
}
