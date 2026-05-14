import type { GitHubDashboardRepo } from "@/lib/github-dashboard";

/** Optional formal titles keyed by lowercase repo name */
export const RESEARCH_TITLE_OVERRIDES: Record<string, string> = {
  // Extend when you want a specific academic title per repository
};

function humanizeRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function capitalizeWords(s: string): string {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

function inferDomain(repo: GitHubDashboardRepo): string {
  if (repo.tags.includes("AI")) return "intelligent software";
  if (repo.tags.includes("Games")) return "interactive real-time systems";
  if (repo.tags.includes("Web")) return "web platforms";
  if (repo.tags.includes("Mobile")) return "mobile software";
  return "software systems";
}

export type ResearchPaperSections = {
  formalTitle: string;
  abstract: string;
  methodology: string;
  results: string;
  technologies: string[];
};

export function repoToResearchPaper(repo: GitHubDashboardRepo): ResearchPaperSections {
  const key = repo.name.toLowerCase();
  const human = humanizeRepoName(repo.name);
  const domain = inferDomain(repo);

  const formalTitle =
    RESEARCH_TITLE_OVERRIDES[key] ??
    `Design, Implementation, and Evaluation of ${human} for ${capitalizeWords(domain)}`;

  const desc = repo.description?.trim();
  const abstract =
    desc && desc.length > 24
      ? `${desc} This memorandum summarizes scope, technical approach, and observed outcomes as recorded in the public repository.`
      : `This work documents a software effort in ${domain}. The repository serves as the primary artifact for methodology, implementation notes, and release history.`;

  const tagLine = repo.tags.length ? repo.tags.join(" · ") : "General software engineering";
  const lang = repo.language ?? "Polyglot";
  const methodology = `Primary language: ${lang}. Classification: ${tagLine}. Approach: iterative development under version control with incremental releases; architecture inferred from module boundaries and dependency graph as represented in the repository metadata.`;

  const stars = repo.stargazersCount;
  const results = `Public reception index: ${stars} star(s) on the canonical remote. Maintenance signal: last update ${repo.updatedAt.slice(0, 10)}. ${
    repo.homepage ? "A deployable artifact is linked for independent verification." : "Verification is via source, issues, and commit history."
  }`;

  const technologies = [...new Set([repo.language, ...repo.tags].filter(Boolean))] as string[];

  return {
    formalTitle,
    abstract,
    methodology,
    results,
    technologies,
  };
}
