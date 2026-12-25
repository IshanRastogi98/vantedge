# VantEdge

VantEdge is a web-based learning platform for data structures and algorithms, core computer science, and interview preparation. It combines AI mentorship, LeetCode problem discovery, roadmap tracking, course content, and personal progress analytics.

## Features

- **AI study mentor** with structured explanations, implementation guidance, edge cases, and JavaScript solutions
- **Motivation mode** for short, personalized encouragement during study sessions
- **Persistent chat history** with separate study and motivation conversations
- **LeetCode problem explorer** with topic browsing, search, difficulty filters, and problem links
- **SDE-style roadmap tracker** with topic grouping and per-problem completion
- **Progress dashboard** for solved totals and easy, medium, and hard problem counts
- **AI progress summaries** based on solved problems, streak, and topic coverage
- **30-day activity analytics** and consecutive-day streak tracking
- **Core CS courses** covering topics such as operating systems, computer architecture, DBMS, computer networks, and system design
- **Firebase authentication** with email/password and Google sign-in
- **Responsive interface** with desktop and mobile navigation plus light/dark themes

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router, React 19 |
| Styling | Tailwind CSS 4, shadcn-style UI components |
| Authentication | Firebase Authentication |
| Data | Cloud Firestore |
| AI | Vercel AI SDK with Google Gemini |
| Problem data | External LeetCode API |
| Roadmap data | Local XLSX parsing via `scripts/seedRoadmap.mjs` |
| Language | JavaScript, JSX, and CSS |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- A Firebase project
- A Google AI API key

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Firebase

Create a Firebase project, enable Authentication, and enable Cloud Firestore.

For Authentication, enable the sign-in providers used by the app:

- Email/Password
- Google

Register the local development origin in Firebase Authentication under **Authorized domains**.

Deploy the repository's `firestore.rules` so data access is restricted to the authenticated user who owns it.

### 3. Create environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
GOOGLE_GENERATIVE_AI_API_KEY=
```

The `NEXT_PUBLIC_*` values come from the Firebase web app configuration. The Google key is used by the server-side AI service.

### 4. Start the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `node scripts/seedRoadmap.mjs` | Rebuild `lib/data/roadmapData.js` from `scripts/roadmap.xlsx` |

## Application Structure

```text
app/
  (app)/                 Authenticated pages
    analytics/           Activity and streak analytics
    chat/                AI chat and conversation history
    courses/             Core CS course catalog and details
    dsa/                 LeetCode topics and problem lists
    progress/            Solved-problem and topic progress
    roadmap/             Roadmap checklist and completion tracking
  login/                 Login page
  signup/                Registration page
actions/                 Server-side data and AI operations
components/              Reusable interface components
hooks/                   React hooks
lib/                     Firebase, auth context, and static data
services/                Firebase, AI, roadmap, analytics, and LeetCode services
scripts/                 XLSX roadmap generation
firestore.rules          Firestore ownership rules
```

## Roadmap Data

The roadmap is generated from `scripts/roadmap.xlsx`. The source spreadsheet should contain a header row followed by:

- Column A: topic name
- Column B: problem title with an optional embedded link

After updating the spreadsheet, regenerate the local data:

```bash
node scripts/seedRoadmap.mjs
```

The generated file is `lib/data/roadmapData.js`. It should be committed and not edited manually.

## Security

- AI and data operations run through Next.js server actions where appropriate
- Firestore rules require authentication and limit user-owned data to its owner
- Firebase configuration values in `NEXT_PUBLIC_*` variables are client-visible; the Google AI key must remain server-side
- Never commit `.env.local`, API keys, or Firebase service account credentials
