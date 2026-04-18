"use client";

import { motion } from "framer-motion";

export function SceneQuestion({
  question,
  answers,
  hint,
  selectedAnswer,
  onAnswer,
  onSubmit,
  canSubmit = false,
}: {
  question: string;
  answers: string[];
  hint?: string;
  selectedAnswer?: string;
  onAnswer?: (answer: string) => void;
  onSubmit?: () => void;
  canSubmit?: boolean;
}) {
  const selected = selectedAnswer ?? null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex min-h-[100svh] items-center px-6 py-20"
    >
      <div className="mx-auto w-full max-w-3xl space-y-8 rounded-[2rem] border border-pink-300/35 bg-white/10 p-6 shadow-[0_0_80px_rgba(236,72,153,0.2)] backdrop-blur-xl sm:p-8">
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.45em] text-pink-100/70">
            Question
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            {question}
          </h2>
          {hint ? <p className="text-sm text-pink-50/70">{hint}</p> : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {answers.map((answer) => {
            const isActive = selected === answer;

            return (
              <button
                key={answer}
                type="button"
                onClick={() => onAnswer?.(answer)}
                className={`rounded-[1.5rem] border px-5 py-4 text-center text-lg backdrop-blur transition duration-200 ${
                  isActive
                    ? "border-pink-200 bg-pink-400 text-white shadow-lg shadow-pink-500/30"
                    : "border-pink-200/20 bg-white/10 text-white/90 hover:border-pink-200/50 hover:bg-pink-200/20"
                }`}
              >
                {answer}
              </button>
            );
          })}
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            disabled={!canSubmit || !selected}
            onClick={onSubmit}
            className="rounded-full bg-pink-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/40 transition hover:bg-pink-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ตอบแล้วไปต่อ
          </button>
        </div>
      </div>
    </motion.section>
  );
}
