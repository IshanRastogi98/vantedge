# VantEdge — Data Flow

> how this app works, where data lives, and how things connect

---

## 1. what is this app

VantEdge is an AI-powered DSA learning platform. users can:

- chat with an AI tutor
- track their LeetCode progress
- take courses
- follow a DSA roadmap checklist

the stack is: **Next.js 15 (App Router)** + **Firebase (Auth + Firestore)** + **Gemini AI**

---

## 2. high-level data flow

```
user action
  → client component (react state / ui)
    → server action (Next.js "use server")
      → service layer (firestore or static data)
        → firestore or in-memory data
          → response back to server action
            → component updates state
              → ui re-renders
```

one important exception: **roadmap progress** goes client → firestore directly (more on that below)

---

## 3. key modules

### auth
- handled by `lib/auth-context.jsx` wrapping the whole app
- uses firebase `onAuthStateChanged` to track login state
- exposes `useAuth()` hook everywhere
- on first login, creates a `users/{userId}` doc in firestore
- `(app)` route group layout checks auth and redirects if not logged in

### courses
- course data lives in `lib/data/courses.js` (plain js array, server-only)
- never imported client-side — only accessed through server actions in `actions/courses/courseActions.js`
- the `/courses/[id]` page is a server component that calls `getCourseById()`
- the enroll button is a tiny `"use client"` island inside that server page

### roadmap
- roadmap **content** (problem list) lives in `lib/data/roadmapData.js` — generated once from the xlsx seed script
- roadmap **progress** (which items user completed) lives in firestore under `progress/{userId}/roadmapItems`
- these two things are intentionally separate (see design decisions)

### dsa problems
- fetched from leetcode public api via `services/leetcodeService.js`
- problems are displayed per topic in `/dsa/[topic]`
- when a user solves/unsolves, it hits `services/progressService.js` which writes to firestore

### chat
- chat sessions stored in firestore under `chats/{chatId}/messages`
- messages sent to Gemini API via `services/aiService.js`
- chat history loaded per session

### analytics
- user analytics (streaks, problem counts, activity) stored in `analytics/{userId}`
- updated via `services/analyticsService.js`

---

## 4. request lifecycle — roadmap page

```
1. user visits /roadmap
2. (app) layout checks auth — redirects to /login if not signed in
3. page.jsx calls useRoadmapItems(user.uid)
4. hook calls getStaticRoadmap() — a server action
5. server action reads lib/data/roadmapData.js (no network, no db)
6. hook gets back the full item list
7. hook then calls getUserCompletedItems(userId) — directly from the browser
8. browser → firestore: reads progress/{userId}/roadmapItems
9. firestore returns completed item ids
10. hook merges: static item list + completed map → enriched items
11. per-topic stats and overall % are computed in useMemo (no extra calls)
12. ui renders accordion with completion state
```

when user checks a problem:

```
1. user clicks checkbox
2. ui flips immediately (optimistic update — no waiting)
3. toggleRoadmapItem() called client-side → firestore batch write
   - updates progress/{userId}/roadmapItems/{itemId}
   - also writes to progress/{userId}/solvedProblems/{itemId}
4. if write fails → state rolls back, toast shown
```

---

## 5. firestore schema

```
users/
  {userId}
    displayName, email, photoURL, verified, createdAt, updatedAt

progress/
  {userId}
    easyCount, mediumCount, hardCount, updatedAt

    solvedProblems/
      {problemId}
        problemId, title, difficulty, solvedAt, source

    topics/
      {topicId}
        count, completionPercentage

    roadmapItems/
      {itemId}
        isCompleted, completedAt

chats/
  {chatId}
    userId, title, createdAt, updatedAt

    messages/
      {messageId}
        role, content, timestamp

analytics/
  {userId}
    streak, lastActive, problemsThisWeek, ...
```

the `progress/{userId}/{allPaths=**}` firestore rule covers all subcollections with a single wildcard — owner-only read/write.

---

## 6. why the roadmap skips server actions for firestore

firebase client sdk on the server (inside a "use server" action) has no auth token — it runs in node.js without any browser session. so `request.auth` in firestore rules is always `null`, and writes get `permission-denied`.

the fix: 
- **static roadmap content** → server action (no firestore needed)
- **user progress** → client-side firestore call (firebase auth is active in the browser)

this also makes the rule simpler — no special server-side auth setup needed.

---

## 7. courses vs roadmap — both "server-side data"

| | courses | roadmap |
|---|---|---|
| data source | `lib/data/courses.js` (js objects) | `lib/data/roadmapData.js` (generated from xlsx) |
| accessed via | server action (`getCourseById`) | server action (`getStaticRoadmap`) |
| user state | none (coming soon) | firestore `roadmapItems` |
| who generates | hardcoded by dev | `node scripts/seedRoadmap.mjs` |

---

## 8. error handling

- server actions always return `{ success, data, error }` via `createResponse()`
- components check `result.success` before using data
- firestore failures throw, caught by try/catch in service, re-thrown with a user-friendly message
- optimistic updates use rollback pattern — if the write fails, state reverts and a toast is shown
- loading states handled with `useState(false)` booleans, skeleton UIs shown while loading

---

## 9. performance notes

- **roadmap**: 450+ items loaded in one shot from a static js file — fast (~0ms, in-memory). no pagination needed because it's not a db query
- **courses**: same — static data, no network
- **dsa problems**: paginated by topic, fetched from leetcode api on demand
- **memos everywhere**: `useMemo` for derived values (merged items, topic stats, grouped items, filtered items) — avoids recomputing on unrelated state changes
- **optimistic ui**: checkbox responds instantly, no loading spinner blocking the user
- **firestore reads**: progress is a single `getDocs` on the `roadmapItems` subcollection — one round trip, returns all docs at once

---

## 10. dev tooling notes

- `devLog(tag, ...args)` and `devError(tag, ...)` in `utils/helpers.js` only log in development — nothing logged in production
- `createResponse(success, data, error)` is the standard return shape for all server actions
- `slugify()` in helpers is used for making consistent firestore doc ids from topic names
- `serializeData()` strips non-serializable firebase types (timestamps, etc.) before sending across the server→client boundary
