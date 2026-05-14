"use client";

import dynamic from "next/dynamic";
import { AcademyProgressHud } from "@/components/experience/academy-progress-hud";
import { SortingHatAdvisor } from "@/components/experience/sorting-hat-advisor";
import { CursorAura } from "@/components/experience/cursor-aura";
import { StoryChapterPill } from "@/components/experience/story-chapter-pill";

const TimeJourneyOverlay = dynamic(
  () => import("@/components/experience/time-journey-overlay").then((m) => ({ default: m.TimeJourneyOverlay })),
  { ssr: false },
);

export function ExperienceRoot() {
  return (
    <>
      <AcademyProgressHud />
      <StoryChapterPill />
      <CursorAura />
      <TimeJourneyOverlay />
      <SortingHatAdvisor />
    </>
  );
}
