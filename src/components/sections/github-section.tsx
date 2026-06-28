"use client";

import { useMemo, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GithubIcon } from "@/components/icons/brand-icons";
import { githubSectionBody, githubSectionTitle } from "@/lib/content";
import { sectionHallLabel } from "@/lib/section-halls";
import { useGithubRepos } from "@/components/providers/github-repos-context";
import { GithubRepoCard } from "./github-repo-card";
import { GithubLanguagePanel } from "./github-language-panel";
import { GithubActivityFeed } from "./github-activity-feed";
import { GithubContributionsHeatmap } from "./github-contributions-heatmap";
import { AcademyInput, AcademySelect } from "@/components/ui/academy-input";
import { AcademyCard } from "@/components/ui/academy-card";
import { AcademyGrid, AcademyDivider } from "@/components/ui/academy-layout";
import { AcademyButton } from "@/components/ui/academy-button";
import { Star, GitBranch, Search, AlertCircle, RefreshCw, BookOpen } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      {/* Top metrics skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-20 rounded-2xl bg-white/[0.03] border border-white/[0.04]" />
        ))}
      </div>
      
      {/* Content grids skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="h-12 rounded-2xl bg-white/[0.03] border border-white/[0.04]" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-[210px] rounded-3xl bg-white/[0.02] border border-white/[0.03]" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="h-[340px] rounded-2xl bg-white/[0.02] border border-white/[0.03]" />
          <div className="h-[360px] rounded-2xl bg-white/[0.02] border border-white/[0.03]" />
        </div>
      </div>
    </div>
  );
}

export function GithubSection() {
  const reduce = useReducedMotion();
  const state = useGithubRepos();

  // Search, filter, and sorting states
  const [searchVal, setSearchVal] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [sortBy, setSortBy] = useState("updated"); // "updated" | "stars" | "name"

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchVal);
    }, 150);
    return () => clearTimeout(timer);
  }, [searchVal]);

  const { status, data, error } = state;

  // Extract unique languages list
  const uniqueLanguages = useMemo(() => {
    if (!data?.repos) return [];
    const set = new Set<string>();
    data.repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set).map((lang) => ({ value: lang, label: lang }));
  }, [data?.repos]);

  // Featured / Pinned repositories (top starred public work)
  const pinnedRepos = useMemo(() => {
    if (!data?.repos) return [];
    return [...data.repos]
      .sort((a, b) => b.stargazersCount - a.stargazersCount)
      .slice(0, 2);
  }, [data?.repos]);

  // Filter & sort repository list
  const filteredRepos = useMemo(() => {
    if (!data?.repos) return [];
    return data.repos
      .filter((r) => {
        const query = searchQuery.toLowerCase().trim();
        const nameMatch = r.name.toLowerCase().includes(query);
        const descMatch = r.description?.toLowerCase().includes(query) ?? false;
        const matchesSearch = query === "" || nameMatch || descMatch;

        const matchesLanguage = selectedLanguage === "all" || r.language === selectedLanguage;

        return matchesSearch && matchesLanguage;
      })
      .sort((a, b) => {
        if (sortBy === "stars") {
          return b.stargazersCount - a.stargazersCount;
        }
        if (sortBy === "name") {
          return a.name.localeCompare(b.name);
        }
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [data?.repos, searchQuery, selectedLanguage, sortBy]);

  // Total stars counter
  const totalStars = useMemo(() => {
    if (!data?.repos) return 0;
    return data.repos.reduce((acc, r) => acc + r.stargazersCount, 0);
  }, [data?.repos]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_94%,transparent)]"
    >
      <div className="shell-max space-y-10 sm:space-y-12">
        {/* Header Title */}
        <motion.div
          className="max-w-2xl"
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
        </motion.div>

        {/* LOADING STATE */}
        {status === "loading" && <DashboardSkeleton />}

        {/* ERROR STATE */}
        {status === "error" && (
          <AcademyCard borderIntensity="high" className="p-8 text-center max-w-xl mx-auto space-y-4">
            <AlertCircle className="w-12 h-12 text-[var(--academy-crimson)] mx-auto" />
            <h3 className="font-display text-lg font-semibold text-white">Library Archives Offline</h3>
            <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
              We couldn&apos;t load the live telemetry data from GitHub. The rate limit might have been hit or GitHub is currently unreachable.
            </p>
            <div className="flex justify-center gap-3">
              <AcademyButton variant="outline" size="sm" onClick={() => window.location.reload()}>
                <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Retry Connection
              </AcademyButton>
              <Link href={siteConfig.social.github} target="_blank" rel="noreferrer">
                <AcademyButton variant="primary" size="sm">
                  Go to GitHub profile
                </AcademyButton>
              </Link>
            </div>
          </AcademyCard>
        )}

        {/* SUCCESS STATE */}
        {status === "success" && data && (
          <div className="space-y-8 sm:space-y-10">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <AcademyCard borderIntensity="low" className="p-5 flex items-center justify-between" glowOnHover={false}>
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-[var(--foreground-muted)]">Public Repositories</p>
                  <p className="font-display text-2xl font-bold mt-1 text-white">{data.repos.length}</p>
                </div>
                <BookOpen className="w-8 h-8 text-[var(--accent)] opacity-40" />
              </AcademyCard>

              <AcademyCard borderIntensity="low" className="p-5 flex items-center justify-between" glowOnHover={false}>
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-[var(--foreground-muted)]">Total Star Gazer Metrics</p>
                  <p className="font-display text-2xl font-bold mt-1 text-white">{totalStars}</p>
                </div>
                <Star className="w-8 h-8 text-[var(--accent)] opacity-40" />
              </AcademyCard>

              <AcademyCard borderIntensity="low" className="p-5 flex items-center justify-between" glowOnHover={false}>
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-[var(--foreground-muted)]">Active Developer Hub</p>
                  <p className="font-display text-2xl font-bold mt-1 text-white">Commit Ticker</p>
                </div>
                <GitBranch className="w-8 h-8 text-[var(--accent)] opacity-40" />
              </AcademyCard>
            </div>

            {/* Dashboard Contents Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column (Search, Filters, Repository Cards) */}
              <div className="lg:col-span-8 space-y-6">
                {/* Search & Filter Inputs Panel */}
                <AcademyCard borderIntensity="low" className="p-4" glowOnHover={false}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                    {/* Search Field */}
                    <div className="md:col-span-6 relative">
                      <Search className="absolute left-3.5 bottom-3.5 w-4 h-4 text-[var(--foreground-muted)] pointer-events-none" />
                      <AcademyInput
                        label="Filter Repository Catalog"
                        placeholder="Search by name or keyword..."
                        id="repo-search"
                        className="pl-9"
                        value={searchVal}
                        onChange={(e) => setSearchVal(e.target.value)}
                      />
                    </div>
                    {/* Language Dropdown Selector */}
                    <div className="md:col-span-3">
                      <AcademySelect
                        label="Language Filter"
                        id="repo-lang"
                        value={selectedLanguage}
                        onChange={(e) => setSelectedLanguage(e.target.value)}
                        options={[{ value: "all", label: "All Languages" }, ...uniqueLanguages]}
                      />
                    </div>
                    {/* Sorting dropdown */}
                    <div className="md:col-span-3">
                      <AcademySelect
                        label="Sort Rules"
                        id="repo-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        options={[
                          { value: "updated", label: "Last Updated" },
                          { value: "stars", label: "Stargazers Count" },
                          { value: "name", label: "Alphabetical" }
                        ]}
                      />
                    </div>
                  </div>
                </AcademyCard>

                {/* Featured / Pinned Repositories Grid (Shows on initial load with no queries) */}
                {searchQuery === "" && selectedLanguage === "all" && pinnedRepos.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Featured Research Folios</h3>
                    <AcademyGrid columns={2}>
                      {pinnedRepos.map((repo, idx) => (
                        <GithubRepoCard key={`pinned-${repo.name}`} repo={repo} index={idx} layoutId={`featured-${repo.name}`} />
                      ))}
                    </AcademyGrid>
                    <AcademyDivider className="my-6" />
                  </div>
                )}

                {/* Main repository Grid */}
                <div className="space-y-4">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                    {searchQuery || selectedLanguage !== "all" ? "Matching Repository Records" : "General Library Catalog"}
                  </h3>
                  {filteredRepos.length > 0 ? (
                    <AcademyGrid columns={2}>
                      {filteredRepos.map((repo, idx) => (
                        <GithubRepoCard key={repo.name} repo={repo} index={idx} />
                      ))}
                    </AcademyGrid>
                  ) : (
                    <AcademyCard borderIntensity="low" className="p-8 text-center text-white/50" glowOnHover={false}>
                      No repository records match your current search query/filters.
                    </AcademyCard>
                  )}
                </div>
              </div>

              {/* Right Column (Side Widgets: Languages & Activity) */}
              <div className="lg:col-span-4 space-y-6">
                <GithubLanguagePanel stats={data.languageStats} />
                <GithubActivityFeed items={data.activity} />
              </div>
            </div>

            {/* Bottom Full-Width Section: Contribution Heatmap */}
            {data.contributions && (
              <div className="space-y-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Scholar Ledger Heatmap</h3>
                <GithubContributionsHeatmap contributions={data.contributions} />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
