"use client";

import { useEffect, useMemo, useRef } from "react";
import { z } from "zod";
import { LenisProvider } from "@/components/LenisProvider";
import {
  SceneEmotion,
  SceneFakeEnd,
  SceneGiftReveal,
  SceneIntro,
  SceneMemory,
  SceneQuestion,
} from "@/components/scenes";
import { getYearStoryConfig, isSupportedStoryYear } from "@/data/story";
import { YearStoryHeader } from "@/components/YearStoryHeader";
import { YearStoryStepSidebar } from "@/components/YearStoryStepSidebar";
import { useSceneStore } from "@/store/scene-store";

const answeredQuestionSchema = z.object({
  answer: z.string().min(1),
});

export function YearStoryClient({ year }: { year: string }) {
  const activeStep = useSceneStore((state) => state.activeStep);
  const answers = useSceneStore((state) => state.answers);
  const setActiveStep = useSceneStore((state) => state.setActiveStep);
  const setAnswer = useSceneStore((state) => state.setAnswer);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const scrollTimer = useRef<number | null>(null);

  const story = useMemo(
    () => getYearStoryConfig(isSupportedStoryYear(year) ? year : "2026"),
    [year],
  );
  const { steps } = story;
  const currentStep = steps[activeStep];

  const canAdvance = useMemo(() => {
    if (currentStep.type !== "question") return true;
    return answeredQuestionSchema.safeParse({ answer: answers[activeStep] })
      .success;
  }, [activeStep, answers, currentStep.type]);

  useEffect(() => {
    const shouldLockScroll = currentStep.type === "question" && !canAdvance;

    if (!shouldLockScroll) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [canAdvance, currentStep.type]);

  useEffect(() => {
    return () => {
      if (scrollTimer.current) {
        window.clearTimeout(scrollTimer.current);
      }
    };
  }, []);

  const scrollToStep = (stepIndex: number) => {
    const target = sectionRefs.current[stepIndex];
    if (!target) return;

    window.dispatchEvent(
      new CustomEvent("lenis-scroll-to", {
        detail: {
          target,
          offset: -24,
        },
      }),
    );
  };

  const goNext = () => {
    if (!canAdvance) return;

    const nextStep = Math.min(activeStep + 1, steps.length - 1);
    scrollToStep(nextStep);

    if (scrollTimer.current) {
      window.clearTimeout(scrollTimer.current);
    }

    scrollTimer.current = window.setTimeout(() => {
      setActiveStep(nextStep, steps.length - 1);
    }, 520);
  };

  const isDebugMode = process.env.NODE_ENV !== "production";

  return (
    <LenisProvider>
      <main className="relative min-h-screen bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.45),transparent_32%),radial-gradient(circle_at_bottom,rgba(244,114,182,0.18),transparent_28%),linear-gradient(180deg,#4c0519_0%,#831843_36%,#be185d_68%,#1f1024_100%)] text-white">
        <div className="fixed inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_35%,rgba(255,255,255,0.04)_65%,transparent)] pointer-events-none" />
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_55%)] pointer-events-none" />
        <YearStoryHeader year={year} />

        <div className="relative z-10">
          {isDebugMode ? (
            <YearStoryStepSidebar
              steps={steps}
              activeStep={activeStep}
              onStepSelect={scrollToStep}
            />
          ) : null}

          {steps.map((step, index) => {
            const isActive = index === activeStep;
            const isPast = index < activeStep;

            return (
              <section
                key={`${step.type}-${index}`}
                ref={(node) => {
                  sectionRefs.current[index] = node;
                }}
                className="min-h-screen"
              >
                <div
                  className={`transition-all duration-700 ease-out ${
                    isActive
                      ? "opacity-100 blur-0"
                      : isPast
                        ? "opacity-0 pointer-events-none blur-sm"
                        : "opacity-0 pointer-events-none blur-sm"
                  }`}
                >
                  {step.type === "intro" ? (
                    <SceneIntro
                      text={step.text}
                      button={step.button}
                      onNext={goNext}
                    />
                  ) : null}

                  {step.type === "question" ? (
                    <SceneQuestion
                      question={step.question}
                      answers={step.answers}
                      hint={step.hint}
                      selectedAnswer={answers[index]}
                      onAnswer={(answer) => {
                        const parsed = answeredQuestionSchema.safeParse({
                          answer,
                        });
                        if (!parsed.success) return;

                        setAnswer(index, parsed.data.answer);
                      }}
                      onSubmit={goNext}
                      canSubmit={canAdvance}
                    />
                  ) : null}

                  {step.type === "memory" ? (
                    <SceneMemory
                      title={step.title}
                      lines={step.lines}
                      onNext={goNext}
                    />
                  ) : null}

                  {step.type === "emotion" ? (
                    <SceneEmotion lines={step.lines} onNext={goNext} />
                  ) : null}

                  {step.type === "fake_end" ? (
                    <SceneFakeEnd text={step.text} onNext={goNext} />
                  ) : null}

                  {step.type === "gift" ? (
                    <SceneGiftReveal
                      key={`${year}-${index}-${step.type}`}
                      title={step.title}
                      text={step.text}
                      image={step.image}
                    />
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </LenisProvider>
  );
}
