"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ACADEMY_LOADING_COMPLETE } from "@/lib/academy-entry-events";
import { siteConfig } from "@/lib/site-config";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const minMs = reduce ? 160 : 520;
    const maxWait = reduce ? 520 : 1500;
    const start = performance.now();
    const done = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minMs - elapsed);
      window.setTimeout(() => setVisible(false), wait);
    };

    if (document.readyState === "complete") {
      done();
      return;
    }

    window.addEventListener("load", done, { once: true });
    const fallback = window.setTimeout(done, maxWait);
    return () => {
      window.removeEventListener("load", done);
      window.clearTimeout(fallback);
    };
  }, [reduce]);

  useEffect(() => {
    if (visible) return;
    window.dispatchEvent(new CustomEvent(ACADEMY_LOADING_COMPLETE));
  }, [visible]);

  const label = siteConfig.name;

  return (
    <AnimatePresence mode="wait">
      {visible ? (
        <motion.div
          key="loader"
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[var(--background)]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            filter: reduce ? "none" : "blur(6px)",
            transition: { duration: reduce ? 0.16 : 0.58, ease: easeOrganic },
          }}
        >
          <motion.div
            className="relative flex flex-col items-center gap-7 px-6 text-center"
            initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{
              opacity: 0,
              y: reduce ? 0 : -8,
              scale: reduce ? 1 : 0.97,
              filter: reduce ? "none" : "blur(8px)",
              transition: { duration: reduce ? 0.14 : 0.52, ease: easeOrganic },
            }}
            transition={{ duration: reduce ? 0.18 : 0.58, ease: easeOrganic }}
          >
            <div className="relative h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]">
              <motion.div
                className="absolute inset-0 rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-md"
                initial={{ opacity: 0.4, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduce ? 0.18 : 0.55, ease: easeOrganic }}
              />
              <motion.div
                className="absolute -inset-8 rounded-[30px] bg-[radial-gradient(circle_at_30%_30%,rgba(201,169,98,0.32),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(165,28,48,0.2),transparent_58%)] blur-2xl"
                aria-hidden
                animate={
                  reduce
                    ? { opacity: 0.55 }
                    : { opacity: [0.42, 0.78, 0.42], scale: [0.97, 1.03, 0.97] }
                }
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative flex h-full w-full items-center justify-center">
                <span className="font-display text-xs font-semibold tracking-[0.32em] text-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] sm:text-sm">BS</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="text-[0.62rem] font-medium tracking-[0.32em] text-[var(--foreground-muted)] sm:text-xs">LOADING</p>
              <p className="sr-only">{label}</p>
              <div aria-hidden className="flex flex-wrap justify-center gap-x-[0.15em]">
                {label.split("").map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    className="font-display inline-block text-lg font-medium tracking-tight text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))] sm:text-xl"
                    initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.1 + i * 0.034 + (i % 3) * 0.012,
                      duration: reduce ? 0.14 : 0.48,
                      ease: easeOrganic,
                    }}
                  >
                    {char === " " ? "\u00a0" : char}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
