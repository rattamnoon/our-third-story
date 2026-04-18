# 💖 Anniversary Interactive Website --- Master Plan

Version: Unified Senior Architecture + Emotional Experience Plan

Goal: - One evolving anniversary platform - Year-based memories - Apple
Keynote level storytelling - Static-first architecture (fast +
maintainable) - Add new anniversary in minutes

------------------------------------------------------------------------

## 🧠 Architecture Philosophy

Content = JSON\
Images = Public Folder\
Engine = Scene System\
Experience = Digital Love Letter

Every year becomes a **Git commit of your relationship history**.

------------------------------------------------------------------------

## 🧱 Tech Stack (Recommended Senior Setup)

### Core

-   Next.js 16 (App Router)
-   React 19
-   TypeScript
-   Panda CSS
-   Framer Motion
-   Bun Runtime
-   Cloudflare Workers Deploy

### Recommended Additions

-   Zustand → Scene Engine State
-   Motion One → Apple‑level animations
-   sharp → image optimization
-   plaiceholder → blur placeholder
-   next/font → cinematic typography
-   Playwright → anniversary regression test

------------------------------------------------------------------------

## 📁 Folder Structure (Real Production Setup)

    anniversary/
    │
    ├── app/
    │   ├── page.tsx
    │   └── memories/[year]/page.tsx
    │
    ├── components/
    │   ├── scenes/
    │   │   ├── SceneIntro.tsx
    │   │   ├── SceneQuestion.tsx
    │   │   ├── SceneMemory.tsx
    │   │   ├── SceneEmotion.tsx
    │   │   ├── SceneFakeEnd.tsx
    │   │   └── SceneGiftReveal.tsx
    │   │
    │   └── engine/
    │       ├── scene.engine.ts
    │       ├── scene.store.ts
    │       └── scene.types.ts
    │
    ├── content/years/
    │   ├── 2026.json
    │   └── 2027.json
    │
    ├── public/memories/
    │   ├── 2026/
    │   └── 2027/
    │
    └── lib/loadYear.ts

------------------------------------------------------------------------

## ❤️ Year-Based Memory System

Each anniversary = **1 JSON file**

Example Routes: - `/memories/2026` → Anniversary 3 - `/memories/2027` →
Anniversary 4

Add new anniversary: 1. Duplicate JSON 2. Add images 3. Deploy

DONE ✅

------------------------------------------------------------------------

## 📦 Example JSON Structure

``` json
{
  "year": 2026,
  "anniversary": 3,
  "title": "Happy 3rd Anniversary 💖",
  "scenes": [
    {
      "type": "intro",
      "text": "เราตั้งใจทำสิ่งนี้ให้เธอ 💖"
    },
    {
      "type": "question",
      "question": "จำได้ไหมว่าเราเจอกันครั้งแรกที่ไหน?",
      "images": ["/memories/2026/first-meet/01.jpg"]
    },
    {
      "type": "emotion",
      "lines": [
        "3 ปีที่ผ่านมา...",
        "เราหัวเราะด้วยกัน",
        "เราเหนื่อยด้วยกัน",
        "แต่เราก็เติบโตไปด้วยกัน"
      ]
    },
    {
      "type": "gift",
      "countdown": true,
      "image": "https://cdn-images.farfetch-contents.com/13/53/02/78/13530278_65121961_1000.jpg"
    }
  ]
}
```

------------------------------------------------------------------------

## 🧭 Emotional Scene Flow

**Emotion Timeline:**\
ยิ้ม → น่ารัก → คิดถึง → ซึ้ง → เงียบ → เซอร์ไพรส์

### Scene 0 --- Secret Entry

ข้อความ:\
\> เราตั้งใจทำสิ่งนี้ให้เธอ 💖

Button: เริ่มเลย

------------------------------------------------------------------------

### Scene 1 --- First Question

จำได้ไหมว่าเราเจอกันครั้งแรกที่ไหน?

------------------------------------------------------------------------

### Scene 2 --- Cute Moment

ใครงอนเก่งกว่ากัน?

------------------------------------------------------------------------

### Scene 3 --- Everyday Love

เวลาไหนที่เรามีความสุขที่สุด?

------------------------------------------------------------------------

### Scene 4 --- Deep Memory

ทริปไหนที่เธอจำได้มากที่สุด?

------------------------------------------------------------------------

### Scene 5 --- Emotional Peak

ข้อความแสดงทีละบรรทัด

------------------------------------------------------------------------

### Scene 6 --- Fake Ending

Fade to black

------------------------------------------------------------------------

### Scene 7 --- 🎁 Gift Reveal

Digital + Real world sync

------------------------------------------------------------------------

## 🍎 Apple Keynote Level Animation Plan

### Stage 1 --- Anticipation

-   Button pulse
-   Breathing background gradient

### Stage 2 --- Memory Reveal

-   Scroll-driven scenes
-   Word-by-word text animation

### Stage 3 --- Emotional Slowdown

-   Reduce motion speed
-   Silence moment

### Stage 4 --- Product Reveal

-   White background
-   Light bloom
-   Blur → Sharp reveal

------------------------------------------------------------------------

## 🧠 Scene Engine Architecture

### scene.types.ts

``` ts
export type Scene =
  | "intro"
  | "question"
  | "memory"
  | "emotion"
  | "fake_end"
  | "gift";
```

### scene.store.ts

``` ts
import { create } from "zustand";

export const useSceneStore = create((set) => ({
  index: 0,
  next: () => set((s) => ({ index: s.index + 1 })),
  go: (i:number) => set({ index: i })
}));
```

### scene.engine.ts

``` ts
export function playScene(scene, next) {
  if (scene.type === "emotion") {
    setTimeout(next, 7000);
  }
}
```

------------------------------------------------------------------------

## 📥 Dynamic Year Loader

``` ts
export async function loadYear(year:string) {
  const data = await import(`@/content/years/${year}.json`);
  return data.default;
}
```

------------------------------------------------------------------------

## 🪄 Real Gift Sync Moment (MOST IMPORTANT)

Flow:

1.  Website says:\
    \> เดี๋ยวก่อน... ยังมีอีกอย่าง

2.  Countdown 3...2...1...

3.  Screen: \> มองไปข้างหลังเธอ 👀

4.  Real gift already placed behind her.

Result: ✨ Digital + Reality merge moment.

------------------------------------------------------------------------

## 🎬 Animation Timeline

0--5s: Intro\
5--20s: Questions\
20--60s: Memories\
60--90s: Emotional build\
90--100s: Fake ending\
100--110s: Silence\
110--140s: Gift reveal

------------------------------------------------------------------------

## ⭐ Experience Goal

> A growing digital relationship timeline.

Every year: - New JSON - New memories - New emotions

**Git history = Love history 💖**
