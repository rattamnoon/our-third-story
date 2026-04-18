"use client";

import { create } from "zustand";
import { storySteps } from "@/data/story";

type SceneStore = {
  activeStep: number;
  answers: Record<number, string>;
  setActiveStep: (step: number) => void;
  setAnswer: (stepIndex: number, answer: string) => void;
  resetAnswers: () => void;
};

export const useSceneStore = create<SceneStore>((set) => ({
  activeStep: 0,
  answers: {},
  setActiveStep: (step) =>
    set({ activeStep: Math.max(0, Math.min(step, storySteps.length - 1)) }),
  setAnswer: (stepIndex, answer) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [stepIndex]: answer,
      },
    })),
  resetAnswers: () => set({ answers: {} }),
}));
