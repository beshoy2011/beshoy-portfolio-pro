"use client";

import type { LanguageStat } from "@/lib/github-dashboard";
import { motion, useReducedMotion } from "framer-motion";

type Props = {
  stats: LanguageStat[];
};

export function GithubLanguagePanel({ stats }: Props) {
  const reduce = useReducedMotion();
  if (!stats.length) return null;

  return (
    <motion.div
      className="rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-white/[0.025] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md sm:p-6"
      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduce ? 0.15 : 0.5, delay: reduce ? 0 : 0.05 }}
    >
      <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/40">Analytics</p>
      <h3 className="font-display mt-1 text-lg font-semibold text-white sm:text-xl">Top languages</h3>
      <p className="mt-1 text-xs text-white/45">Aggregated from repository language bytes across your public work.</p>

      <ul className="mt-6 space-y-4">
        {stats.slice(0, 8).map((row, i) => (
          <motion.li
            key={row.language}
            initial={{ opacity: 0, x: reduce ? 0 : -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: reduce ? 0 : i * 0.04 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-white/85">
                <span className="h-2.5 w-2.5 rounded-full ring-1 ring-white/15" style={{ backgroundColor: row.color }} />
                {row.language}
              </span>
              <span className="tabular-nums text-white/50">{row.percentage}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: row.color }}
                initial={{ width: reduce ? `${row.percentage}%` : 0 }}
                whileInView={{ width: `${Math.min(100, row.percentage)}%` }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 0.65, ease: [0.33, 1, 0.68, 1] }}
              />
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
