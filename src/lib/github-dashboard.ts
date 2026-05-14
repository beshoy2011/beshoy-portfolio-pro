import { GITHUB_PORTFOLIO_USERNAME } from "@/lib/github-projects";

const USER = GITHUB_PORTFOLIO_USERNAME;
const REPOS_URL = `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated&direction=desc&type=owner`;
const EVENTS_URL = `https://api.github.com/users/${USER}/events/public?per_page=20`;

/** Manual pin list (repo names, lowercase). Empty = featured mode uses stars only. */
export const GITHUB_MANUAL_PINNED: readonly string[] = [];

const CONTRIBUTIONS_API = (year: number) =>
  `https://github-contributions-api.jogruber.de/v4/${USER}?y=${year}`;

export type DashboardTag = "AI" | "Games" | "Web" | "Mobile";

export type GitHubDashboardRepo = {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  languageColor: string;
  stargazersCount: number;
  updatedAt: string;
  pushedAt: string;
  fullName: string;
  tags: DashboardTag[];
};

export type LanguageStat = {
  language: string;
  bytes: number;
  percentage: number;
  color: string;
};

export type ContributionCell = {
  date: string;
  count: number;
  level: number;
};

export type ActivityItem = {
  id: string;
  repoName: string;
  action: string;
  timestamp: string;
  detail?: string;
};

export type GithubDashboardPayload = {
  repos: GitHubDashboardRepo[];
  languageStats: LanguageStat[];
  contributions: { year: number; weeks: (ContributionCell | null)[][] } | null;
  activity: ActivityItem[];
};

type GitHubApiRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  private: boolean;
  archived: boolean;
  disabled?: boolean;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
};

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  "C#": "#178600",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Vue: "#41b883",
  Shell: "#89e051",
  Jupyter: "#DA5B0B",
  C: "#555555",
  "C++": "#f34b7d",
};

function languageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? "#8b5cf6";
}

const JUNK_NAME = /^(test|tests|demo|demos|temp|tmp|practice|sandbox|wip|foo|bar|asdf|untitled|new-repo|my-project)[-_]?/i;

function isJunkRepoName(name: string): boolean {
  const n = name.trim();
  if (n.length < 2) return true;
  if (JUNK_NAME.test(n)) return true;
  const lower = n.toLowerCase();
  if (lower === "readme" || lower === ".github") return true;
  return false;
}

function hasDescriptionOrMeaningful(repo: GitHubApiRepo): boolean {
  const desc = repo.description?.trim();
  if (desc && desc.length > 0) return true;
  if (repo.stargazers_count > 0) return true;
  if (repo.name.length >= 5 && !isJunkRepoName(repo.name)) return true;
  return false;
}

function shouldInclude(repo: GitHubApiRepo): boolean {
  if (repo.fork || repo.private || repo.archived || repo.disabled) return false;
  if (isJunkRepoName(repo.name)) return false;
  return hasDescriptionOrMeaningful(repo);
}

function inferTags(name: string, description: string): DashboardTag[] {
  const blob = `${name} ${description}`.toLowerCase();
  const tags = new Set<DashboardTag>();
  if (/\b(ai|ml|machine learning|neural|llm|gpt|openai|tensorflow|pytorch|keras)\b/i.test(blob)) tags.add("AI");
  if (/\b(game|games|pygame|unity|unreal|godot|player|level|shooter|racing)\b/i.test(blob)) tags.add("Games");
  if (/\b(web|react|next\.?js|nextjs|tailwind|vite|svelte|nuxt|html|css|node\.?js|express)\b/i.test(blob)) tags.add("Web");
  if (/\b(mobile|flutter|android|ios|react native|expo|swiftui|kotlin)\b/i.test(blob)) tags.add("Mobile");
  return [...tags];
}

function githubHeaders(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "beshoy-portfolio-dashboard (Next.js)",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

async function fetchJson<T>(url: string, next?: { revalidate: number }): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: githubHeaders(),
      next: next ?? { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function fetchRepoLanguages(fullName: string): Promise<Record<string, number> | null> {
  const url = `https://api.github.com/repos/${fullName}/languages`;
  return fetchJson<Record<string, number>>(url, { revalidate: 3600 });
}

async function mapWithConcurrency<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIndex = 0;
  async function worker() {
    while (true) {
      const i = nextIndex++;
      if (i >= items.length) break;
      results[i] = await fn(items[i]!);
    }
  }
  const n = Math.min(Math.max(1, limit), items.length);
  await Promise.all(Array.from({ length: n }, () => worker()));
  return results;
}

function aggregateLanguageStats(
  langMaps: (Record<string, number> | null)[],
): LanguageStat[] {
  const totals = new Map<string, number>();
  for (const m of langMaps) {
    if (!m) continue;
    for (const [lang, bytes] of Object.entries(m)) {
      totals.set(lang, (totals.get(lang) ?? 0) + bytes);
    }
  }
  const sum = [...totals.values()].reduce((a, b) => a + b, 0);
  if (sum === 0) return [];
  return [...totals.entries()]
    .map(([language, bytes]) => ({
      language,
      bytes,
      percentage: Math.round((bytes / sum) * 1000) / 10,
      color: languageColor(language),
    }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 12);
}

function toDashboardRepo(repo: GitHubApiRepo): GitHubDashboardRepo {
  const desc = repo.description?.trim();
  const description = desc && desc.length > 0 ? desc : "No description provided.";
  const tags = inferTags(repo.name, description);
  return {
    id: repo.id,
    name: repo.name,
    description,
    htmlUrl: repo.html_url,
    homepage: repo.homepage?.trim() ? repo.homepage.trim() : null,
    language: repo.language,
    languageColor: repo.language ? languageColor(repo.language) : "rgba(255,255,255,0.35)",
    stargazersCount: repo.stargazers_count,
    updatedAt: repo.updated_at,
    pushedAt: repo.pushed_at,
    fullName: repo.full_name,
    tags,
  };
}

type ContributionApiResponse = {
  contributions?: { date: string; count: number; level: number }[];
};

async function fetchContributionYear(year: number): Promise<ContributionCell[]> {
  try {
    const res = await fetch(CONTRIBUTIONS_API(year), {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ContributionApiResponse;
    return json.contributions?.map((c) => ({ date: c.date, count: c.count, level: c.level })) ?? [];
  } catch {
    return [];
  }
}

function buildContributionWeeks(year: number, days: ContributionCell[]): { year: number; weeks: (ContributionCell | null)[][] } {
  const map = new Map(days.map((d) => [d.date, d]));
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  const padStart = start.getDay();
  const weeks: (ContributionCell | null)[][] = [];
  let col: (ContributionCell | null)[] = [];

  const padCell = (): ContributionCell | null => null;
  for (let p = 0; p < padStart; p++) col.push(padCell());

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    col.push(map.get(iso) ?? { date: iso, count: 0, level: 0 });
    if (col.length === 7) {
      weeks.push(col);
      col = [];
    }
  }
  if (col.length > 0) {
    while (col.length < 7) col.push(padCell());
    weeks.push(col);
  }
  return { year, weeks };
}

type GitHubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    commits?: { sha: string; message: string }[];
    ref_type?: string;
    action?: string;
  };
};

function mapEventsToActivity(events: GitHubEvent[] | null): ActivityItem[] {
  if (!events) return [];
  const out: ActivityItem[] = [];
  for (const ev of events) {
    const repoName = ev.repo?.name?.split("/").pop() ?? ev.repo?.name ?? "repository";
    const ts = ev.created_at;
    if (ev.type === "PushEvent" && ev.payload?.commits?.length) {
      const last = ev.payload.commits[ev.payload.commits.length - 1];
      out.push({
        id: String(ev.id),
        repoName,
        action: "Pushed",
        timestamp: ts,
        detail: last?.message?.split("\n")[0]?.slice(0, 80),
      });
    } else if (ev.type === "CreateEvent") {
      out.push({
        id: String(ev.id),
        repoName,
        action: "Created",
        timestamp: ts,
        detail: ev.payload?.ref_type,
      });
    } else if (ev.type === "PublicEvent") {
      out.push({
        id: String(ev.id),
        repoName,
        action: "Published",
        timestamp: ts,
      });
    } else if (ev.type === "ReleaseEvent") {
      out.push({
        id: String(ev.id),
        repoName,
        action: "Release",
        timestamp: ts,
      });
    }
  }
  return out.slice(0, 12);
}

function repoActivityFromRepos(repos: GitHubDashboardRepo[]): ActivityItem[] {
  return [...repos]
    .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime())
    .slice(0, 8)
    .map((r) => ({
      id: `repo-${r.id}`,
      repoName: r.name,
      action: "Updated",
      timestamp: r.pushedAt,
      detail: r.description.slice(0, 72),
    }));
}

export async function fetchGithubDashboard(): Promise<{ data: GithubDashboardPayload | null; error: string | null }> {
  const raw = await fetchJson<GitHubApiRepo[]>(REPOS_URL, { revalidate: 3600 });
  if (!raw || !Array.isArray(raw)) {
    return { data: null, error: "Unable to load repositories from GitHub" };
  }

  const filtered = raw.filter(shouldInclude).map(toDashboardRepo);
  filtered.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  const langMaps = await mapWithConcurrency(filtered, 4, (r) => fetchRepoLanguages(r.fullName));
  const languageStats = aggregateLanguageStats(langMaps);

  const year = new Date().getFullYear();
  const contribDays = await fetchContributionYear(year);
  const contributions = contribDays.length > 0 ? buildContributionWeeks(year, contribDays) : null;

  const events = await fetchJson<GitHubEvent[]>(EVENTS_URL, { revalidate: 900 });
  const fromEvents = mapEventsToActivity(events ?? []);
  const fromRepos = repoActivityFromRepos(filtered);
  const activity = mergeActivityFeeds(fromEvents, fromRepos);

  return {
    data: {
      repos: filtered,
      languageStats,
      contributions,
      activity,
    },
    error: null,
  };
}

function mergeActivityFeeds(a: ActivityItem[], b: ActivityItem[]): ActivityItem[] {
  const seen = new Set<string>();
  const out: ActivityItem[] = [];
  for (const item of [...a, ...b]) {
    const key = `${item.repoName}-${item.timestamp}-${item.action}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  out.sort((x, y) => new Date(y.timestamp).getTime() - new Date(x.timestamp).getTime());
  return out.slice(0, 14);
}
