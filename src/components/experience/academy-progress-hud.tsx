"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { useAcademyProgress } from "@/components/providers/academy-progress-context";

const BADGE_LABELS: Record<string, string> = {
  archive_initiate: "Archive initiate",
  library_scribe: "Library scribe",
  atlas_walker: "Atlas walker",
  hall_witness: "Hall witness",
  path_sworn: "Path sworn",
  future_glimpse: "Future glimpse",
};

export function AcademyProgressHud() {
  const reduce = useReducedMotion();
  const { level, xpIntoLevel, xpForNextLevel, badges, xp } = useAcademyProgress();
  const [open, setOpen] = useState(false);
  const pct = useMemo(() => Math.min(100, Math.round((xpIntoLevel / xpForNextLevel) * 100)), [xpIntoLevel, xpForNextLevel]);

  return (
    <div className="pointer-events-none fixed left-1/2 top-[calc(var(--nav-h)+0.35rem)] z-[119] hidden -translate-x-1/2 md:block">
      <div className="pointer-events-auto">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex min-w-[200px] flex-col gap-1 rounded-full border border-white/[0.08] bg-[color-mix(in_oklab,var(--background)_82%,white)] px-4 py-2 text-left shadow-[var(--shadow-soft)] backdrop-blur-md transition-[border-color,box-shadow] hover:border-[color-mix(in_oklab,var(--accent)_28%,transparent)]"
          aria-expanded={open}
          aria-label={`Academy progress: level ${level}, ${xp} experience points`}
        >
          <div className="flex items-center justify-between gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--foreground-muted)]">
            <span>Academy rank</span>
            <span className="text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))]">Lv {level}</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[color-mix(in_oklab,var(--accent-2)_45%,var(--accent))] to-[var(--accent)]"
              initial={false}
              animate={{ width: `${pct}%` }}
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.33, 1, 0.68, 1] }}
            />
          </div>
          <span className="text-[0.58rem] text-[var(--foreground-muted)]">{badges.length} badge{badges.length === 1 ? "" : "s"}</span>
        </button>
        {open ? (
          <div className="mt-2 max-h-[40vh] overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_92%,black)] p-3 text-left shadow-[var(--shadow-soft)] backdrop-blur-md">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Badges</p>
            <ul className="mt-2 space-y-1.5 text-xs text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))]">
              {badges.length ? (
                badges.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                    {BADGE_LABELS[b] ?? b}
                  </li>
                ))
              ) : (
                <li className="text-[var(--foreground-muted)]">Visit chapters, the archive, and the mentor to unlock sigils.</li>
              )}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
