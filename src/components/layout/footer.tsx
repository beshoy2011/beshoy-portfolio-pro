"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { GithubIcon, InstagramIcon, LinkedinIcon, TiktokIcon } from "@/components/icons/brand-icons";
import { ShareAcademyExperience } from "@/components/layout/share-academy-experience";
import { usePortfolioExperience } from "@/components/providers/portfolio-experience-context";
import { footerBio } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

function MatriculationLedger() {
  const [count, setCount] = useState(14382);

  useEffect(() => {
    const now = new Date();
    const baseVal = 14382 + Math.floor((now.getTime() % 86400000) / 12000);
    setCount(baseVal);

    const timer = setInterval(() => {
      setCount((c) => c + (Math.random() > 0.7 ? 1 : 0));
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/[0.04] bg-white/[0.02] px-3.5 py-1.5 font-mono text-[0.65rem] tracking-wider text-[var(--accent)] shadow-sm select-none transform-gpu">
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--accent)]"></span>
      </span>
      <span>REGISTRY MATRICULATIONS: <strong className="text-white font-bold">{count.toLocaleString()}</strong></span>
    </div>
  );
}

export function Footer() {
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();
  const { toggleJourneyMode, ambientAcademyEnabled, toggleAmbientAcademy } = usePortfolioExperience();
  const secretTaps = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onYearSecretTap = useCallback(() => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    secretTaps.current += 1;
    resetTimer.current = setTimeout(() => {
      secretTaps.current = 0;
    }, 2200);
    if (secretTaps.current >= 5) {
      secretTaps.current = 0;
      toggleJourneyMode();
    }
  }, [toggleJourneyMode]);

  return (
    <footer className="border-t border-[var(--card-border)] px-[var(--space-gutter-x)] py-12 sm:py-14 2xl:px-12">
      <div className="shell-max flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: reduce ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md"
        >
          <p className="font-display text-lg font-semibold text-[var(--foreground)]">{siteConfig.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-muted)]">{footerBio}</p>
          <MatriculationLedger />
          <p className="mt-4 text-xs text-[color-mix(in_oklab,var(--foreground-muted)_92%,var(--accent))]">
            <button
              type="button"
              onClick={onYearSecretTap}
              className="cursor-default border-0 bg-transparent p-0 text-left text-inherit hover:text-[color-mix(in_oklab,var(--foreground)_70%,var(--accent))] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              © {year} — Academy of Innovation.
            </button>
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col gap-5 sm:items-end"
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: reduce ? 0.2 : 0.45, delay: reduce ? 0 : 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            role="switch"
            aria-checked={ambientAcademyEnabled}
            onClick={toggleAmbientAcademy}
            className={`flex w-full max-w-xs touch-manipulation flex-col gap-1 rounded-2xl border px-4 py-3 text-left transition-[border-color,background-color] sm:max-w-none sm:items-end ${
              ambientAcademyEnabled
                ? "border-[color-mix(in_oklab,var(--accent)_42%,white_10%)] bg-[color-mix(in_oklab,var(--surface-walnut)_40%,transparent)]"
                : "border-[var(--card-border)] bg-white/[0.03] hover:border-[color-mix(in_oklab,var(--accent)_28%,transparent)]"
            }`}
          >
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
              Academy ambience
            </span>
            <span className="text-sm text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))]">
              {ambientAcademyEnabled ? "On — hall tone & distant chimes" : "Off — muted by default"}
            </span>
          </button>

          <div className="flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:items-end">
            <ShareAcademyExperience />
            <div className="flex flex-wrap gap-3 sm:justify-end">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--card-border)] bg-white/[0.04] text-[var(--foreground)] transition-[transform,box-shadow] hover:shadow-[0_0_28px_-12px_rgba(201,169,98,0.22)] active:scale-[0.97]"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--card-border)] bg-white/[0.04] text-[var(--foreground)] transition-[transform,box-shadow] hover:shadow-[0_0_28px_-12px_rgba(165,28,48,0.14)] active:scale-[0.97]"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--card-border)] bg-white/[0.04] text-[var(--foreground)] transition-[transform,box-shadow] hover:shadow-[0_0_28px_-12px_rgba(201,169,98,0.12)] active:scale-[0.97]"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--card-border)] bg-white/[0.04] text-[var(--foreground)] transition-[transform,box-shadow] hover:shadow-[0_0_28px_-12px_rgba(165,28,48,0.1)] active:scale-[0.97]"
            >
              <TiktokIcon className="h-5 w-5" />
            </a>
          </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[color-mix(in_oklab,var(--foreground-muted)_95%,var(--accent))]">
            <Link href="#home" className="transition-colors hover:text-[var(--foreground)]">
              Back to top
            </Link>
            <Link href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-[var(--foreground)]">
              Email
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
