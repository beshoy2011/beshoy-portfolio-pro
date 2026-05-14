"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Flame, ScrollText } from "lucide-react";

const ease = [0.33, 1, 0.68, 1] as const;

/** Hall vignette: manuscript, archive seal, candle-flame motif — not a dashboard. */
export function HeroVisualCollage() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full" aria-hidden>
      <div className="relative mx-auto aspect-[4/3] max-h-[min(52vw,280px)] sm:max-h-[min(44vw,320px)] md:max-h-[min(36vh,340px)]">
        <motion.div
          className="pointer-events-none absolute inset-[6%] rounded-[2rem] border border-[color-mix(in_oklab,var(--accent)_18%,transparent)] opacity-60"
          animate={reduce ? {} : { rotate: [0, 1.5, -1, 0] }}
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute left-[4%] top-[10%] w-[48%] rounded-2xl border border-[color-mix(in_oklab,var(--accent)_22%,white_6%)] bg-[color-mix(in_oklab,var(--background)_78%,var(--surface-walnut))] p-3 shadow-[var(--shadow-soft)] backdrop-blur-xl sm:p-4"
          initial={{ opacity: 0, y: 16, rotate: -3 }}
          animate={
            reduce
              ? { opacity: 1, y: 0, rotate: -2 }
              : { opacity: 1, y: [0, -4, 0], rotate: -2 }
          }
          transition={
            reduce
              ? { duration: 0.35, ease }
              : {
                  opacity: { duration: 0.65, ease },
                  y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 0.65, ease },
                }
          }
        >
          <div className="flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
            <ScrollText className="h-3.5 w-3.5 text-[var(--accent)]" />
            Archive folio
          </div>
          <p className="mt-2 text-left text-xs leading-relaxed text-[color-mix(in_oklab,var(--foreground)_72%,var(--accent))]">
            Sealed records of experiments, engines, and play—indexed for visitors.
          </p>
        </motion.div>

        <motion.div
          className="absolute bottom-[12%] right-[4%] w-[50%] rounded-2xl border border-[color-mix(in_oklab,var(--accent)_20%,white_5%)] bg-[color-mix(in_oklab,var(--background)_82%,white_2%)] p-3 shadow-[var(--shadow-soft)] backdrop-blur-xl sm:p-4"
          initial={{ opacity: 0, y: 18, rotate: 3 }}
          animate={
            reduce
              ? { opacity: 1, y: 0, rotate: 2 }
              : { opacity: 1, y: [0, -3, 0], rotate: 2 }
          }
          transition={
            reduce
              ? { duration: 0.35, ease }
              : {
                  opacity: { duration: 0.68, delay: 0.08, ease },
                  y: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.35 },
                  rotate: { duration: 0.68, delay: 0.08, ease },
                }
          }
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
              Reading room
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[color-mix(in_oklab,var(--accent)_25%,transparent)] bg-white/[0.04] px-2 py-0.5 text-[0.6rem] text-[color-mix(in_oklab,var(--foreground)_85%,var(--accent))]">
              <Flame className="h-3 w-3 text-[var(--accent)]" />
              Live
            </span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-[color-mix(in_oklab,var(--card-border)_90%,transparent)] bg-[color-mix(in_oklab,var(--background)_90%,black)] text-[var(--accent)]">
              <BookOpen className="h-4 w-4" />
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-[color-mix(in_oklab,var(--card-border)_90%,transparent)] bg-[color-mix(in_oklab,var(--background)_90%,black)] text-[var(--accent-2)]">
              <ScrollText className="h-4 w-4" />
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-[color-mix(in_oklab,var(--card-border)_90%,transparent)] bg-[color-mix(in_oklab,var(--background)_90%,black)] text-[color-mix(in_oklab,var(--foreground)_75%,var(--accent))]">
              <Flame className="h-4 w-4" />
            </span>
          </div>
        </motion.div>

        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-wrap justify-center gap-2 px-2">
          {(["Research", "AI", "Games", "Systems"] as const).map((b, i) => (
            <motion.span
              key={b}
              className="rounded-full border border-[color-mix(in_oklab,var(--accent)_22%,white_6%)] bg-[color-mix(in_oklab,var(--background)_72%,white_2%)] px-3 py-1.5 text-[0.68rem] font-medium text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))] shadow-[0_0_20px_-10px_rgba(201,169,98,0.25)] backdrop-blur-md sm:text-xs"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={
                reduce
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: 1, y: [0, -2, 0] }
              }
              transition={
                reduce
                  ? { delay: i * 0.04, duration: 0.35, ease }
                  : {
                      opacity: { delay: 0.12 + i * 0.05, duration: 0.45, ease },
                      scale: { delay: 0.12 + i * 0.05, duration: 0.45, ease },
                      y: { duration: 5.5 + i * 0.35, repeat: Infinity, ease: "easeInOut", delay: i * 0.18 },
                    }
              }
            >
              {b}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}
