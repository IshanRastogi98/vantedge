"use server";

// all course data lives in lib/data/courses.js — never imported client-side
import { COURSES } from "@/lib/data/courses";
import { cookies } from "next/headers";

export async function getCourses() {
  return COURSES;
}

export async function getCourseById(courseId) {
  if (!courseId) return null;
  return COURSES.find((c) => c.id === courseId) ?? null;
}

// lightweight cookie check — real auth boundary is the (app) layout
export async function exploreCourses() {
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
  console.log("hasAuthCookie", allCookies);

  return { authenticated: true, courses: COURSES };
}
