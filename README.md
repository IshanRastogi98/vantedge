# 🚀 VantEdge AI – AI-Powered Learning Platform

---

## ⚙️ How to Run

### 1. Open Repository/Folder in terminal

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables(optional)

Create `.env.local` file:

```env
# 🔥 Firebase Config
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# 🤖 Gemini (Vercel AI SDK)
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key
```

### 4. Run Project

```bash
npm run dev
```

---

## 📌 Overview

- AI-based platform for learning DSA
- Focus: **structured roadmap + deep understanding**
- Solves:
  - Scattered resources
  - No clear learning path
  - Lack of tracking

---

## 🎯 Goals

- Provide structured learning path
- Build strong fundamentals
- Track performance continuously
- Maintain consistency (streaks)
- Deliver personalized AI learning

---

## 🧠 Core Features

- **AI Mentor** → step-by-step explanations
- **Roadmap** → topic-wise progression
- **Progress Tracking** → easy/medium/hard stats
- **Analytics** → streak + activity
- **Chat System** → stored conversations
- **Topic Mastery** → completion percentage

---

## 🏗️ Architecture

### 🔹 High-Level Flow

```
User → Frontend → AI → Backend → Firestore → Response
```

---

### 🔹 Frontend

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- shadcn/ui components

**Role:**

- UI rendering
- Server & client components
- User interaction

---

### 🔹 Backend

- Firebase Firestore
- Firebase Auth

**Role:**

- Data storage
- Authentication
- Secure access

---

### 🔹 AI Layer

- LLM APIs

**Role:**

- Generate explanations
- Guide problem solving
- Personalize responses

---

## 🔁 Working Flow

1. User sends query
2. Frontend sends request
3. AI generates response
4. Backend stores data
5. Analytics updated
6. Response shown to user

---

## 🔐 Security

- User-specific data access
- Firestore rules
- Input validation

---

## 📊 Tech Stack

| Layer    | Technology                       |
| -------- | -------------------------------- |
| Frontend | Next.js 16 + React 19 + Tailwind |
| UI       | shadcn/ui + lucide-react         |
| Backend  | Firebase Auth + Firestore        |
| Database | Firestore                        |
| AI       | Gemini (Vercel AI SDK)           |

---
