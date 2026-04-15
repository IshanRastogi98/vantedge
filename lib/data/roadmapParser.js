// server-only xlsx parser — used only by the seed script, not at runtime
// column A = topic, column B = problem title + embedded hyperlink (cell.l.Target)
import * as XLSX from "xlsx";
import { slugify } from "@/utils/helpers";

export function parseRoadmapXLSX(buffer) {
  const wb = XLSX.read(buffer, {
    type: "buffer",
    cellFormula: false,
    cellHTML: false,
    cellStyles: false,
  });

  const ws = wb.Sheets[wb.SheetNames[0]];
  if (!ws || !ws["!ref"]) {
    throw new Error("Invalid XLSX: No data found in the first sheet.");
  }

  const range = XLSX.utils.decode_range(ws["!ref"]);
  const rawItems = [];

  for (let r = range.s.r; r <= range.e.r; r++) {
    const topicCell = ws[XLSX.utils.encode_cell({ r, c: 0 })];
    const problemCell = ws[XLSX.utils.encode_cell({ r, c: 1 })];

    const topic = topicCell?.v?.toString().trim() ?? "";
    const title = problemCell?.v?.toString().trim() ?? "";

    if (!topic || !title) continue;
    // skip header row
    if (topic.toLowerCase() === "topic" && title.toLowerCase() === "problem") continue;

    const link = problemCell?.l?.Target?.trim() || null;
    rawItems.push({ topic, title, link });
  }

  if (rawItems.length === 0) {
    throw new Error("No problems found. Ensure XLSX has columns: Topic | Problem");
  }

  // deduplicate by topic+title
  const seen = new Set();
  const deduped = rawItems.filter((item) => {
    const key = `${item.topic.toLowerCase()}::${item.title.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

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

  const topics = {};
  for (const item of items) {
    if (!topics[item.topicId]) {
      topics[item.topicId] = { topicName: item.topic, total: 0, completed: 0, completionPercentage: 0 };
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
