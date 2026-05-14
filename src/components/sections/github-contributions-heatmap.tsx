"use client";

import type { GithubDashboardPayload } from "@/lib/github-dashboard";
import { motion, useReducedMotion } from "framer-motion";

const LEVEL_BG: Record<number, string> = {
  0: "rgba(22,27,34,0.85)",
  1: "rgba(14,68,41,0.95)",
  2: "rgba(0,109,50,0.95)",
  3: "rgba(38,166,65,0.95)",
  4: "rgba(57,211,83,0.95)",
};

type Props = {
  contributions: NonNullable<GithubDashboardPayload["contributions"]>;
};

export function GithubContributionsHeatmap({ contributions }: Props) {
  const reduce = useReducedMotion();
  const { weeks, year } = contributions;

  return (
    <motion.div
      className="rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-white/[0.025] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md sm:p-6"
      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduce ? 0.15 : 0.5 }}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/40">Activity</p>
          <h3 className="font-display mt-1 text-lg font-semibold text-white sm:text-xl">Contributions</h3>
          <p className="mt-1 text-xs text-white/45">{year} · public GitHub graph</p>
        </div>
        <div className="flex items-center gap-1.5 text-[0.65rem] text-white/40">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lv) => (
            <span key={lv} className="h-3 w-3 rounded-sm" style={{ background: LEVEL_BG[lv] }} aria-hidden />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch]">
        <motion.div
          className="inline-flex min-w-max gap-[3px] py-0.5"
          role="img"
          aria-label={`GitHub contributions for ${year}`}
          initial={reduce ? {} : { clipPath: "inset(0 12% 0 0)" }}
          whileInView={reduce ? {} : { clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduce ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {weeks.map((col, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {col.map((cell, di) => {
                if (!cell) {
                  return <span key={`e-${wi}-${di}`} className="h-[10px] w-[10px] rounded-sm bg-white/[0.04]" aria-hidden />;
                }
                const lv = Math.min(4, Math.max(0, cell.level));
                const title = `${cell.date}: ${cell.count} contribution${cell.count === 1 ? "" : "s"}`;
                return (
                  <span
                    key={cell.date}
                    title={title}
                    className="h-[10px] w-[10px] shrink-0 rounded-sm ring-1 ring-white/[0.06] transition-transform hover:scale-125 hover:ring-white/20"
                    style={{ background: LEVEL_BG[lv] }}
                  />
                );
              })}
            </div>
          ))}
        </motion.div>
      </div>
      <p className="mt-3 text-[0.65rem] text-white/35">Source: public contribution data · scroll on mobile</p>
    </motion.div>
  );
}
