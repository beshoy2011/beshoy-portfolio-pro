"use client";

import type { ActivityItem } from "@/lib/github-dashboard";
import { motion, useReducedMotion } from "framer-motion";
import { Radio } from "lucide-react";
import { useMemo } from "react";

type Props = {
  items: ActivityItem[];
};

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return iso;
  }
}

export function GithubActivityFeed({ items }: Props) {
  const reduce = useReducedMotion();
  const list = useMemo(() => items.slice(0, 10), [items]);
  if (!list.length) return null;

  return (
    <motion.div
      className="rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-white/[0.025] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md sm:p-6"
      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0.15 : 0.5 }}
    >
      <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/40">Live feed</p>
      <h3 className="font-display mt-1 text-lg font-semibold text-white sm:text-xl">Recent activity</h3>
      <p className="mt-1 text-xs text-white/45">Public events and repository updates.</p>

      <ul className="mt-5 space-y-0 divide-y divide-white/[0.06]">
        {list.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: reduce ? 0 : 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: reduce ? 0 : i * 0.035 }}
            className="flex gap-3 py-3.5 first:pt-0 last:pb-0"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--accent)]">
              <Radio className="h-3.5 w-3.5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-medium text-white/90">{item.repoName}</span>
                <span className="text-xs font-medium uppercase tracking-wide text-[var(--accent-2)]">{item.action}</span>
              </div>
              <p className="mt-0.5 text-[0.65rem] text-white/40">{formatTime(item.timestamp)}</p>
              {item.detail ? (
                <p className="mt-1 line-clamp-2 text-sm leading-snug text-white/55">{item.detail}</p>
              ) : null}
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
