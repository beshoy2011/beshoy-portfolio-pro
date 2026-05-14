/** Public portfolio username — shared across GitHub integrations */
export const GITHUB_PORTFOLIO_USERNAME = "beshoy2011" as const;

/** @deprecated Use GitHubDashboardRepo from @/lib/github-dashboard */
export type GitHubPortfolioRepo = {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  languageColor: string;
  stargazersCount: number;
  updatedAt: string;
};
