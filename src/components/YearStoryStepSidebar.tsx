"use client";

import type { StoryStep } from "@/data/story";

const STEP_TYPE_LABELS = {
  intro: "Intro",
  question: "Question",
  memory: "Memory",
  emotion: "Emotion",
  fake_end: "Fake End",
  gift: "Gift",
} as const;

type YearStoryStepSidebarProps = {
  steps: StoryStep[];
  activeStep: number;
  onStepSelect: (stepIndex: number) => void;
};

export function YearStoryStepSidebar({
  steps,
  activeStep,
  onStepSelect,
}: YearStoryStepSidebarProps) {
  return (
    <aside className="fixed left-4 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
      <div className="rounded-[1.5rem] border border-white/15 bg-black/20 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.2)] backdrop-blur-xl">
        <div className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-pink-100/65">
          Step
        </div>

        <div className="flex max-h-[70vh] flex-col gap-2 overflow-y-auto pr-1">
          {steps.map((step, index) => {
            const isActive = index === activeStep;
            const isPast = index < activeStep;
            const label = STEP_TYPE_LABELS[step.type];

            return (
              <button
                key={`${step.type}-${index}`}
                type="button"
                onClick={() => onStepSelect(index)}
                className={`flex min-w-[9rem] items-center justify-between rounded-2xl border px-3 py-2 text-left text-sm transition-all duration-300 ${
                  isActive
                    ? "border-pink-200/50 bg-pink-500/25 text-white shadow-[0_0_0_1px_rgba(251,207,232,0.18)]"
                    : isPast
                      ? "border-white/10 bg-white/5 text-pink-50/65 hover:bg-white/10 hover:text-white"
                      : "border-white/10 bg-black/10 text-white/55 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="font-medium">{label}</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/45">
                  {index + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
