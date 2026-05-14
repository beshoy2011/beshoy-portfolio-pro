"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { GithubActivityFeed } from "@/components/sections/github-activity-feed";
import { GithubContributionsHeatmap } from "@/components/sections/github-contributions-heatmap";
import { GithubLanguagePanel } from "@/components/sections/github-language-panel";
import { ResearchPaperRepoCard } from "@/components/sections/research-paper-repo-card";
import { ProjectsGridSkeleton } from "@/components/sections/projects-grid-skeleton";
import { useGithubRepos } from "@/components/providers/github-repos-context";
import type { DashboardTag, GitHubDashboardRepo } from "@/lib/github-dashboard";
import { GITHUB_MANUAL_PINNED } from "@/lib/github-dashboard";
import { GITHUB_PORTFOLIO_USERNAME } from "@/lib/github-projects";
import { projectsSectionHeading, projectsSectionIntro } from "@/lib/content";
import { sectionHallLabel } from "@/lib/section-halls";
import { useMemo, useState } from "react";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

const FILTERS: { id: "all" | DashboardTag; label: string }[] = [
  { id: "all", label: "All" },
  { id: "AI", label: "AI" },
  { id: "Games", label: "Games" },
  { id: "Web", label: "Web" },
  { id: "Mobile", label: "Mobile" },
];

const FEATURED_LIMIT = 6;

function pickFeatured(repos: GitHubDashboardRepo[]): GitHubDashboardRepo[] {
  const pins = GITHUB_MANUAL_PINNED;
  if (pins.length > 0) {
    const set = new Set(pins.map((p) => p.toLowerCase()));
    const hit = repos.filter((r) => set.has(r.name.toLowerCase()));
    if (hit.length) return hit.sort((a, b) => b.stargazersCount - a.stargazersCount);
  }
  return [...repos]
    .sort(
      (a, b) =>
        b.stargazersCount - a.stargazersCount ||
        new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime(),
    )
    .slice(0, FEATURED_LIMIT);
}

function applyTagFilter(repos: GitHubDashboardRepo[], tag: (typeof FILTERS)[number]["id"]): GitHubDashboardRepo[] {
  if (tag === "all") return repos;
  return repos.filter((r) => r.tags.includes(tag));
}

export function ProjectsSection() {
  const reduce = useReducedMotion();
  const github = useGithubRepos();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const processedRepos = useMemo(() => {
    if (github.status !== "success") return [];
    const base = github.data.repos;
    const scoped = featuredOnly ? pickFeatured(base) : base;
    return applyTagFilter(scoped, filter);
  }, [github, filter, featuredOnly]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div className="shell-max">
        <motion.div
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduce ? 0.2 : 0.64, ease: easeOrganic }}
        >
          <div>
            <p className="section-hall-kicker">{sectionHallLabel.projects}</p>
            <h2
              id="projects-heading"
              className="font-display mt-2 text-[clamp(1.85rem,4.2vw+0.5rem,2.85rem)] font-semibold text-white sm:mt-3"
            >
              {projectsSectionHeading}
            </h2>
            <p className="mt-2 text-xs text-white/40 sm:text-sm">
              @{GITHUB_PORTFOLIO_USERNAME} · live GitHub dashboard
            </p>
          </div>
          <p className="max-w-md text-sm leading-[1.65] text-white/55 md:text-[0.9375rem] md:leading-[1.68]">
            {projectsSectionIntro}
          </p>
        </motion.div>

        {github.status === "loading" ? <ProjectsGridSkeleton /> : null}

        {github.status === "error" ? (
          <motion.div
            role="alert"
            className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center sm:mt-12 sm:px-8"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOrganic }}
          >
            <p className="font-display text-lg font-semibold text-white">Unable to load projects from GitHub</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/55">{github.error}</p>
          </motion.div>
        ) : null}

        {github.status === "success" && github.data.repos.length === 0 ? (
          <motion.p
            className="mt-10 text-center text-sm text-white/55 sm:mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No matching public repositories yet. Check back soon.
          </motion.p>
        ) : null}

        {github.status === "success" && github.data.repos.length > 0 ? (
          <>
            <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-6">
              <div className="space-y-6 lg:col-span-8">
                {github.data.contributions ? (
                  <GithubContributionsHeatmap contributions={github.data.contributions} />
                ) : null}
              </div>
              <div className="space-y-6 lg:col-span-4">
                <GithubLanguagePanel stats={github.data.languageStats} />
                <GithubActivityFeed items={github.data.activity} />
              </div>
            </div>

            <motion.div
              className="mt-10 flex flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-white/[0.02] p-4 backdrop-blur-md sm:p-5 lg:mt-12"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/40">Filter</span>
                  <div className="hidden flex-wrap gap-2 md:flex">
                    {FILTERS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFilter(f.id)}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-[background-color,border-color,transform] active:scale-[0.98] ${
                          filter === f.id
                            ? "border-[color-mix(in_oklab,var(--accent)_45%,white_12%)] bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-white shadow-[0_0_24px_-12px_rgba(196,163,90,0.25)]"
                            : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/16 hover:bg-white/[0.06]"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 md:hidden">
                    <span className="sr-only">Filter by category</span>
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value as (typeof FILTERS)[number]["id"])}
                      className="w-full rounded-xl border border-white/12 bg-black/40 px-3 py-2.5 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                    >
                      {FILTERS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={featuredOnly}
                  onClick={() => setFeaturedOnly((v) => !v)}
                  className={`inline-flex items-center gap-3 self-start rounded-2xl border px-4 py-2.5 text-left transition-[border-color,background-color] lg:self-auto ${
                    featuredOnly
                      ? "border-[color-mix(in_oklab,var(--accent-2)_40%,white_10%)] bg-white/[0.06]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/14"
                  }`}
                >
                  <span
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                      featuredOnly ? "bg-[var(--accent-2)]" : "bg-white/15"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        featuredOnly ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">Featured only</span>
                    <span className="text-[0.65rem] text-white/45">Top by stars · or pinned list</span>
                  </span>
                </button>
              </div>
            </motion.div>

            <LayoutGroup>
              <motion.div layout className="mt-8 grid gap-6 sm:gap-7 lg:grid-cols-2" role="list">
                <AnimatePresence mode="popLayout">
                  {processedRepos.map((repo, index) => (
                    <ResearchPaperRepoCard
                      key={repo.id}
                      repo={repo}
                      index={index}
                      layoutId={`repo-${repo.id}`}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>

            {processedRepos.length === 0 ? (
              <p className="mt-8 text-center text-sm text-white/50">No repositories match this filter.</p>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  );
}
