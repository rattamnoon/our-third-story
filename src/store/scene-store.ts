"use client";

import { create } from "zustand";

type SceneStore = {
  activeStep: number;
  answers: Record<number, string>;
  setActiveStep: (step: number, maxStep?: number) => void;
  setAnswer: (stepIndex: number, answer: string) => void;
  resetAnswers: () => void;
};

export const useSceneStore = create<SceneStore>((set) => ({
  activeStep: 0,
  answers: {},
  setActiveStep: (step, maxStep = Number.POSITIVE_INFINITY) =>
    set({ activeStep: Math.max(0, Math.min(step, maxStep)) }),
  setAnswer: (stepIndex, answer) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [stepIndex]: answer,
      },
    })),
  resetAnswers: () => set({ answers: {} }),
}));
