"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  visionAcademyRecordTitle,
  visionCoreLead,
  visionCoreTitle,
  visionHeadline,
  visionIntro,
  visionMissionBody,
  visionMissionTitle,
  visionUniversities,
  visionWhyBody,
  visionWhyTitle,
} from "@/lib/content";
import { sectionHallLabel } from "@/lib/section-halls";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

export function VisionSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[52%] z-0 opacity-[0.12] md:top-[48%] md:opacity-[0.18]"
        aria-hidden
      >
        <svg className="h-full w-full" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="visConstGold" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#c9a962" stopOpacity="0.45" />
              <stop offset="1" stopColor="#a51c30" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <path
            d="M120 260 L420 120 L780 200 L1080 80"
            stroke="url(#visConstGold)"
            strokeWidth="0.6"
            strokeDasharray="5 8"
            opacity="0.55"
          />
          <path d="M420 120 L780 200" stroke="url(#visConstGold)" strokeWidth="0.45" opacity="0.4" />
          <path d="M780 200 L1080 80" stroke="url(#visConstGold)" strokeWidth="0.45" opacity="0.35" />
          <g opacity="0.85">
            <path d="M120 248 L140 248 L130 228 Z" stroke="url(#visConstGold)" strokeWidth="0.5" fill="rgba(10,8,7,0.25)" />
            <rect x="400" y="104" width="40" height="32" rx="3" stroke="url(#visConstGold)" strokeWidth="0.45" fill="rgba(10,8,7,0.2)" />
            <circle cx="780" cy="200" r="14" stroke="url(#visConstGold)" strokeWidth="0.5" fill="rgba(10,8,7,0.22)" />
            <path d="M1060 64 L1100 64 L1080 96 Z" stroke="url(#visConstGold)" strokeWidth="0.5" fill="rgba(10,8,7,0.22)" />
          </g>
        </svg>
      </div>
      <div
        className="pointer-events-none absolute right-[max(-8%,-4rem)] top-24 z-[1] hidden h-[min(52vh,420px)] w-[min(48vw,380px)] opacity-[0.14] lg:block"
        aria-hidden
      >
        <svg viewBox="0 0 320 320" className="h-full w-full" fill="none">
          <motion.path
            d="M40 220 Q160 40 280 100"
            stroke="url(#visGold)"
            strokeWidth="0.5"
            strokeDasharray="4 6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduce ? 0 : 1.6, ease: easeOrganic }}
          />
          <motion.path
            d="M60 80 L200 200 L260 60"
            stroke="url(#visGold)"
            strokeWidth="0.4"
            opacity="0.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.15, ease: easeOrganic }}
          />
          {[
            [48, 210],
            [160, 36],
            [276, 98],
            [200, 198],
            [258, 58],
          ].map(([cx, cy], i) => (
            <motion.circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="2.2"
              fill="url(#visNode)"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : 0.2 + i * 0.08, duration: 0.45, ease: easeOrganic }}
            />
          ))}
          <defs>
            <linearGradient id="visGold" x1="0" y1="0" x2="320" y2="320">
              <stop stopColor="#c9a962" stopOpacity="0.5" />
              <stop offset="1" stopColor="#a51c30" stopOpacity="0.25" />
            </linearGradient>
            <radialGradient id="visNode" cx="50%" cy="50%" r="50%">
              <stop stopColor="#f6f1e6" stopOpacity="0.9" />
              <stop offset="1" stopColor="#c9a962" stopOpacity="0.3" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="shell-max relative z-[1] grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduce ? 0.2 : 0.62, ease: easeOrganic }}
        >
          <p className="section-hall-kicker">{sectionHallLabel.vision}</p>
          <h2
            id="vision-heading"
            className="font-display mt-2 max-w-xl text-[clamp(1.75rem,3.8vw+0.5rem,2.75rem)] font-semibold leading-[1.12] text-[var(--foreground)] sm:mt-3"
          >
            {visionHeadline}
          </h2>
        </motion.div>

        <div className="flex flex-col gap-6">
          <motion.p
            className="max-w-2xl text-pretty text-[0.9375rem] leading-[1.72] text-[color-mix(in_oklab,var(--foreground)_70%,var(--accent))] sm:text-lg sm:leading-[1.75]"
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduce ? 0.2 : 0.55, ease: easeOrganic }}
          >
            {visionIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduce ? 0.2 : 0.55, delay: reduce ? 0 : 0.04, ease: easeOrganic }}
          >
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[var(--foreground-muted)]">{visionCoreTitle}</p>
            <p className="mt-2 max-w-2xl text-pretty text-[0.9375rem] leading-[1.72] text-[color-mix(in_oklab,var(--foreground)_78%,white)] sm:text-lg sm:leading-[1.75]">
              {visionCoreLead}
            </p>

            <p className="section-hall-kicker mt-8">{visionAcademyRecordTitle}</p>
            <div className="relative mt-4 max-w-2xl pl-1">
              <div
                className="absolute left-[0.55rem] top-2 bottom-3 w-px bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_55%,transparent)] via-white/12 to-[color-mix(in_oklab,var(--accent-2)_35%,transparent)]"
                aria-hidden
              />
              <ul className="relative space-y-0">
                {visionUniversities.map((school, i) => (
                  <motion.li
                    key={school}
                    initial={{ opacity: 0, x: reduce ? 0 : -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: reduce ? 0 : 0.06 + i * 0.08, ease: easeOrganic }}
                    className="relative pb-9 pl-9 last:pb-0"
                  >
                    <span
                      className="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--accent)_42%,white_12%)] bg-[var(--background)] shadow-[0_0_18px_-4px_rgba(201,169,98,0.35)] md:shadow-[0_0_22px_-4px_rgba(201,169,98,0.42)]"
                      aria-hidden
                    >
                      <span className="h-2 w-2 rounded-full bg-[color-mix(in_oklab,var(--accent)_70%,var(--accent-2))]" />
                    </span>
                    <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                      Entry {(i + 1).toString().padStart(2, "0")}
                    </p>
                    <p className="mt-1.5 text-pretty text-[0.9375rem] leading-snug text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))] sm:text-lg">
                      {school}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduce ? 0.2 : 0.55, delay: reduce ? 0 : 0.08, ease: easeOrganic }}
          >
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[var(--foreground-muted)]">{visionWhyTitle}</p>
            <p className="mt-2 max-w-2xl text-pretty text-[0.9375rem] leading-[1.72] text-[color-mix(in_oklab,var(--foreground)_70%,var(--accent))] sm:text-lg sm:leading-[1.75]">
              {visionWhyBody}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduce ? 0.2 : 0.55, delay: reduce ? 0 : 0.1, ease: easeOrganic }}
          >
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[var(--foreground-muted)]">{visionMissionTitle}</p>
            <p className="mt-2 max-w-2xl text-pretty text-[0.9375rem] leading-[1.72] text-[color-mix(in_oklab,var(--foreground)_70%,var(--accent))] sm:text-lg sm:leading-[1.75]">
              {visionMissionBody}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
