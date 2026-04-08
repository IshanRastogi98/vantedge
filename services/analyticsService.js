
import {
  doc,
  getDoc,
  setDoc,
  getDocs,
  collection,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { devLog, devError, getTodayString, serializeData } from "@/utils/helpers";

const TAG = "[AnalyticsService]";

export async function getAnalytics(userId) {
  devLog(TAG, "getAnalytics", { userId });
  try {
    const analyticsRef = doc(db, "analytics", userId);
    const analyticsSnap = await getDoc(analyticsRef);

    if (!analyticsSnap.exists()) {
      return { streak: 0, lastActive: null, updatedAt: null };
    }

    const data = analyticsSnap.data();
    return serializeData({
      streak: data.streak || 0,
      lastActive: data.lastActive?.toDate?.()?.toISOString() || null,
      updatedAt: data.updatedAt?.toDate?.()?.toISOString() || null,
    });
  } catch (error) {
    devError(TAG, "getAnalytics error:", error);
    throw new Error("Failed to fetch analytics.");
  }
}

export async function updateDailyActivity(userId) {
  devLog(TAG, "updateDailyActivity", { userId });
  try {
    const today = getTodayString();
    const dailyRef = doc(db, "analytics", userId, "daily", today);
    const analyticsRef = doc(db, "analytics", userId);

    await setDoc(dailyRef, { active: true });

    const streak = await calculateStreak(userId);

    await setDoc(
      analyticsRef,
      {
        streak,
        lastActive: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    devLog(TAG, `Daily activity updated. Streak: ${streak}`);
    return serializeData({ streak });
  } catch (error) {
    devError(TAG, "updateDailyActivity error:", error);
    throw new Error("Failed to update daily activity.");
  }
}

async function calculateStreak(userId) {
  try {
    const dailyRef = collection(db, "analytics", userId, "daily");
    const snapshot = await getDocs(dailyRef);

    if (snapshot.empty) return 0;

    const dates = snapshot.docs
      .map((d) => d.id) 
      .sort()
      .reverse();

    let streak = 0;
    const today = new Date();

    for (let i = 0; i < dates.length; i++) {
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      const expectedStr = expectedDate.toISOString().split("T")[0];

      if (dates[i] === expectedStr) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  } catch (error) {
    devError(TAG, "calculateStreak error:", error);
    return 0;
  }
}

export async function getDailyActivity(userId, days = 30) {
  devLog(TAG, "getDailyActivity", { userId, days });
  try {
    const dailyRef = collection(db, "analytics", userId, "daily");
    const q = query(dailyRef, orderBy("__name__", "desc"), limit(days));
    const snapshot = await getDocs(q);

    return serializeData(snapshot.docs.map((d) => d.id));
  } catch (error) {
    devError(TAG, "getDailyActivity error:", error);
    throw new Error("Failed to fetch daily activity.");
  }
}
