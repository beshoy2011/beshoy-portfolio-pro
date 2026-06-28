"use client";

import dynamic from "next/dynamic";
import { SortingHatAdvisor } from "@/components/experience/sorting-hat-advisor";
import { CursorAura } from "@/components/experience/cursor-aura";
import { StoryChapterPill } from "@/components/experience/story-chapter-pill";
import { CommandPalette } from "@/components/experience/command-palette";

const TimeJourneyOverlay = dynamic(
  () => import("@/components/experience/time-journey-overlay").then((m) => ({ default: m.TimeJourneyOverlay })),
  { ssr: false },
);

export function ExperienceRoot() {
  return (
    <>
      <StoryChapterPill />
      <CursorAura />
      <TimeJourneyOverlay />
      <SortingHatAdvisor />
      <CommandPalette />
    </>
  );
}
