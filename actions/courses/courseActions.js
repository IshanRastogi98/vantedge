"use server";

/**
 * Course Server Actions
 *
 * All course data access must go through these functions.
 * The data layer (lib/data/courses.js) is never directly imported in client components.
 *
 * Architecture: UI → Server Actions → Data Layer
 */

import { COURSES } from "@/lib/data/courses";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Returns the full list of all courses.
 * Used by the /courses listing page.
 *
 * @returns {Promise<Array>} All course objects
 */
export async function getCourses() {
  // Return a serializable copy — strip nothing (no sensitive fields in course data)
  return COURSES;
}

/**
 * Returns a single course by its ID.
 * Used by the /courses/[id] detail page.
 *
 * @param {string} courseId
 * @returns {Promise<Object|null>} Course object or null if not found
 */
export async function getCourseById(courseId) {
  if (!courseId) return null;
  return COURSES.find((c) => c.id === courseId) ?? null;
}

/**
 * Auth-gated course explorer.
 * Checks for the presence of a Firebase auth token cookie before returning courses.
 * If no auth token is detected, signals the caller to redirect to /login.
 *
 * Note: Since this app uses Firebase client-side auth, server-side auth verification
 * requires Firebase Admin SDK. Without it, this action uses a lightweight cookie
 * presence check as a first-layer guard. The (app) layout enforces the definitive
 * auth boundary for all /courses routes.
 *
 * @returns {Promise<{authenticated: boolean, courses?: Array, redirect?: string}>}
 */
export async function exploreCourses() {
  // Firebase stores auth tokens in cookies starting with "firebase:authUser"
  // Check for any Firebase-related cookie as a lightweight guard
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  const hasAuthCookie = allCookies.some(
    (c) =>
      c.name.startsWith("firebase:authUser") ||
      c.name === "__session" ||
      c.name === "token"
  );

  if (!hasAuthCookie) {
    return { authenticated: false, redirect: "/login" };
  }

  return { authenticated: true, courses: COURSES };
}
