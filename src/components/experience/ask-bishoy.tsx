"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { askBishoyEntries } from "@/lib/ask-bishoy-data";

import { usePortfolioExperience } from "@/components/providers/portfolio-experience-context";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

export function AskBishoy() {
  const reduce = useReducedMotion();
  const { aiMentorOpen: open, setAiMentorOpen: setOpen } = usePortfolioExperience();
  const [activeId, setActiveId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const active = askBishoyEntries.find((e) => e.id === activeId) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const focusFirst = useCallback(() => {
    window.requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    });
  }, []);

  return (
    <>
      <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[135] md:bottom-8 md:right-8">
        <motion.button
          type="button"
          aria-expanded={open}
          aria-controls={open ? titleId : undefined}
          onClick={() => {
            setOpen((v) => !v);
            if (!open) focusFirst();
          }}
          whileTap={reduce ? {} : { scale: 0.96 }}
          className="group flex min-h-12 min-w-12 touch-manipulation items-center justify-center rounded-full border border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_82%,white)] px-4 py-3 text-sm font-semibold text-white/90 shadow-[var(--shadow-soft)] backdrop-blur-xl transition-[box-shadow,border-color] hover:border-white/18 hover:shadow-[0_0_40px_-14px_rgba(59,130,246,0.35)] md:min-h-0 md:gap-2"
        >
          <Sparkles className="h-5 w-5 text-[var(--accent)]" aria-hidden />
          <span className="hidden md:inline">Ask Beshoy</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="presentation"
            className="fixed inset-0 z-[134] bg-black/60 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.12 : 0.35, ease: easeOrganic }}
            onClick={() => setOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="fixed inset-x-3 bottom-[max(5.5rem,env(safe-area-inset-bottom))] z-[136] mx-auto max-h-[min(76vh,600px)] w-full max-w-lg overflow-hidden rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_92%,white)] shadow-[var(--shadow-soft)] backdrop-blur-xl md:inset-x-auto md:left-auto md:right-8 md:bottom-28 md:max-h-[min(74vh,580px)]"
            initial={{ opacity: 0, y: reduce ? 0 : 16, filter: reduce ? "none" : "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
            transition={{ duration: reduce ? 0.15 : 0.45, ease: easeOrganic }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 sm:px-5">
              <p id={titleId} className="font-display flex items-center gap-2 text-sm font-semibold tracking-tight text-white">
                <MessageCircle className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                Ask Beshoy
              </p>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-4 py-4 sm:px-5">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/40">Prompt</p>
              <div
                className="mt-2 rounded-2xl border border-[var(--card-border)] bg-white/[0.03] px-4 py-3.5 text-sm text-white/40 backdrop-blur-md"
                aria-hidden
              >
                What would you like to know?
              </div>
              <p className="mt-4 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/40">Suggested</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {askBishoyEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActiveId(entry.id)}
                    className={`rounded-full border px-3 py-2 text-left text-xs font-medium transition-colors sm:text-[0.8rem] ${
                      activeId === entry.id
                        ? "border-white/20 bg-white/[0.1] text-white shadow-[0_0_28px_-12px_rgba(59,130,246,0.35)]"
                        : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/15 hover:text-white"
                    }`}
                  >
                    {entry.question}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-white/[0.06] bg-black/20 px-4 py-4 sm:px-5 sm:py-5">
              <AnimatePresence mode="wait">
                {active ? (
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: reduce ? 0 : 10, filter: reduce ? "none" : "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: reduce ? 0 : -6, filter: reduce ? "none" : "blur(6px)" }}
                    transition={{ duration: reduce ? 0.12 : 0.42, ease: easeOrganic }}
                    className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-4 shadow-[0_0_48px_-24px_rgba(59,130,246,0.25)] sm:p-5"
                  >
                    <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/38">Thought</p>
                    <p className="mt-2 text-sm leading-[1.7] text-white/78 sm:text-[0.9375rem]">{active.answer}</p>
                  </motion.div>
                ) : (
                  <motion.p
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-sm text-white/45"
                  >
                    Tap a suggestion—responses appear as cards, not a chat thread.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
