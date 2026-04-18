"use client";

import { motion } from "framer-motion";

export function SceneMemory({
  title,
  lines,
  onNext,
}: {
  title: string;
  lines: string[];
  onNext?: () => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex min-h-[100svh] items-center px-6 py-20"
    >
      <div className="mx-auto w-full max-w-3xl space-y-6 rounded-[2rem] border border-pink-200/25 bg-white/10 p-8 text-center shadow-[0_0_70px_rgba(236,72,153,0.16)] backdrop-blur-xl sm:p-10">
        <p className="text-xs uppercase tracking-[0.45em] text-pink-100/70">
          Memory
        </p>
        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {title}
        </h2>
        <div className="space-y-3 pt-2 text-2xl leading-9 text-pink-50/90 sm:text-3xl">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {onNext ? (
          <div className="pt-4">
            <button
              type="button"
              onClick={onNext}
              className="rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-400"
            >
              ไปต่อ
            </button>
          </div>
        ) : null}
      </div>
    </motion.section>
  );
}
