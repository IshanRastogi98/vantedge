/**
 * @fileoverview Server-only XLSX roadmap parser.
 *
 * Parses a 2-column XLSX:
 *   Column A → Topic
 *   Column B → Problem title (visible text) + embedded hyperlink (cell.l.Target)
 *
 * DO NOT import this file in any Client Component.
 * Only accessed via Server Actions in actions/roadmap/.
 */

import * as XLSX from "xlsx";
import { slugify } from "@/utils/helpers";

/**
 * Parse a roadmap XLSX buffer.
 *
 * @param {Buffer | ArrayBuffer} buffer  Raw XLSX bytes
 * @returns {{
 *   items: Array<{
 *     topic: string, topicId: string, title: string, link: string|null,
 *     difficulty: null, orderIndex: number,
 *     isCompleted: boolean, completedAt: null
 *   }>,
 *   topics: Record<string, { topicName: string, total: number, completed: number, completionPercentage: number }>,
 *   summary: { totalProblems: number, topicCount: number }
 * }}
 * @throws {Error} On malformed input
 */
export function parseRoadmapXLSX(buffer) {
  const wb = XLSX.read(buffer, {
    type: "buffer",
    cellFormula: false,
    cellHTML: false,
    // Ensure hyperlinks are parsed
    cellStyles: false,
  });

  const sheetName = wb.SheetNames[0];
  const ws = wb.Sheets[sheetName];

  if (!ws || !ws["!ref"]) {
    throw new Error("Invalid XLSX: No data found in the first sheet.");
  }

  const range = XLSX.utils.decode_range(ws["!ref"]);
  const rawItems = [];

  for (let r = range.s.r; r <= range.e.r; r++) {
    const topicCell = ws[XLSX.utils.encode_cell({ r, c: 0 })]; // Column A
    const problemCell = ws[XLSX.utils.encode_cell({ r, c: 1 })]; // Column B

    const topic = topicCell?.v?.toString().trim() ?? "";
    const title = problemCell?.v?.toString().trim() ?? "";

    // Skip empty rows and header row
    if (!topic || !title) continue;
    if (
      topic.toLowerCase() === "topic" &&
      title.toLowerCase() === "problem"
    ) {
      continue; // header row
    }

    // Extract embedded hyperlink — stored at cell.l.Target in xlsx format
    const link = problemCell?.l?.Target?.trim() || null;

    rawItems.push({ topic, title, link });
  }

  if (rawItems.length === 0) {
    throw new Error(
      "No problems found. Ensure XLSX has columns: Topic | Problem"
    );
  }

  // ── Deduplicate by (normalised topic + normalised title) ──────────────────
  const seen = new Set();
  const deduped = rawItems.filter((item) => {
    const key = `${item.topic.toLowerCase()}::${item.title.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // ── Assign sequential orderIndex ──────────────────────────────────────────
  const items = deduped.map((item, idx) => ({
    topic: item.topic,
    topicId: slugify(item.topic),
    title: item.title,
    link: item.link,
    difficulty: null,
    orderIndex: idx,
    isCompleted: false,
    completedAt: null,
  }));

  // ── Build topic summary ───────────────────────────────────────────────────
  /** @type {Record<string, { topicName: string, total: number, completed: number, completionPercentage: number }>} */
  const topics = {};

  for (const item of items) {
    if (!topics[item.topicId]) {
      topics[item.topicId] = {
        topicName: item.topic,
        total: 0,
        completed: 0,
        completionPercentage: 0,
      };
    }
    topics[item.topicId].total++;
  }

  return {
    items,
    topics,
    summary: {
      totalProblems: items.length,
      topicCount: Object.keys(topics).length,
    },
  };
}
