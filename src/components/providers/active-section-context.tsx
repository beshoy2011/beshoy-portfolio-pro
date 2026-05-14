"use client";

import { navItems } from "@/lib/site-config";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const SECTION_ORDER = ["home", ...navItems.map((n) => n.id)] as const;

type ActiveSectionContextValue = {
  activeId: string | null;
};

const ActiveSectionContext = createContext<ActiveSectionContextValue | null>(null);

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const compute = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.scrollY < 96) {
      setActiveId(null);
      return;
    }
    const offset = Math.min(120, Math.max(72, window.innerHeight * 0.12));
    let current: string | null = null;
    for (const id of SECTION_ORDER) {
      if (id === "home") continue;
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top;
      if (top <= offset) current = id;
    }
    setActiveId(current);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
    };
  }, [compute]);

  useEffect(() => {
    const el = document.documentElement;
    const scene = activeId ?? "home";
    el.dataset.section = scene;
    el.dataset.scene = scene;
  }, [activeId]);

  const value = useMemo(() => ({ activeId }), [activeId]);

  return <ActiveSectionContext.Provider value={value}>{children}</ActiveSectionContext.Provider>;
}

export function useActiveSection() {
  const ctx = useContext(ActiveSectionContext);
  if (!ctx) {
    throw new Error("useActiveSection must be used within ActiveSectionProvider");
  }
  return ctx.activeId;
}
