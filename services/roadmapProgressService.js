/**
 * @fileoverview Roadmap Progress Service — CLIENT-SIDE ONLY.
 *
 * All Firestore calls are made client-side where Firebase auth is active
 * and security rules correctly see `request.auth.uid`.
 *
 * DO NOT call this from Server Actions or Server Components.
 *
 * Schema:
 *   progress/{userId}/roadmapItems/{itemId}
 *     isCompleted  boolean
 *     completedAt  timestamp | null
 */

import {
  doc,
  collection,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { devLog, devError, serializeData } from "@/utils/helpers";

const TAG = "[RoadmapProgressService]";

const itemProgressRef = (userId, itemId) =>
  doc(db, "progress", userId, "roadmapItems", itemId);

const allItemProgressCol = (userId) =>
  collection(db, "progress", userId, "roadmapItems");

const solvedProblemRef = (userId, itemId) =>
  doc(db, "progress", userId, "solvedProblems", itemId);

/**
 * Returns a map of all completed item IDs → { completedAt }.
 * Called client-side after auth is confirmed.
 *
 * @param {string} userId
 * @returns {Promise<Record<string, { completedAt: string|null }>>}
 */
export async function getUserCompletedItems(userId) {
  devLog(TAG, "getUserCompletedItems", { userId });
  try {
    const snap = await getDocs(allItemProgressCol(userId));
    const result = {};
    snap.docs.forEach((d) => {
      result[d.id] = {
        completedAt: d.data().completedAt?.toDate?.()?.toISOString() ?? null,
      };
    });
    return result;
  } catch (err) {
    devError(TAG, "getUserCompletedItems error:", err);
    throw new Error("Failed to fetch roadmap progress.");
  }
}

/**
 * Toggles an item's completion state in Firestore.
 * Also syncs to the global solvedProblems collection.
 *
 * @param {string} userId
 * @param {{ id: string, title: string }} item
 * @returns {{ isCompleted: boolean, completedAt: string|null }}
 */
export async function toggleRoadmapItem(userId, item) {
  devLog(TAG, "toggleRoadmapItem", { userId, itemId: item.id });
  try {
    const iRef = itemProgressRef(userId, item.id);
    const spRef = solvedProblemRef(userId, item.id);

    const snap = await getDoc(iRef);
    const wasCompleted = snap.exists() && snap.data().isCompleted;
    const nowCompleted = !wasCompleted;

    const batch = writeBatch(db);

    if (nowCompleted) {
      batch.set(iRef, { isCompleted: true, completedAt: serverTimestamp() });
      batch.set(spRef, {
        problemId: item.id,
        title: item.title,
        difficulty: "Unknown",
        solvedAt: serverTimestamp(),
        source: "roadmap",
      });
    } else {
      batch.set(iRef, { isCompleted: false, completedAt: null });
      batch.delete(spRef);
    }

    await batch.commit();
    devLog(TAG, `Item ${item.id} → isCompleted=${nowCompleted}`);
    return {
      isCompleted: nowCompleted,
      completedAt: nowCompleted ? new Date().toISOString() : null,
    };
  } catch (err) {
    devError(TAG, "toggleRoadmapItem error:", err);
    throw new Error(err.message || "Failed to toggle item.");
  }
}
