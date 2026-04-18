"use client";

import { motion } from "framer-motion";

export function SceneIntro({
  text,
  button,
  onNext,
}: {
  text: string;
  button: string;
  onNext?: () => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex min-h-[100svh] flex-col items-center justify-center px-6 py-20 text-center"
    >
      <div className="space-y-6 rounded-[2.25rem] border border-pink-200/30 bg-white/10 px-8 py-10 shadow-[0_0_80px_rgba(236,72,153,0.18)] backdrop-blur-xl sm:px-12 sm:py-14">
        <p className="text-xs uppercase tracking-[0.45em] text-pink-100/70">
          Secret entry
        </p>
        <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {text}
        </h2>
        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-pink-400"
        >
          {button}
        </button>
      </div>
    </motion.section>
  );
}
