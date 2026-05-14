import { fetchGithubDashboard } from "@/lib/github-dashboard";
import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const { data, error } = await fetchGithubDashboard();
  const ok = error === null && data !== null;

  return NextResponse.json(
    {
      ok,
      error: error ?? (data ? null : "Unable to load GitHub dashboard"),
      data: ok ? data : null,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": ok
          ? "public, s-maxage=3600, stale-while-revalidate=86400"
          : "public, s-maxage=300, stale-while-revalidate=3600",
      },
    },
  );
}
