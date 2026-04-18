"use client";

import dayjs from "dayjs";
import { Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const START_DATE = dayjs("2023-05-13");

function formatRelationshipDuration() {
  const now = dayjs();
  let cursor = START_DATE;

  const years = Math.max(now.diff(cursor, "year"), 0);
  cursor = cursor.add(years, "year");

  const months = Math.max(now.diff(cursor, "month"), 0);
  cursor = cursor.add(months, "month");

  const days = Math.max(now.diff(cursor, "day"), 0);

  const parts = [
    years > 0 ? `${years} ปี` : null,
    months > 0 ? `${months} เดือน` : null,
    `${days} วัน`,
  ].filter(Boolean);

  return parts.join(" ");
}

export function YearStoryHeader({ year }: { year: string }) {
  const relationshipDuration = formatRelationshipDuration();

  return (
    <div className="fixed left-1/2 top-5 z-20 -translate-x-1/2 px-4">
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="relative overflow-hidden rounded-[28px] border border-white/15 bg-white/10 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.3)] backdrop-blur-2xl backdrop-saturate-150"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%),linear-gradient(135deg,rgba(236,72,153,0.12),rgba(255,255,255,0.02),rgba(244,114,182,0.08))]" />
        <div className="relative flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 via-fuchsia-300 to-rose-300 shadow-[0_0_30px_rgba(244,114,182,0.5)]"
          >
            <Heart className="h-5 w-5 fill-rose-950 text-rose-950" />
            <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-pink-100" />
          </motion.div>

          <div className="flex flex-col pr-1">
            <span className="text-[10px] uppercase tracking-[0.35em] text-pink-50/65">
              ตั้งแต่ {START_DATE.format("DD/MM/YYYY")}
            </span>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-white/92">
              <span className="rounded-full border border-white/15 bg-white/12 px-3 py-1 shadow-inner shadow-white/5">
                ครบกัน {relationshipDuration}
              </span>
              <span className="text-white/30">•</span>
              <span className="rounded-full border border-pink-200/20 bg-pink-200/10 px-3 py-1 text-pink-50 shadow-inner shadow-white/5">
                {year}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
