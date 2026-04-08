
import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  getDocs,
  collection,
  serverTimestamp,
  increment,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { devLog, devError, serializeData, slugify } from "@/utils/helpers";

const TAG = "[ProgressService]";

export async function getProgress(userId) {
  devLog(TAG, "getProgress", { userId });
  try {
    const progressRef = doc(db, "progress", userId);
    const progressSnap = await getDoc(progressRef);

    if (!progressSnap.exists()) {

      return serializeData({
        easyCount: 0,
        mediumCount: 0,
        hardCount: 0,
        updatedAt: null,
      });
    }

    return serializeData(progressSnap.data());
  } catch (error) {
    devError(TAG, "getProgress error:", error);
    throw new Error("Failed to fetch progress.");
  }
}

export async function getSolvedProblems(userId) {
  devLog(TAG, "getSolvedProblems", { userId });
  try {
    const solvedRef = collection(db, "progress", userId, "solvedProblems");
    const snapshot = await getDocs(solvedRef);
    const problems = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      solvedAt: d.data().solvedAt?.toDate?.()?.toISOString() || null,
    }));
    devLog(TAG, `Found ${problems.length} solved problems`);
    return serializeData(problems);
  } catch (error) {
    devError(TAG, "getSolvedProblems error:", error);
    throw new Error("Failed to fetch solved problems.");
  }
}

export async function toggleProblemSolved(userId, problem) {
  devLog(TAG, "toggleProblemSolved", { userId, problem });
  try {
    const { problemId, title, difficulty, title_slug } = problem;
    const problemRef = doc(
      db,
      "progress",
      userId,
      "solvedProblems",
      String(problemId)
    );
    const problemSnap = await getDoc(problemRef);
    const progressRef = doc(db, "progress", userId);

    const diffKey = `${difficulty.toLowerCase()}Count`;

    let topics = [];
    if (title_slug) {
      try {
        const response = await fetch(`https://leetcode-api-pied.vercel.app/problem/${title_slug}`);
        if (response.ok) {
          const data = await response.json();
          topics = data.topicTags || [];
        }
      } catch (err) {
        devError(TAG, "Failed to fetch topics for problem:", err);
      }
    }

    if (problemSnap.exists()) {

      await deleteDoc(problemRef);
      await setDoc(
        progressRef,
        {
          [diffKey]: increment(-1),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      const promises = topics.map(async (topic) => {
        const topicId = slugify(topic.name);
        const topicRef = doc(db, "progress", userId, "topics", topicId);
        await setDoc(topicRef, { count: increment(-1) }, { merge: true });
      });
      await Promise.all(promises);

      devLog(TAG, `Problem ${problemId} marked as unsolved`);
      return { solved: false };
    } else {

      await setDoc(problemRef, {
        problemId: String(problemId),
        title,
        difficulty,
        solvedAt: serverTimestamp(),
      });

      await setDoc(
        progressRef,
        {
          [diffKey]: increment(1),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      const promises = topics.map(async (topic) => {
        const topicId = slugify(topic.name);
        const topicRef = doc(db, "progress", userId, "topics", topicId);
        await setDoc(topicRef, { count: increment(1) }, { merge: true });
      });
      await Promise.all(promises);

      devLog(TAG, `Problem ${problemId} marked as solved`);
      return { solved: true };
    }
  } catch (error) {
    devError(TAG, "toggleProblemSolved error:", error);
    throw new Error("Failed to update problem status.");
  }
}

export async function updateTopicProgress(userId, topicId, count, total) {
  devLog(TAG, "updateTopicProgress", { userId, topicId, count, total });
  try {
    const topicRef = doc(db, "progress", userId, "topics", topicId);
    await setDoc(topicRef, {
      count,
      completionPercentage: total > 0 ? Math.round((count / total) * 100) : 0,
    });
  } catch (error) {
    devError(TAG, "updateTopicProgress error:", error);
    throw new Error("Failed to update topic progress.");
  }
}

export async function getTopicProgress(userId) {
  devLog(TAG, "getTopicProgress", { userId });
  try {
    const topicsRef = collection(db, "progress", userId, "topics");
    const snapshot = await getDocs(topicsRef);
    return serializeData(snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })));
  } catch (error) {
    devError(TAG, "getTopicProgress error:", error);
    throw new Error("Failed to fetch topic progress.");
  }
}
