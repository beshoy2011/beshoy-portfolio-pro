"use client";

import { useActiveSection } from "@/components/providers/active-section-context";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const SPELL_MS = 520;

/**
 * Fast, subtle blur → focus + ink-like veil when the active section changes while scrolling.
 */
export function SectionSpellBridge() {
  const reduce = useReducedMotion();
  const activeId = useActiveSection();
  const prev = useRef<string | null>(null);
  const first = useRef(true);
  const timeoutRef = useRef<number>(0);

  useEffect(() => {
    if (reduce) return;
    const key = activeId ?? "home";
    if (first.current) {
      first.current = false;
      prev.current = key;
      return;
    }
    if (prev.current === key) return;
    prev.current = key;

    const main = document.getElementById("main");
    if (!main) return;

    window.clearTimeout(timeoutRef.current);
    main.classList.remove("spell-section-bridge");
    void main.offsetWidth;
    main.classList.add("spell-section-bridge");
    timeoutRef.current = window.setTimeout(() => {
      main.classList.remove("spell-section-bridge");
    }, SPELL_MS);
  }, [activeId, reduce]);

  return null;
}
