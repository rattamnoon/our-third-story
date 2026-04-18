"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Lock, Unlock } from "lucide-react";

const IMAGE_STAGES = [
  { scale: "scale-[0.22]", opacity: "opacity-0" },
  { scale: "scale-[0.38]", opacity: "opacity-55" },
  { scale: "scale-[0.62]", opacity: "opacity-85" },
  { scale: "scale-100", opacity: "opacity-100" },
];
const GIFT_PASSWORD = "baby";

export function SceneGiftReveal({
  title,
  text,
  image,
}: {
  title: string;
  text: string;
  image?: string;
}) {
  const [password, setPassword] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [imageStage, setImageStage] = useState(0);
  const [error, setError] = useState(false);

  const handleUnlock = () => {
    if (password.trim().toLowerCase() !== GIFT_PASSWORD) {
      setError(true);
      return;
    }

    setError(false);
    setRevealed(true);
    setImageStage(0);

    window.setTimeout(() => setImageStage(1), 180);
    window.setTimeout(() => setImageStage(2), 520);
    window.setTimeout(() => setImageStage(3), 920);
  };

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
            initial={{ opacity: 0, y: 16 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.55, y: 8 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-6xl"
          >
            {title}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-base text-pink-50/78 sm:text-lg"
          >
            {text}
          </motion.p>

          {!revealed ? (
            <div className="mx-auto mt-7 max-w-md rounded-[1.5rem] border border-pink-200/20 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-center gap-2 text-pink-100/80">
                <Lock className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.35em]">
                  Enter password to open
                </span>
              </div>

              <div className="flex gap-3">
                <input
                  type="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError(false);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      handleUnlock();
                    }
                  }}
                  placeholder="Password"
                  className="h-12 flex-1 rounded-2xl border border-white/15 bg-white/10 px-4 text-white outline-none transition placeholder:text-pink-50/45 focus:border-pink-200/50 focus:bg-white/15"
                />
                <button
                  type="button"
                  onClick={handleUnlock}
                  className="inline-flex h-12 items-center gap-2 rounded-2xl bg-pink-500 px-5 font-medium text-white transition hover:bg-pink-400"
                >
                  <Unlock className="h-4 w-4" />
                  Open
                </button>
              </div>

              <motion.div
                animate={{ opacity: error ? 1 : 0 }}
                className="mt-3 text-sm text-rose-200"
              >
                Password ไม่ถูกต้อง
              </motion.div>
            </div>
          ) : null}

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
            {revealed ? "ของขวัญถูกเปิดแล้ว" : "ล็อกของขวัญไว้ก่อน"}
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
