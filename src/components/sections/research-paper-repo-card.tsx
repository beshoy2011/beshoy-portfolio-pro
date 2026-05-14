"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Stamp } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import type { GitHubDashboardRepo } from "@/lib/github-dashboard";
import { repoToResearchPaper } from "@/lib/research-paper";
import Link from "next/link";
import { memo, useMemo } from "react";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

function normalizeHomepage(url: string | null): string | null {
  if (!url?.trim()) return null;
  const t = url.trim();
  if (/^https?:\/\//i.test(t)) return t;
  return `https://${t}`;
}

type ResearchPaperRepoCardProps = {
  repo: GitHubDashboardRepo;
  index: number;
  layoutId?: string;
};

function ResearchPaperRepoCardInner({ repo, index, layoutId }: ResearchPaperRepoCardProps) {
  const reduce = useReducedMotion();
  const paper = useMemo(() => repoToResearchPaper(repo), [repo]);
  const homepage = useMemo(() => normalizeHomepage(repo.homepage), [repo.homepage]);

  return (
    <motion.article
      layout={Boolean(layoutId)}
      layoutId={layoutId}
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -8% 0px" }}
      exit={
        layoutId ? { opacity: 0, scale: 0.98, transition: { duration: 0.2, ease: easeOrganic } } : undefined
      }
      transition={{
        duration: reduce ? 0.2 : 0.5,
        delay: reduce ? 0 : Math.min(index * 0.05, 0.28),
        ease: easeOrganic,
      }}
      whileHover={reduce ? {} : { y: -2, transition: { duration: 0.35, ease: easeOrganic } }}
      className="research-paper-shell research-parchment archive-doc-card group relative flex flex-col overflow-hidden border-2 border-[color-mix(in_oklab,var(--accent)_22%,var(--card-border))] bg-[color-mix(in_oklab,var(--background)_92%,var(--parchment))] p-5 shadow-[0_1px_0_rgba(255,255,255,0.05)_inset,0_12px_40px_-28px_rgba(0,0,0,0.55)] transition-[box-shadow,border-color,transform] duration-500 sm:p-6"
      role="listitem"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_55%,transparent)] via-[color-mix(in_oklab,var(--accent-2)_35%,transparent)] to-transparent opacity-80" aria-hidden />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 3px)`,
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute right-4 top-4 text-[color-mix(in_oklab,var(--accent-2)_55%,var(--accent))] opacity-50 sm:right-5 sm:top-5" aria-hidden>
        <Stamp className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.1} />
      </div>

      <header className="relative border-b border-[color-mix(in_oklab,var(--card-border)_80%,transparent)] pb-4 pl-2">
        <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.22em] text-[var(--foreground-muted)]">
          Academy research document
        </p>
        <h3 className="font-display mt-2 text-pretty text-lg font-semibold leading-snug text-[var(--foreground)] sm:text-xl">{paper.formalTitle}</h3>
        <p className="mt-1 text-[0.65rem] text-[var(--foreground-muted)]">Repository: {repo.name}</p>
      </header>

      <section className="relative mt-4 space-y-4 pl-2 text-sm leading-relaxed">
        <div className="research-ink-block" style={{ animationDelay: `${Math.min(index, 6) * 0.06}s` }}>
          <h4 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_72%,var(--accent))]">
            Abstract
          </h4>
          <p className="mt-1.5 text-pretty text-[color-mix(in_oklab,var(--foreground)_88%,white)]">{paper.abstract}</p>
        </div>
        <div className="research-ink-block" style={{ animationDelay: `${0.08 + Math.min(index, 6) * 0.06}s` }}>
          <h4 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_72%,var(--accent))]">
            Methodology
          </h4>
          <p className="mt-1.5 text-pretty text-[color-mix(in_oklab,var(--foreground)_78%,white)]">{paper.methodology}</p>
        </div>
        <div className="research-ink-block" style={{ animationDelay: `${0.16 + Math.min(index, 6) * 0.06}s` }}>
          <h4 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_72%,var(--accent))]">
            Technologies
          </h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {paper.technologies.map((t) => (
              <li key={t}>
                <span className="inline-flex rounded border border-[var(--card-border)] bg-white/[0.04] px-2 py-0.5 text-[0.65rem] font-medium text-[color-mix(in_oklab,var(--foreground)_85%,var(--accent))]">
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="research-ink-block" style={{ animationDelay: `${0.24 + Math.min(index, 6) * 0.06}s` }}>
          <h4 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[color-mix(in_oklab,var(--foreground)_72%,var(--accent))]">
            Results
          </h4>
          <p className="mt-1.5 text-pretty text-[color-mix(in_oklab,var(--foreground)_78%,white)]">{paper.results}</p>
        </div>
      </section>

      <footer className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-[color-mix(in_oklab,var(--card-border)_70%,transparent)] pt-4 pl-2">
        <Link
          href={repo.htmlUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
        >
          <GithubIcon className="h-3.5 w-3.5" aria-hidden />
          Source
        </Link>
        {homepage ? (
          <Link
            href={homepage}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
          >
            Live demo
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden />
          </Link>
        ) : null}
      </footer>
    </motion.article>
  );
}

export const ResearchPaperRepoCard = memo(ResearchPaperRepoCardInner);
