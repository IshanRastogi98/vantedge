// client-side only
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
import { devLog, devError } from "@/utils/helpers";

const TAG = "[RoadmapProgressService]";

const itemProgressRef = (userId, itemId) =>
  doc(db, "progress", userId, "roadmapItems", itemId);

const allItemProgressCol = (userId) =>
  collection(db, "progress", userId, "roadmapItems");

const solvedProblemRef = (userId, itemId) =>
  doc(db, "progress", userId, "solvedProblems", itemId);

// returns { itemId: { completedAt } } map for all completed items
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

// toggle item completion + sync to global solvedProblems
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
    devLog(TAG, `item ${item.id} → isCompleted=${nowCompleted}`);
    return {
      isCompleted: nowCompleted,
      completedAt: nowCompleted ? new Date().toISOString() : null,
    };
  } catch (err) {
    devError(TAG, "toggleRoadmapItem error:", err);
    throw new Error(err.message || "Failed to toggle item.");
  }
}
