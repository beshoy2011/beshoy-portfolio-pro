"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ACADEMY_ENTRY_TRANSFORMATION_COMPLETE,
  ACADEMY_INTRO_FINISHED,
  ACADEMY_INTRO_STORAGE_KEY,
  ACADEMY_LOADING_COMPLETE,
} from "@/lib/academy-entry-events";

const easeCinematic = [0.22, 1, 0.36, 1] as const;

const PLAY_MS = 2480;

/**
 * One-shot cinematic bridge after loading + intro: particles, faint sigils, mist, gentle “dolly” feel.
 * Mounts before `AcademyIntro` / `LoadingScreen` so events are never missed.
 */
export function AcademyEntryTransformation() {
  const reduce = useReducedMotion();
  const loadingDone = useRef(false);
  const introDone = useRef(false);
  const played = useRef(false);
  const completeFired = useRef(false);
  const [active, setActive] = useState(false);

  const emitComplete = useCallback(() => {
    if (completeFired.current || typeof window === "undefined") return;
    completeFired.current = true;
    window.dispatchEvent(new CustomEvent(ACADEMY_ENTRY_TRANSFORMATION_COMPLETE));
  }, []);

  const tryStart = useCallback(() => {
    if (played.current || !loadingDone.current || !introDone.current) return;
    played.current = true;
    if (reduce) {
      emitComplete();
      return;
    }
    setActive(true);
  }, [reduce, emitComplete]);

  useEffect(() => {
    const onLoad = () => {
      loadingDone.current = true;
      tryStart();
    };
    const onIntro = () => {
      introDone.current = true;
      tryStart();
    };
    window.addEventListener(ACADEMY_LOADING_COMPLETE, onLoad);
    window.addEventListener(ACADEMY_INTRO_FINISHED, onIntro);

    if (typeof window !== "undefined") {
      if (window.sessionStorage.getItem(ACADEMY_INTRO_STORAGE_KEY) === "1") {
        introDone.current = true;
      }
      if (document.readyState === "complete") {
        loadingDone.current = true;
      }
    }
    tryStart();

    return () => {
      window.removeEventListener(ACADEMY_LOADING_COMPLETE, onLoad);
      window.removeEventListener(ACADEMY_INTRO_FINISHED, onIntro);
    };
  }, [tryStart]);

  useEffect(() => {
    if (!active || reduce) return;
    const root = document.getElementById("site-stage");
    if (root) root.dataset.entryTransform = "playing";
    const id = window.setTimeout(() => setActive(false), PLAY_MS);
    return () => {
      window.clearTimeout(id);
      if (root) delete root.dataset.entryTransform;
    };
  }, [active, reduce]);

  const handleExitComplete = useCallback(() => {
    emitComplete();
  }, [emitComplete]);

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {active ? (
        <motion.div
          key="academy-entry-transform"
          className="pointer-events-none fixed inset-0 z-[118] overflow-hidden"
          aria-hidden
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.52, ease: easeCinematic } }}
        >
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_38%,rgba(201,169,98,0.14),transparent_62%),radial-gradient(ellipse_90%_70%_at_50%_100%,rgba(10,8,7,0.55),transparent_58%)]"
            initial={{ opacity: 0.35 }}
            animate={{ opacity: [0.35, 0.55, 0.2] }}
            transition={{ duration: 2.15, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cg fill='none' stroke='%23c9a962' stroke-width='0.25' opacity='0.35'%3E%3Cpath d='M100 20 L170 60 L170 140 L100 180 L30 140 L30 60 Z'/%3E%3Cpath d='M100 48 L148 76 L148 124 L100 152 L52 124 L52 76 Z'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "min(42vw,280px)",
              maskImage: "radial-gradient(ellipse 70% 55% at 50% 40%, black 0%, transparent 70%)",
            }}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: [0, 0.14, 0.06, 0], scale: [1.06, 1, 0.98] }}
            transition={{ duration: 2.05, ease: easeCinematic }}
          />
          <motion.div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `repeating-linear-gradient(105deg, transparent 0px, transparent 40px, rgba(201,169,98,0.12) 41px, transparent 42px)`,
              maskImage: "radial-gradient(ellipse 80% 50% at 50% 35%, black 0%, transparent 72%)",
            }}
            initial={{ opacity: 0.04 }}
            animate={{ opacity: [0.04, 0.09, 0.03] }}
            transition={{ duration: 1.9, ease: "easeInOut" }}
          />

          {Array.from({ length: 48 }).map((_, i) => {
            const left = (i * 37) % 100;
            const top = (i * 23 + 17) % 100;
            return (
              <motion.span
                key={i}
                className="absolute rounded-full bg-[rgba(201,169,98,0.55)]"
                style={{
                  width: 1 + (i % 3),
                  height: 1 + (i % 3),
                  left: `${left}%`,
                  top: `${top}%`,
                }}
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{
                  x: `${(50 - left) * 0.35}vw`,
                  y: `${(38 - top) * 0.28}vh`,
                  opacity: [0, 0.55, 0.2, 0],
                }}
                transition={{
                  duration: 1.85 + (i % 5) * 0.04,
                  delay: i * 0.012,
                  ease: easeCinematic,
                }}
              />
            );
          })}

          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.045, filter: "blur(0px)" }}
            animate={{ scale: [1.045, 1.01, 1], filter: ["blur(0px)", "blur(1px)", "blur(0px)"] }}
            transition={{ duration: 2.1, ease: easeCinematic }}
            style={{
              boxShadow: "inset 0 0 120px rgba(0,0,0,0.45)",
              mixBlendMode: "soft-light",
            }}
          />

          <motion.div
            className="absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_42%,rgba(246,241,230,0.06),transparent_70%)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.45, 0] }}
            transition={{ duration: 1.65, delay: 0.35, ease: "easeOut" }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

