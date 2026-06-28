"use client";

import { useActiveSection } from "@/components/providers/active-section-context";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { createTimeline, utils } from "animejs";

/**
  * Cinematic focus-shift transition when active scrolling section shifts.
  * Uses Anime.js to animate filter blurs, opacity, and sub-pixel scales on GPU.
  */
export function SectionSpellBridge() {
  const reduce = useReducedMotion();
  const activeId = useActiveSection();
  const prev = useRef<string | null>(null);
  const first = useRef(true);

  useEffect(() => {
    if (reduce) return;
    const key = activeId ?? "home";
    
    // Bypass on initial page mount load
    if (first.current) {
      first.current = false;
      prev.current = key;
      return;
    }
    
    if (prev.current === key) return;
    prev.current = key;

    const mainElement = document.getElementById("main");
    if (!mainElement) return;

    // Reset/remove any active animations on main to prevent overlap glitches
    utils.remove(mainElement);

    // Dynamic, fast transition timeline simulating a focus snap
    const tl = createTimeline();
    
    tl.add(mainElement, {
      filter: ["blur(0px)", "blur(2.2px)"],
      opacity: [1, 0.92],
      scale: [1, 0.99],
      duration: 150,
      ease: "outQuad"
    })
    .add(mainElement, {
      filter: ["blur(2.2px)", "blur(0px)"],
      opacity: [0.92, 1],
      scale: [0.99, 1],
      duration: 380,
      ease: "outCubic"
    });
  }, [activeId, reduce]);

  return null;
}
