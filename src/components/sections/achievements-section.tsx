"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";
import { useState } from "react";
import type { AchievementCard } from "@/lib/content";
import { achievementCards, achievementsSectionHeading, achievementsSectionIntro } from "@/lib/content";
import { sectionHallLabel } from "@/lib/section-halls";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

export function AchievementsSection() {
  const reduce = useReducedMotion();
  const [story, setStory] = useState<AchievementCard | null>(null);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-rhythm academy-recognition-hall relative mt-2 scroll-mt-nav overflow-hidden rounded-[1.5rem] border border-[color-mix(in_oklab,var(--accent)_12%,var(--card-border))] sm:mt-4 sm:rounded-[1.75rem]"
    >
      <div
        className="academy-spotlight pointer-events-none absolute -left-[20%] top-0 h-[min(70vh,520px)] w-[min(70vw,480px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,98,0.14),transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="academy-spotlight pointer-events-none absolute -right-[15%] bottom-0 h-[min(55vh,420px)] w-[min(55vw,400px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(165,28,48,0.1),transparent_65%)] blur-3xl"
        style={{ animationDelay: "2s" }}
        aria-hidden
      />
      <div className="shell-max relative z-[1] py-2 sm:py-4">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduce ? 0.2 : 0.58, ease: easeOrganic }}
        >
          <p className="section-hall-kicker">{sectionHallLabel.achievements}</p>
          <h2
            id="achievements-heading"
            className="font-display mt-2 text-[clamp(1.65rem,3.6vw+0.5rem,2.5rem)] font-semibold text-[var(--foreground)] sm:mt-3 sm:text-4xl"
          >
            {achievementsSectionHeading}
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-[var(--foreground-muted)] sm:mt-4 sm:text-base sm:leading-[1.68] md:text-[0.9375rem]">
            {achievementsSectionIntro}
          </p>
        </motion.div>

        <ul className="achievement-cert-grid mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {achievementCards.map((card, index) => (
            <motion.li
              key={card.title}
              initial={{ opacity: 0, y: reduce ? 0 : 16, filter: reduce ? "none" : "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: reduce ? 0.2 : 0.55,
                delay: reduce ? 0 : index * 0.06,
                ease: easeOrganic,
              }}
              className={`certificate-card certificate-shine-card hall-trophy-card group relative flex flex-col overflow-hidden rounded-[1.35rem] p-6 pt-14 backdrop-blur-md sm:p-7 sm:pt-16 ${
                index === 0
                  ? "ring-1 ring-[color-mix(in_oklab,var(--accent)_35%,transparent)] shadow-[0_0_48px_-28px_rgba(201,169,98,0.18)]"
                  : "border border-[var(--card-border)]"
              }`}
            >
              <div className="hall-trophy-float pointer-events-none absolute left-1/2 top-4 flex -translate-x-1/2 justify-center sm:top-5" aria-hidden>
                <Award className="h-9 w-9 text-[color-mix(in_oklab,var(--accent)_75%,var(--accent-2))] opacity-80 drop-shadow-[0_0_18px_rgba(201,169,98,0.35)] sm:h-10 sm:w-10" strokeWidth={1.1} />
              </div>
              <motion.div
                className="pointer-events-none absolute right-5 top-5 h-11 w-11 rounded-full border border-[color-mix(in_oklab,var(--accent-2)_35%,transparent)] bg-[radial-gradient(circle_at_30%_30%,rgba(201,169,98,0.12),transparent_70%)] opacity-50"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute bottom-5 right-6 h-3 w-3 rounded-full border border-[color-mix(in_oklab,var(--accent)_40%,transparent)] bg-[color-mix(in_oklab,var(--accent-2)_25%,var(--background))] opacity-70 shadow-[0_0_0_2px_rgba(0,0,0,0.35)]"
                aria-hidden
              />
              <p className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                Certificate · {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-2 text-lg font-semibold text-[var(--foreground)] sm:text-xl">{card.title}</h3>
              <p className="mt-3 text-sm leading-[1.68] text-[color-mix(in_oklab,var(--foreground)_65%,var(--accent))] sm:text-[0.9375rem] sm:leading-[1.72]">
                {card.description}
              </p>
              <button
                type="button"
                onClick={() => setStory(card)}
                className="relative z-[3] mt-5 inline-flex min-h-10 items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--accent)_28%,var(--card-border))] bg-white/[0.04] px-4 text-xs font-semibold uppercase tracking-[0.16em] text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))] transition-colors hover:border-[color-mix(in_oklab,var(--accent)_45%,transparent)]"
              >
                Cinematic story
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {story ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-story-title"
            className="fixed inset-0 z-[140] flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: easeOrganic }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
              aria-label="Close story"
              onClick={() => setStory(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: reduce ? 1 : 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.38, ease: easeOrganic }}
              className="relative z-[1] w-full max-w-lg rounded-[var(--radius-xl)] border border-[color-mix(in_oklab,var(--accent)_22%,var(--card-border))] bg-[color-mix(in_oklab,var(--background)_94%,var(--surface-walnut))] p-6 shadow-[var(--shadow-soft)] sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-white/[0.04]">
                <Award className="h-7 w-7 text-[var(--accent)]" strokeWidth={1.2} aria-hidden />
              </div>
              <h3 id="achievement-story-title" className="font-display text-center text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                {story.title}
              </h3>
              <p className="research-ink-block mt-5 text-pretty text-sm leading-[1.75] text-[color-mix(in_oklab,var(--foreground)_78%,var(--accent))] sm:text-base">
                {story.description}
              </p>
              <p className="mt-4 text-center text-xs text-[var(--foreground-muted)]">
                Hall of recognition — framed as academy evidence, not vanity metrics.
              </p>
              <button
                type="button"
                onClick={() => setStory(null)}
                className="btn-premium-primary mt-6 w-full rounded-xl border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] py-3 text-sm font-semibold text-[var(--background)]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
