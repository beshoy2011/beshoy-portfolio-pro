import { fetchGithubDashboard } from "@/lib/github-dashboard";
import { NextResponse } from "next/server";

/** @deprecated Use /api/github/dashboard — kept for old clients */
export const revalidate = 3600;

export async function GET() {
  const { data, error } = await fetchGithubDashboard();
  const ok = error === null && data !== null;
  return NextResponse.json(
    { ok, error: error ?? null, repos: ok ? data!.repos : [] },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
