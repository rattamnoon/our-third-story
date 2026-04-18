"use client";

import { motion } from "framer-motion";

export function SceneFakeEnd({
  text,
  onNext,
}: {
  text: string;
  onNext?: () => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7 }}
      className="flex min-h-[100svh] items-center justify-center px-6 py-20"
    >
      <div className="rounded-[2rem] border border-pink-200/25 bg-white/10 px-8 py-6 text-center text-2xl text-white shadow-[0_0_70px_rgba(236,72,153,0.16)] backdrop-blur sm:text-4xl">
        <p>{text}</p>
        {onNext ? (
          <div className="pt-6">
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
