"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";

const COUNTDOWN_START = 3;
const COUNTDOWN_STEP_MS = 900;
const IMAGE_STAGES = [
  { scale: "scale-[0.22]", opacity: "opacity-0" },
  { scale: "scale-[0.38]", opacity: "opacity-55" },
  { scale: "scale-[0.62]", opacity: "opacity-85" },
  { scale: "scale-100", opacity: "opacity-100" },
];

export function SceneGiftReveal({
  title,
  text,
  image,
}: {
  title: string;
  text: string;
  image?: string;
}) {
  const [countdown, setCountdown] = useState(COUNTDOWN_START);
  const [revealed, setRevealed] = useState(false);
  const [imageStage, setImageStage] = useState(0);

  useEffect(() => {
    const countdownTimers = Array.from(
      { length: COUNTDOWN_START },
      (_, index) =>
        window.setTimeout(
          () => {
            const nextValue = COUNTDOWN_START - index - 1;
            setCountdown(nextValue);

            if (nextValue === 0) {
              setRevealed(true);
            }
          },
          COUNTDOWN_STEP_MS * (index + 1),
        ),
    );

    const imageTimers = [
      window.setTimeout(
        () => setImageStage(1),
        COUNTDOWN_STEP_MS * COUNTDOWN_START + 180,
      ),
      window.setTimeout(
        () => setImageStage(2),
        COUNTDOWN_STEP_MS * COUNTDOWN_START + 520,
      ),
      window.setTimeout(
        () => setImageStage(3),
        COUNTDOWN_STEP_MS * COUNTDOWN_START + 920,
      ),
    ];

    return () =>
      [...countdownTimers, ...imageTimers].forEach((timer) =>
        window.clearTimeout(timer),
      );
  }, []);

  const pulseRing = useMemo(
    () =>
      revealed
        ? "shadow-[0_0_0_0_rgba(244,114,182,0.0)]"
        : "shadow-[0_0_80px_rgba(236,72,153,0.16)]",
    [revealed],
  );

  const imageSizeClass =
    IMAGE_STAGES[imageStage] ?? IMAGE_STAGES[IMAGE_STAGES.length - 1];

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7 }}
      className="relative flex min-h-[100svh] items-center px-6 py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.16),transparent_34%),radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_52%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          revealed ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0.98 }
        }
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
        className={`relative mx-auto w-full max-w-3xl overflow-hidden rounded-[2.25rem] border border-pink-200/25 bg-white/10 p-6 text-center backdrop-blur-2xl sm:p-8 ${pulseRing}`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),transparent_25%,rgba(255,255,255,0.04)_55%,transparent_80%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.14),transparent_30%)]" />

        <div className="relative">
          <div className="mx-auto mb-6 flex items-center justify-center gap-3 text-pink-100/80">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs uppercase tracking-[0.45em]">
              Final reveal
            </span>
            <Sparkles className="h-4 w-4" />
          </div>

          <motion.div
            key={countdown}
            initial={{ opacity: 0, scale: 0.72, y: 8 }}
            animate={{ opacity: revealed ? 0 : 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.72, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl font-semibold text-white shadow-[0_0_30px_rgba(244,114,182,0.3)] ${
              revealed ? "pointer-events-none opacity-0" : ""
            }`}
          >
            {countdown === 0 ? (
              <Gift className="h-9 w-9 text-pink-100" />
            ) : (
              countdown
            )}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 8 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-6xl"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0.4 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-4 max-w-2xl text-base text-pink-50/78 sm:text-lg"
          >
            {text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.25, y: 24 }}
            animate={
              revealed
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.25, y: 24 }
            }
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="mt-7 flex justify-center"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-pink-200/20 bg-white/5 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
              <motion.img
                src={image}
                alt={title}
                className={`mx-auto max-h-[360px] w-auto rounded-[1rem] object-contain transition-all duration-700 ${imageSizeClass}`}
              />
            </div>
          </motion.div>

          <motion.div
            animate={revealed ? { opacity: 1 } : { opacity: 0.5 }}
            transition={{ duration: 0.5 }}
            className="mt-5 text-xs uppercase tracking-[0.35em] text-pink-50/55"
          >
            {revealed ? "ของขวัญถูกเปิดแล้ว" : "กำลังเปิดของขวัญ..."}
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
