"use server";

import { parseRoadmapXLSX } from "@/lib/data/roadmapParser";
import { createRoadmap } from "@/services/roadmapService";
import { createResponse, devLog, devError, slugify } from "@/utils/helpers";

const TAG = "[ingestRoadmap]";

/**
 * Server Action — parses an XLSX buffer and persists a full roadmap to Firestore.
 *
 * The client converts the File to a base64 string and passes it here.
 * We decode it to a Buffer before parsing.
 *
 * @param {string} userId
 * @param {string} title   — User-specified roadmap name
 * @param {string} base64  — base64-encoded XLSX file content
 */
export async function ingestRoadmapAction(userId, title, base64) {
  devLog(TAG, "Input:", { userId, title, base64Length: base64?.length });

  try {
    // ── Input validation ─────────────────────────────────────────────────────
    if (!userId) return createResponse(false, null, "User ID is required.");
    if (!title?.trim()) return createResponse(false, null, "Roadmap title is required.");
    if (!base64) return createResponse(false, null, "No file data received.");
    if (base64.length > 10_000_000) {
      return createResponse(false, null, "File too large (max ~7MB).");
    }

    // ── Decode base64 → Buffer ────────────────────────────────────────────────
    const buffer = Buffer.from(base64, "base64");

    // ── Parse XLSX ────────────────────────────────────────────────────────────
    let parsed;
    try {
      parsed = parseRoadmapXLSX(buffer);
    } catch (parseErr) {
      return createResponse(false, null, parseErr.message);
    }

    const { items, topics, summary } = parsed;

    // ── Generate stable roadmap ID ────────────────────────────────────────────
    const roadmapId = `${slugify(title.trim())}-${Date.now()}`;

    // ── Batch write to Firestore ──────────────────────────────────────────────
    await createRoadmap(userId, roadmapId, title.trim(), items, topics);

    devLog(TAG, "Ingestion complete:", {
      roadmapId,
      totalProblems: summary.totalProblems,
      topicCount: summary.topicCount,
    });

    return createResponse(true, {
      roadmapId,
      title: title.trim(),
      totalProblems: summary.totalProblems,
      topicCount: summary.topicCount,
    });
  } catch (err) {
    devError(TAG, "Error:", err);
    return createResponse(false, null, err.message || "Failed to ingest roadmap.");
  }
}
