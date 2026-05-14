"use client";

import type { GithubDashboardPayload, GitHubDashboardRepo } from "@/lib/github-dashboard";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type GithubDashboardSuccess = {
  repos: GitHubDashboardRepo[];
  languageStats: GithubDashboardPayload["languageStats"];
  contributions: GithubDashboardPayload["contributions"];
  activity: GithubDashboardPayload["activity"];
};

export type GithubReposState =
  | { status: "loading"; data: null; error: null }
  | { status: "success"; data: GithubDashboardSuccess; error: null }
  | { status: "error"; data: null; error: string };

const GithubReposContext = createContext<GithubReposState | null>(null);

export function GithubReposProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GithubReposState>({ status: "loading", data: null, error: null });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/github/dashboard");
        const json = (await res.json()) as {
          ok: boolean;
          data?: GithubDashboardPayload | null;
          error?: string | null;
        };
        if (cancelled) return;
        if (!json.ok || !json.data) {
          setState({
            status: "error",
            data: null,
            error: json.error ?? "Unable to load projects from GitHub",
          });
          return;
        }
        setState({
          status: "success",
          data: {
            repos: json.data.repos,
            languageStats: json.data.languageStats,
            contributions: json.data.contributions,
            activity: json.data.activity,
          },
          error: null,
        });
      } catch {
        if (!cancelled) {
          setState({
            status: "error",
            data: null,
            error: "Unable to load projects from GitHub",
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => state, [state]);

  return <GithubReposContext.Provider value={value}>{children}</GithubReposContext.Provider>;
}

export function useGithubRepos(): GithubReposState {
  const ctx = useContext(GithubReposContext);
  if (!ctx) {
    throw new Error("useGithubRepos must be used within GithubReposProvider");
  }
  return ctx;
}
