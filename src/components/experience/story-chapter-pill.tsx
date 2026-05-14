"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useActiveSection } from "@/components/providers/active-section-context";

/** Scroll “chapters” — narrative labels aligned to each scene. */
const chapters: Record<string, { label: string; sub: string }> = {
  home: { label: "Prologue", sub: "The entrance" },
  about: { label: "Chapter I", sub: "Library of identity" },
  atlas: { label: "Chapter II", sub: "Scholar’s atlas" },
  vision: { label: "Chapter III", sub: "Constellation hall" },
  competitions: { label: "Chapter IV", sub: "Merit & mission" },
  achievements: { label: "Chapter V", sub: "Hall of recognition" },
  skills: { label: "Chapter VI", sub: "Collegiate wing" },
  projects: { label: "Chapter VII", sub: "Innovation archive" },
  github: { label: "Chapter VIII", sub: "Open library" },
  contact: { label: "Finale", sub: "Communication chamber" },
};

export function StoryChapterPill() {
  const reduce = useReducedMotion();
  const activeId = useActiveSection();
  const key = activeId && chapters[activeId] ? activeId : "home";
  const chapter = chapters[key] ?? chapters.home;

  return (
    <div className="pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-[115] hidden -translate-x-1/2 md:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={chapter.sub}
          initial={{ opacity: 0, y: reduce ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : 4 }}
          transition={{ duration: reduce ? 0.12 : 0.38, ease: [0.33, 1, 0.68, 1] }}
          className="rounded-full border border-white/[0.08] bg-[color-mix(in_oklab,var(--background)_78%,white)] px-4 py-2 text-center shadow-[var(--shadow-soft)] backdrop-blur-md"
        >
          <p className="text-[0.6rem] font-medium uppercase tracking-[0.28em] text-white/45">{chapter.label}</p>
          <p className="text-xs font-semibold text-white/85">{chapter.sub}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
