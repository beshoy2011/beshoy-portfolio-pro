"use client";

import { motion, useReducedMotion } from "framer-motion";
import { aboutHeadline, aboutParagraphs, aboutStats } from "@/lib/content";
import { sectionHallLabel } from "@/lib/section-halls";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

function linesFromProse(text: string): string[] {
  const chunks = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return chunks.length ? chunks : [text];
}

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-rhythm about-scene-parchment relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div className="shell-max relative z-[1] grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduce ? 0.2 : 0.62, ease: easeOrganic }}
        >
          <p className="section-hall-kicker">{sectionHallLabel.about}</p>
          <h2
            id="about-heading"
            className="font-display mt-2 max-w-xl text-[clamp(1.75rem,3.8vw+0.5rem,2.75rem)] font-semibold leading-[1.12] text-[var(--foreground)] sm:mt-3"
          >
            {aboutHeadline}
          </h2>
        </motion.div>

        <motion.div
          className="relative rounded-[1.35rem] border border-[color-mix(in_oklab,var(--accent)_14%,transparent)] bg-[color-mix(in_oklab,var(--background)_88%,var(--surface-walnut))] p-6 shadow-[var(--shadow-soft)] sm:p-8"
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduce ? 0.2 : 0.55, ease: easeOrganic }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-[1.35rem] opacity-[0.35]"
            style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 3px,
                rgba(0,0,0,0.04) 3px,
                rgba(0,0,0,0.04) 4px
              )`,
            }}
            aria-hidden
          />
          <div className="relative flex flex-col gap-6">
            {aboutParagraphs.flatMap((para, pi) =>
              linesFromProse(para).map((line, li) => (
                <motion.p
                  key={`${pi}-${li}`}
                  className="max-w-2xl text-pretty text-[0.9375rem] leading-[1.72] text-[color-mix(in_oklab,var(--foreground)_78%,var(--accent))] sm:text-lg sm:leading-[1.75]"
                  initial={{ opacity: 0, y: reduce ? 0 : 10, filter: reduce ? "none" : "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{
                    duration: reduce ? 0.2 : 0.52,
                    delay: reduce ? 0 : pi * 0.12 + li * 0.07,
                    ease: easeOrganic,
                  }}
                >
                  {line}
                </motion.p>
              )),
            )}
          </div>
        </motion.div>

        <motion.ul
          className="col-span-full mt-4 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4"
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduce ? 0.2 : 0.58, ease: easeOrganic }}
        >
          {aboutStats.map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : i * 0.06, ease: easeOrganic }}
              className="rounded-2xl border border-[color-mix(in_oklab,var(--accent)_16%,transparent)] bg-[color-mix(in_oklab,var(--background)_85%,var(--surface-walnut))] p-5 shadow-[0_1px_0_rgba(255,248,230,0.04)_inset] backdrop-blur-md"
            >
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">{s.label}</p>
              <p className="font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">{s.value}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
