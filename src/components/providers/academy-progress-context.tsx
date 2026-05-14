"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useActiveSection } from "@/components/providers/active-section-context";

const STORAGE_KEY = "academy-progress-v1";
const XP_PER_LEVEL = 220;
const MAX_SCROLL_XP_SESSION = 180;

type State = {
  xp: number;
  badges: string[];
  visitedSections: string[];
};

type Action =
  | { type: "hydrate"; payload: State }
  | { type: "addXp"; amount: number }
  | { type: "unlockBadge"; id: string }
  | { type: "visitSection"; section: string; bonus: number; badgeIds: string[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return action.payload;
    case "addXp": {
      if (action.amount <= 0) return state;
      return { ...state, xp: state.xp + action.amount };
    }
    case "unlockBadge": {
      if (state.badges.includes(action.id)) return state;
      return { ...state, badges: [...state.badges, action.id] };
    }
    case "visitSection": {
      if (state.visitedSections.includes(action.section)) return state;
      let badges = state.badges;
      for (const id of action.badgeIds) {
        if (!badges.includes(id)) badges = [...badges, id];
      }
      return {
        ...state,
        xp: state.xp + action.bonus,
        visitedSections: [...state.visitedSections, action.section],
        badges,
      };
    }
    default:
      return state;
  }
}

function loadStored(): State {
  if (typeof window === "undefined") return { xp: 0, badges: [], visitedSections: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { xp: 0, badges: [], visitedSections: [] };
    const j = JSON.parse(raw) as Partial<State>;
    return {
      xp: typeof j.xp === "number" && j.xp >= 0 ? j.xp : 0,
      badges: Array.isArray(j.badges) ? j.badges.filter((b) => typeof b === "string") : [],
      visitedSections: Array.isArray(j.visitedSections)
        ? j.visitedSections.filter((s) => typeof s === "string")
        : [],
    };
  } catch {
    return { xp: 0, badges: [], visitedSections: [] };
  }
}

function persist(state: State) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* */
  }
}

type AcademyProgressValue = {
  xp: number;
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  badges: string[];
  awardXp: (amount: number) => void;
  unlockBadge: (id: string) => boolean;
  recordInteraction: (kind: "hat_open" | "hat_counsel" | "path_complete" | "future_sim") => void;
};

const AcademyProgressContext = createContext<AcademyProgressValue | null>(null);

export function AcademyProgressProvider({ children }: { children: ReactNode }) {
  const activeId = useActiveSection();
  const scene = activeId ?? "home";
  const [state, dispatch] = useReducer(reducer, { xp: 0, badges: [], visitedSections: [] });
  const [ready, setReady] = useState(false);
  const scrollXpSession = useRef(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    dispatch({ type: "hydrate", payload: loadStored() });
    lastScrollY.current = typeof window !== "undefined" ? window.scrollY : 0;
    setReady(true);
  }, []);

  useEffect(() => {
    persist(state);
  }, [state]);

  const awardXp = useCallback((amount: number) => {
    if (!ready || amount <= 0) return;
    dispatch({ type: "addXp", amount });
  }, [ready]);

  const unlockBadge = useCallback((id: string) => {
    if (!id) return false;
    dispatch({ type: "unlockBadge", id });
    return true;
  }, []);

  const recordInteraction = useCallback(
    (kind: "hat_open" | "hat_counsel" | "path_complete" | "future_sim") => {
      if (!ready) return;
      if (kind === "hat_open") dispatch({ type: "addXp", amount: 8 });
      if (kind === "hat_counsel") dispatch({ type: "addXp", amount: 14 });
      if (kind === "path_complete") {
        dispatch({ type: "addXp", amount: 45 });
        dispatch({ type: "unlockBadge", id: "path_sworn" });
      }
      if (kind === "future_sim") {
        dispatch({ type: "addXp", amount: 20 });
        dispatch({ type: "unlockBadge", id: "future_glimpse" });
      }
    },
    [ready],
  );

  useEffect(() => {
    if (!ready || scene === "home") return;
    const bonus =
      scene === "projects" ? 35 : scene === "github" ? 30 : scene === "atlas" ? 25 : scene === "achievements" ? 22 : 12;
    const badgeIds: string[] = [];
    if (scene === "projects") badgeIds.push("archive_initiate");
    if (scene === "github") badgeIds.push("library_scribe");
    if (scene === "atlas") badgeIds.push("atlas_walker");
    if (scene === "achievements") badgeIds.push("hall_witness");
    dispatch({ type: "visitSection", section: scene, bonus, badgeIds });
  }, [scene, ready]);

  useEffect(() => {
    if (typeof window === "undefined" || !ready) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const dy = Math.abs(y - lastScrollY.current);
        lastScrollY.current = y;
        if (dy < 24) return;
        if (scrollXpSession.current >= MAX_SCROLL_XP_SESSION) return;
        const chunk = Math.min(6, Math.floor(dy / 140));
        if (chunk <= 0) return;
        scrollXpSession.current += chunk;
        dispatch({ type: "addXp", amount: chunk });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ready]);

  const level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = state.xp % XP_PER_LEVEL;

  const value = useMemo(
    () => ({
      xp: state.xp,
      level,
      xpIntoLevel,
      xpForNextLevel: XP_PER_LEVEL,
      badges: state.badges,
      awardXp,
      unlockBadge,
      recordInteraction,
    }),
    [state.xp, state.badges, level, xpIntoLevel, awardXp, unlockBadge, recordInteraction],
  );

  return <AcademyProgressContext.Provider value={value}>{children}</AcademyProgressContext.Provider>;
}

export function useAcademyProgress() {
  const ctx = useContext(AcademyProgressContext);
  if (!ctx) throw new Error("useAcademyProgress must be used within AcademyProgressProvider");
  return ctx;
}
