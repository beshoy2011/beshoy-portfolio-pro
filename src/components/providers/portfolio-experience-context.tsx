"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type PortfolioExperienceContextValue = {
  journeyMode: boolean;
  toggleJourneyMode: () => void;
  ambientAcademyEnabled: boolean;
  toggleAmbientAcademy: () => void;
  aiMentorOpen: boolean;
  setAiMentorOpen: (v: boolean | ((prev: boolean) => boolean)) => void;
};

const PortfolioExperienceContext = createContext<PortfolioExperienceContextValue | null>(null);

export function PortfolioExperienceProvider({ children }: { children: ReactNode }) {
  const [journeyMode, setJourneyMode] = useState(false);
  const [ambientAcademyEnabled, setAmbientAcademyEnabled] = useState(false);
  const [aiMentorOpen, setAiMentorOpen] = useState(false);

  const toggleJourneyMode = useCallback(() => {
    setJourneyMode((v) => !v);
  }, []);

  const toggleAmbientAcademy = useCallback(() => {
    setAmbientAcademyEnabled((v) => !v);
  }, []);

  const value = useMemo(
    () => ({
      journeyMode,
      toggleJourneyMode,
      ambientAcademyEnabled,
      toggleAmbientAcademy,
      aiMentorOpen,
      setAiMentorOpen: (val: boolean | ((prev: boolean) => boolean)) => {
        setAiMentorOpen(val);
      }
    }),
    [journeyMode, toggleJourneyMode, ambientAcademyEnabled, toggleAmbientAcademy, aiMentorOpen],
  );

  return <PortfolioExperienceContext.Provider value={value}>{children}</PortfolioExperienceContext.Provider>;
}

export function usePortfolioExperience() {
  const ctx = useContext(PortfolioExperienceContext);
  if (!ctx) {
    throw new Error("usePortfolioExperience must be used within PortfolioExperienceProvider");
  }
  return ctx;
}
