"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GithubIcon } from "@/components/icons/brand-icons";
import { githubSectionBody, githubSectionTitle } from "@/lib/content";
import { sectionHallLabel } from "@/lib/section-halls";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

export function GithubSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div className="shell-max">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[color-mix(in_oklab,var(--accent-bronze)_35%,var(--card-border))] bg-[color-mix(in_oklab,var(--surface-walnut)_55%,var(--background))] p-8 shadow-[inset_0_1px_0_rgba(255,248,230,0.04)] sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute right-[8%] top-[18%] hidden h-24 w-8 rotate-6 rounded-sm border border-[color-mix(in_oklab,var(--accent)_25%,transparent)] bg-gradient-to-b from-[#2a1810] via-[#1a0f0a] to-[#0f0805] opacity-70 shadow-lg md:block" aria-hidden />
          <div className="pointer-events-none absolute right-[12%] top-[22%] hidden h-20 w-7 -rotate-3 rounded-sm border border-[color-mix(in_oklab,var(--accent)_18%,transparent)] bg-gradient-to-b from-[#24160c] to-[#0c0805] opacity-55 shadow-md md:block" aria-hidden />
          <div className="pointer-events-none absolute right-[16%] top-[26%] hidden h-16 w-6 rotate-2 rounded-sm border border-[color-mix(in_oklab,var(--foreground-muted)_20%,transparent)] bg-gradient-to-b from-[#1c120a] to-[#080604] opacity-45 md:block" aria-hidden />
          <div
            className="pointer-events-none absolute inset-x-6 top-[22%] h-px bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--accent)_25%,transparent)] to-transparent opacity-50 sm:inset-x-10"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-6 bottom-[32%] h-px bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--accent-bronze)_40%,transparent)] to-transparent opacity-40 sm:inset-x-10"
            aria-hidden
          />
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,98,0.12),transparent_62%)] blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-24 -left-12 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(165,28,48,0.08),transparent_62%)] blur-3xl" aria-hidden />

          <motion.div
            className="relative max-w-2xl"
            initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: reduce ? 0.2 : 0.58, ease: easeOrganic }}
          >
            <p className="section-hall-kicker">{sectionHallLabel.github}</p>
            <h2
              id="github-heading"
              className="font-display mt-2 text-[clamp(1.65rem,3.6vw+0.5rem,2.5rem)] font-semibold text-[var(--foreground)] sm:mt-3 sm:text-4xl"
            >
              {githubSectionTitle}
            </h2>
            <p className="mt-4 text-sm leading-[1.68] text-[var(--foreground-muted)] sm:mt-5 sm:text-base sm:leading-[1.72] md:text-[0.9375rem]">
              {githubSectionBody}
            </p>
            <motion.div
              className="mt-8 sm:mt-10"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduce ? 0.2 : 0.5, delay: reduce ? 0 : 0.08, ease: easeOrganic }}
            >
              <Link
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="btn-premium-primary inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] px-8 text-sm font-semibold text-[var(--background)]"
              >
                <GithubIcon className="h-4 w-4" aria-hidden />
                View My GitHub
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
