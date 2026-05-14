"use client";

import { Share2 } from "lucide-react";
import { useCallback, useState } from "react";
import { siteConfig } from "@/lib/site-config";

export function ShareAcademyExperience() {
  const [hint, setHint] = useState<string | null>(null);

  const share = useCallback(async () => {
    const url = siteConfig.url;
    const title = siteConfig.title;
    const text = "Walking through the Academy of Innovation — experience this portfolio.";
    setHint(null);
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title, text, url });
        setHint("Shared");
      } else if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setHint("Link copied");
      } else {
        window.prompt("Copy this link:", url);
        setHint("Ready to copy");
      }
    } catch {
      setHint(null);
    }
    window.setTimeout(() => setHint(null), 2200);
  }, []);

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <button
        type="button"
        onClick={() => void share()}
        className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--accent)_32%,var(--card-border))] bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] transition-[border-color,box-shadow] hover:border-[color-mix(in_oklab,var(--accent)_48%,white_12%)] hover:shadow-[0_0_28px_-12px_rgba(201,169,98,0.22)]"
      >
        <Share2 className="h-4 w-4 text-[var(--accent)]" aria-hidden />
        Share this experience
      </button>
      {hint ? <p className="text-xs text-[var(--foreground-muted)]">{hint}</p> : null}
    </div>
  );
}
