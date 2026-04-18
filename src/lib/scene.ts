export type SceneId = "intro" | "timeline" | "memories" | "gift";

export type StoryScene = {
  id: SceneId;
  title: string;
  subtitle: string;
  eyebrow: string;
  accent: string;
  next?: SceneId;
};

export const storyScenes: StoryScene[] = [
  {
    id: "intro",
    title: "A story that keeps growing",
    subtitle: "A cinematic anniversary website for every year you share together.",
    eyebrow: "Chapter 01",
    accent: "from-pink-500 via-rose-400 to-amber-300",
    next: "timeline",
  },
  {
    id: "timeline",
    title: "Every year becomes a memory",
    subtitle: "Add milestones, moments, photos, and letters in a single place.",
    eyebrow: "Chapter 02",
    accent: "from-violet-500 via-fuchsia-400 to-pink-300",
    next: "memories",
  },
  {
    id: "memories",
    title: "The years you will never forget",
    subtitle: "Scroll through emotional scenes with soft transitions and reveal moments.",
    eyebrow: "Chapter 03",
    accent: "from-sky-500 via-cyan-300 to-emerald-300",
    next: "gift",
  },
  {
    id: "gift",
    title: "A hidden gift, waiting to be opened",
    subtitle: "The ending becomes the beginning of a new memory.",
    eyebrow: "Finale",
    accent: "from-amber-400 via-orange-300 to-pink-400",
  },
];
