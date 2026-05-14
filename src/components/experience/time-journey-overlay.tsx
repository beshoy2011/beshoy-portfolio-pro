"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { type GithubReposState, useGithubRepos } from "@/components/providers/github-repos-context";
import { usePortfolioExperience } from "@/components/providers/portfolio-experience-context";
import { achievementCards, skillCategories } from "@/lib/content";
import { useEffect, useMemo } from "react";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

type JourneyItem = {
  id: string;
  phase: string;
  title: string;
  detail: string;
};

function buildJourneyBase(github: GithubReposState): JourneyItem[] {
  const items: JourneyItem[] = [
    {
      id: "origin",
      phase: "Origin",
      title: "Curiosity first",
      detail:
        "Started by taking things apart and rebuilding them in code—then turned that instinct into real projects across AI, games, and the web.",
    },
  ];
  achievementCards.forEach((a, i) => {
    items.push({
      id: `ac-${i}`,
      phase: "Milestone",
      title: a.title,
      detail: a.description,
    });
  });
  if (github.status === "success") {
    github.data.repos.forEach((repo) => {
      items.push({
        id: `gh-${repo.id}`,
        phase: "Repository",
        title: repo.name,
        detail: repo.description,
      });
    });
  }
  skillCategories.forEach((s, i) => {
    items.push({
      id: `sk-${i}`,
      phase: "Capability",
      title: s.label,
      detail: s.items.slice(0, 2).join(" · "),
    });
  });
  return items;
}

export function TimeJourneyOverlay() {
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const { journeyMode, toggleJourneyMode } = usePortfolioExperience();
  const github = useGithubRepos();
  const items = useMemo(() => buildJourneyBase(github), [github]);

  useEffect(() => {
    if (!journeyMode) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggleJourneyMode();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [journeyMode, toggleJourneyMode]);

  useEffect(() => {
    if (journeyMode) lenis?.stop();
    else lenis?.start();
  }, [journeyMode, lenis]);

  return (
    <AnimatePresence>
      {journeyMode ? (
        <motion.div
          key="journey"
          role="dialog"
          aria-modal="true"
          aria-label="Time journey"
          className="fixed inset-0 z-[131] flex flex-col bg-[var(--background)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.12 : 0.45, ease: easeOrganic }}
        >
          <header className="flex items-center justify-between border-b border-white/[0.08] px-4 py-4 sm:px-6">
            <div>
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-white/45">Time journey</p>
              <h2 className="font-display mt-1 text-lg font-semibold text-white sm:text-xl">Growth, in one path</h2>
            </div>
            <button
              type="button"
              onClick={toggleJourneyMode}
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 text-white/80 hover:bg-white/[0.06]"
              aria-label="Exit journey mode"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-8 sm:px-8">
            <div className="relative mx-auto max-w-lg border-l border-white/10 pl-6 sm:pl-8">
              {items.map((item, i) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: reduce ? 0 : -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: reduce ? 0.12 : 0.4, delay: reduce ? 0 : Math.min(i * 0.04, 0.35), ease: easeOrganic }}
                  className="relative pb-10 pl-2 last:pb-4"
                >
                  <span className="absolute -left-[calc(1.5rem+1px)] top-1.5 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full border border-white/20 bg-[var(--background)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  </span>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/40">{item.phase}</p>
                  <h3 className="font-display mt-1 text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{item.detail}</p>
                </motion.article>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-lg text-center text-xs text-white/40">
              Hidden mode — press Escape or close to return to the main portfolio.
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
