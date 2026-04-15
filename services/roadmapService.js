/**
 * @fileoverview Roadmap Service — all Firestore operations for the roadmap tracker.
 *
 * Schema (additive extension to existing progress collection):
 *
 *   progress/{userId}/roadmap/{roadmapId}
 *     title, totalProblems, completedProblems, completionPercentage,
 *     createdAt, updatedAt
 *
 *   progress/{userId}/roadmap/{roadmapId}/items/{itemId}
 *     topic, topicId, title, link, difficulty, orderIndex,
 *     isCompleted, completedAt
 *
 *   progress/{userId}/roadmap/{roadmapId}/topics/{topicId}
 *     topicName, total, completed, completionPercentage
 *
 * Existing collections are NOT modified.
 * On completion, items are also written to progress/{userId}/solvedProblems/{itemId}
 * (existing schema: problemId, title, difficulty, solvedAt).
 */

import {
  doc,
  collection,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  startAfter,
  limit,
  where,
  writeBatch,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { devLog, devError, serializeData } from "@/utils/helpers";

const TAG = "[RoadmapService]";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Reference to the roadmap document */
const roadmapRef = (userId, roadmapId) =>
  doc(db, "progress", userId, "roadmap", roadmapId);

/** Reference to the items subcollection */
const itemsCol = (userId, roadmapId) =>
  collection(db, "progress", userId, "roadmap", roadmapId, "items");

/** Reference to a single item */
const itemRef = (userId, roadmapId, itemId) =>
  doc(db, "progress", userId, "roadmap", roadmapId, "items", itemId);

/** Reference to the topics subcollection */
const topicsCol = (userId, roadmapId) =>
  collection(db, "progress", userId, "roadmap", roadmapId, "topics");

/** Reference to a single topic stat doc */
const topicStatRef = (userId, roadmapId, topicId) =>
  doc(db, "progress", userId, "roadmap", roadmapId, "topics", topicId);

/** Reference to the global solvedProblems collection (existing schema) */
const solvedProblemRef = (userId, problemId) =>
  doc(db, "progress", userId, "solvedProblems", problemId);

// ─── Roadmap List ─────────────────────────────────────────────────────────────

/**
 * Returns all roadmaps for a user (meta only, no items).
 * @param {string} userId
 */
export async function getRoadmapList(userId) {
  devLog(TAG, "getRoadmapList", { userId });
  try {
    const roadmapCol = collection(db, "progress", userId, "roadmap");
    const snap = await getDocs(roadmapCol);
    return serializeData(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
        createdAt: d.data().createdAt?.toDate?.()?.toISOString() ?? null,
        updatedAt: d.data().updatedAt?.toDate?.()?.toISOString() ?? null,
      }))
    );
  } catch (err) {
    devError(TAG, "getRoadmapList error:", err);
    throw new Error("Failed to fetch roadmap list.");
  }
}

/**
 * Returns a single roadmap document.
 * @param {string} userId
 * @param {string} roadmapId
 */
export async function getRoadmapById(userId, roadmapId) {
  devLog(TAG, "getRoadmapById", { userId, roadmapId });
  try {
    const snap = await getDoc(roadmapRef(userId, roadmapId));
    if (!snap.exists()) return null;
    const d = snap.data();
    return serializeData({
      id: snap.id,
      ...d,
      createdAt: d.createdAt?.toDate?.()?.toISOString() ?? null,
      updatedAt: d.updatedAt?.toDate?.()?.toISOString() ?? null,
    });
  } catch (err) {
    devError(TAG, "getRoadmapById error:", err);
    throw new Error("Failed to fetch roadmap.");
  }
}

// ─── Paginated Items ──────────────────────────────────────────────────────────

/**
 * Fetches a page of roadmap items ordered by orderIndex.
 * Cursor-based pagination: pass lastOrderIndex = null for first page.
 *
 * @param {string} userId
 * @param {string} roadmapId
 * @param {{ lastOrderIndex?: number|null, pageSize?: number }} opts
 * @returns {{ items: Array, hasMore: boolean, lastOrderIndex: number|null }}
 */
export async function getRoadmapItems(
  userId,
  roadmapId,
  { lastOrderIndex = null, pageSize = 20 } = {}
) {
  devLog(TAG, "getRoadmapItems", { userId, roadmapId, lastOrderIndex, pageSize });
  try {
    const col = itemsCol(userId, roadmapId);
    let q = query(col, orderBy("orderIndex"), limit(pageSize + 1)); // fetch +1 to detect hasMore

    if (lastOrderIndex !== null && lastOrderIndex !== undefined) {
      q = query(col, orderBy("orderIndex"), startAfter(lastOrderIndex), limit(pageSize + 1));
    }

    const snap = await getDocs(q);
    const hasMore = snap.docs.length > pageSize;
    const docs = hasMore ? snap.docs.slice(0, pageSize) : snap.docs;

    const items = serializeData(
      docs.map((d) => ({
        id: d.id,
        ...d.data(),
        completedAt: d.data().completedAt?.toDate?.()?.toISOString() ?? null,
      }))
    );

    const lastIdx =
      items.length > 0 ? items[items.length - 1].orderIndex : null;

    return { items, hasMore, lastOrderIndex: lastIdx };
  } catch (err) {
    devError(TAG, "getRoadmapItems error:", err);
    throw new Error("Failed to fetch roadmap items.");
  }
}

/**
 * Returns all topic stats for a roadmap.
 * @param {string} userId
 * @param {string} roadmapId
 */
export async function getRoadmapTopics(userId, roadmapId) {
  devLog(TAG, "getRoadmapTopics", { userId, roadmapId });
  try {
    const snap = await getDocs(topicsCol(userId, roadmapId));
    return serializeData(
      snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    );
  } catch (err) {
    devError(TAG, "getRoadmapTopics error:", err);
    throw new Error("Failed to fetch topic stats.");
  }
}

// ─── Toggle Item ──────────────────────────────────────────────────────────────

/**
 * Atomically toggles an item's completion state.
 * Uses a Firestore transaction to keep roadmap + topic stats consistent.
 * On completion also writes to global solvedProblems.
 *
 * @param {string} userId
 * @param {string} roadmapId
 * @param {{ id: string, topicId: string, title: string, difficulty: string|null, link: string|null }} item
 * @returns {{ isCompleted: boolean, completedAt: string|null, roadmap: Object, topic: Object }}
 */
export async function toggleRoadmapItem(userId, roadmapId, item) {
  devLog(TAG, "toggleRoadmapItem", { userId, roadmapId, itemId: item.id });

  const iRef = itemRef(userId, roadmapId, item.id);
  const rRef = roadmapRef(userId, roadmapId);
  const tRef = topicStatRef(userId, roadmapId, item.topicId);
  const spRef = solvedProblemRef(userId, item.id); // global solved

  try {
    let resultState = {};

    await runTransaction(db, async (tx) => {
      const [itemSnap, roadmapSnap, topicSnap] = await Promise.all([
        tx.get(iRef),
        tx.get(rRef),
        tx.get(tRef),
      ]);

      if (!itemSnap.exists()) throw new Error("Item not found.");
      if (!roadmapSnap.exists()) throw new Error("Roadmap not found.");

      const currentlyCompleted = itemSnap.data().isCompleted ?? false;
      const nowCompleted = !currentlyCompleted;
      const completedAt = nowCompleted ? new Date() : null;

      // ── Item update ───────────────────────────────────────────────────────
      tx.update(iRef, {
        isCompleted: nowCompleted,
        completedAt: completedAt ? serverTimestamp() : null,
      });

      // ── Roadmap stats ─────────────────────────────────────────────────────
      const roadmapData = roadmapSnap.data();
      const total = roadmapData.totalProblems ?? 0;
      const prevCompleted = roadmapData.completedProblems ?? 0;
      const newCompleted = nowCompleted
        ? prevCompleted + 1
        : Math.max(0, prevCompleted - 1);
      const completionPercentage =
        total > 0 ? Math.round((newCompleted / total) * 100) : 0;

      tx.update(rRef, {
        completedProblems: newCompleted,
        completionPercentage,
        updatedAt: serverTimestamp(),
      });

      // ── Topic stats ───────────────────────────────────────────────────────
      const topicData = topicSnap.exists() ? topicSnap.data() : { total: 1, completed: 0 };
      const topicTotal = topicData.total ?? 1;
      const prevTopicDone = topicData.completed ?? 0;
      const newTopicDone = nowCompleted
        ? prevTopicDone + 1
        : Math.max(0, prevTopicDone - 1);
      const topicPct =
        topicTotal > 0 ? Math.round((newTopicDone / topicTotal) * 100) : 0;

      tx.set(
        tRef,
        {
          topicName: topicData.topicName ?? item.topicId,
          total: topicTotal,
          completed: newTopicDone,
          completionPercentage: topicPct,
        },
        { merge: true }
      );

      // ── Global solvedProblems sync (existing schema) ───────────────────
      if (nowCompleted) {
        tx.set(spRef, {
          problemId: item.id,
          title: item.title,
          difficulty: item.difficulty ?? "Unknown",
          solvedAt: serverTimestamp(),
          source: "roadmap",
          roadmapId,
        });
      } else {
        tx.delete(spRef);
      }

      // Capture result for return (no Firestore reads after tx.set)
      resultState = {
        isCompleted: nowCompleted,
        completedAt: completedAt?.toISOString() ?? null,
        roadmap: {
          completedProblems: newCompleted,
          completionPercentage,
        },
        topic: {
          completed: newTopicDone,
          completionPercentage: topicPct,
        },
      };
    });

    return resultState;
  } catch (err) {
    devError(TAG, "toggleRoadmapItem error:", err);
    throw new Error(err.message || "Failed to toggle item.");
  }
}

// ─── Ingestion ────────────────────────────────────────────────────────────────

/**
 * Batch-writes a full parsed roadmap to Firestore.
 * Chunks writes at 490 ops per batch to stay under Firestore's 500 limit.
 *
 * @param {string} userId
 * @param {string} title  — Human-readable roadmap name
 * @param {string} roadmapId  — Generated ID (slugified title + timestamp)
 * @param {Array}  items  — From parseRoadmapXLSX
 * @param {Object} topics — From parseRoadmapXLSX
 */
export async function createRoadmap(userId, roadmapId, title, items, topics) {
  devLog(TAG, "createRoadmap", {
    userId,
    roadmapId,
    totalItems: items.length,
    totalTopics: Object.keys(topics).length,
  });

  try {
    const CHUNK = 490; // safe limit per batch
    const allWrites = [];

    // ── Roadmap document ──────────────────────────────────────────────────
    allWrites.push({
      ref: roadmapRef(userId, roadmapId),
      data: {
        title,
        totalProblems: items.length,
        completedProblems: 0,
        completionPercentage: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      type: "set",
    });

    // ── Item documents ────────────────────────────────────────────────────
    for (const item of items) {
      allWrites.push({
        ref: itemRef(userId, roadmapId, `item-${item.orderIndex}`),
        data: {
          topic: item.topic,
          topicId: item.topicId,
          title: item.title,
          link: item.link,
          difficulty: item.difficulty,
          orderIndex: item.orderIndex,
          isCompleted: false,
          completedAt: null,
        },
        type: "set",
      });
    }

    // ── Topic stat documents ──────────────────────────────────────────────
    for (const [topicId, stats] of Object.entries(topics)) {
      allWrites.push({
        ref: topicStatRef(userId, roadmapId, topicId),
        data: stats,
        type: "set",
      });
    }

    // ── Execute in chunks ─────────────────────────────────────────────────
    for (let i = 0; i < allWrites.length; i += CHUNK) {
      const chunk = allWrites.slice(i, i + CHUNK);
      const batch = writeBatch(db);
      for (const w of chunk) {
        if (w.type === "set") {
          batch.set(w.ref, w.data);
        }
      }
      await batch.commit();
      devLog(TAG, `Batch committed: ${i} – ${i + chunk.length}`);
    }

    devLog(TAG, "createRoadmap success", { roadmapId });
    return roadmapId;
  } catch (err) {
    devError(TAG, "createRoadmap error:", err);
    throw new Error("Failed to create roadmap.");
  }
}

/**
 * Deletes a roadmap and all its items/topics.
 * Items are deleted in batches.
 *
 * @param {string} userId
 * @param {string} roadmapId
 */
export async function deleteRoadmap(userId, roadmapId) {
  devLog(TAG, "deleteRoadmap", { userId, roadmapId });
  try {
    const [itemsSnap, topicsSnap] = await Promise.all([
      getDocs(itemsCol(userId, roadmapId)),
      getDocs(topicsCol(userId, roadmapId)),
    ]);

    const ALL_DOCS = [...itemsSnap.docs, ...topicsSnap.docs];
    const CHUNK = 490;

    for (let i = 0; i < ALL_DOCS.length; i += CHUNK) {
      const batch = writeBatch(db);
      ALL_DOCS.slice(i, i + CHUNK).forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }

    // Delete the root roadmap doc last
    const batch = writeBatch(db);
    batch.delete(roadmapRef(userId, roadmapId));
    await batch.commit();

    devLog(TAG, "deleteRoadmap success", { roadmapId });
  } catch (err) {
    devError(TAG, "deleteRoadmap error:", err);
    throw new Error("Failed to delete roadmap.");
  }
}
