"use client";

import { motion } from "framer-motion";

export function SceneEmotion({
  lines,
  onNext,
}: {
  lines: string[];
  onNext?: () => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex min-h-[100svh] items-center px-6 py-20"
    >
      <div className="mx-auto max-w-3xl space-y-4 rounded-[2rem] border border-pink-200/25 bg-white/10 p-8 text-center text-2xl leading-10 text-white shadow-[0_0_70px_rgba(236,72,153,0.16)] backdrop-blur-xl sm:text-4xl sm:leading-[3.25rem]">
        {lines.map((line) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.5 }}
          >
            {line}
          </motion.p>
        ))}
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
