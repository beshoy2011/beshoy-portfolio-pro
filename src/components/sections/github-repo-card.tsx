"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import type { GitHubDashboardRepo } from "@/lib/github-dashboard";
import Link from "next/link";
import { memo, useMemo } from "react";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

function normalizeHomepage(url: string | null): string | null {
  if (!url?.trim()) return null;
  const t = url.trim();
  if (/^https?:\/\//i.test(t)) return t;
  return `https://${t}`;
}

type GithubRepoCardProps = {
  repo: GitHubDashboardRepo;
  index: number;
  layoutId?: string;
};

function GithubRepoCardInner({ repo, index, layoutId }: GithubRepoCardProps) {
  const reduce = useReducedMotion();
  const homepage = useMemo(() => normalizeHomepage(repo.homepage), [repo.homepage]);
  const updatedLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(repo.updatedAt));
    } catch {
      return repo.updatedAt;
    }
  }, [repo.updatedAt]);

  return (
    <motion.article
      layout={Boolean(layoutId)}
      layoutId={layoutId}
      initial={{ opacity: 0, y: reduce ? 0 : 18, filter: reduce ? "none" : "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      exit={
        layoutId
          ? { opacity: 0, scale: 0.96, transition: { duration: 0.22, ease: easeOrganic } }
          : undefined
      }
      transition={{
        duration: reduce ? 0.2 : 0.55,
        delay: reduce ? 0 : Math.min(index * 0.06, 0.35),
        ease: easeOrganic,
      }}
      whileHover={
        reduce
          ? {}
          : {
              y: -6,
              transition: { duration: 0.38, ease: easeOrganic },
            }
      }
      className={`lab-artifact-card group relative rounded-3xl border border-[var(--card-border)] bg-white/[0.025] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md transition-[box-shadow,border-color] ease-[cubic-bezier(0.33,1,0.68,1)] duration-500 sm:p-7 ${
        index === 0
          ? "border-[color-mix(in_oklab,var(--accent)_26%,white_10%)] shadow-[0_0_48px_-28px_rgba(196,163,90,0.2)]"
          : "hover:border-[color-mix(in_oklab,var(--accent)_18%,white_10%)] hover:shadow-[0_24px_64px_-40px_rgba(158,34,52,0.12)]"
      }`}
      role="listitem"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity ease-[cubic-bezier(0.33,1,0.68,1)] duration-500 group-hover:opacity-100"
        style={{
          boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--accent) 18%, transparent), 0 0 40px -12px rgba(196, 163, 90, 0.12)",
        }}
        aria-hidden
      />

      <div className="relative flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">{repo.name}</h3>
          <Link
            href={repo.htmlUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${repo.name} on GitHub`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/85 transition-[transform,background-color] ease-[cubic-bezier(0.33,1,0.68,1)] duration-300 hover:bg-white/[0.08] active:scale-[0.97]"
          >
            <GithubIcon className="h-5 w-5" />
          </Link>
        </div>

        <p className="min-h-[3rem] text-pretty text-sm leading-[1.65] text-white/60 sm:text-[0.9375rem] sm:leading-[1.68]">
          {repo.description}
        </p>

        {repo.tags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {repo.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-[color-mix(in_oklab,var(--foreground)_72%,var(--accent))]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2 gap-y-2">
          {repo.language ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[0.7rem] font-medium text-white/80 sm:text-xs">
              <span
                className="h-2 w-2 shrink-0 rounded-full ring-1 ring-white/15"
                style={{ backgroundColor: repo.languageColor }}
                aria-hidden
              />
              {repo.language}
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[0.7rem] text-white/45 sm:text-xs">
              Mixed / docs
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[0.7rem] font-medium text-white/75 sm:text-xs">
            <Star className="h-3.5 w-3.5 text-amber-300/90" aria-hidden />
            {repo.stargazersCount}
          </span>
          <span className="text-[0.65rem] text-white/40 sm:text-xs">Updated {updatedLabel}</span>
        </div>

        <div className="mt-1 flex flex-wrap gap-2">
          {homepage ? (
            <Link
              href={homepage}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.05] px-4 text-xs font-semibold text-white/90 transition-[background-color,transform] ease-[cubic-bezier(0.33,1,0.68,1)] duration-300 hover:bg-white/[0.09] active:scale-[0.98] sm:text-sm"
            >
              Live demo
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden />
            </Link>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export const GithubRepoCard = memo(GithubRepoCardInner);
