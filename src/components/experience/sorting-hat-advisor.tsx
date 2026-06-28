"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GraduationCap, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { getSortingHatReply, sortingHatSuggestedQuestions } from "@/lib/sorting-hat-advisor";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

export function SortingHatAdvisor() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<string | null>(null);
  const [mentorGlow, setMentorGlow] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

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

  useEffect(() => {
    if (!open) {
      setReply(null);
      setQuestion("");
    }
  }, [open]);

  const submit = useCallback(() => {
    const text = question.trim() || sortingHatSuggestedQuestions[0];
    setReply(getSortingHatReply(text));
    if (!reduce) {
      setMentorGlow(true);
      window.setTimeout(() => setMentorGlow(false), 1600);
    }
  }, [question, reduce]);

  const askPreset = useCallback((q: string) => {
    setQuestion(q);
    setReply(getSortingHatReply(q));
    if (!reduce) {
      setMentorGlow(true);
      window.setTimeout(() => setMentorGlow(false), 1600);
    }
  }, [reduce]);

  return (
    <>
      <div id="mentor-hat" className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-[135] md:bottom-8 md:left-8">
        <motion.div animate={reduce ? {} : { y: [0, -5, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
          <motion.button
          type="button"
          aria-expanded={open}
          aria-controls={open ? titleId : undefined}
          onClick={() => {
            setOpen((v) => {
              const next = !v;
              if (next) {
                window.requestAnimationFrame(() =>
                  panelRef.current?.querySelector<HTMLElement>("textarea")?.focus(),
                );
              }
              return next;
            });
          }}
          whileTap={reduce ? {} : { scale: 0.96 }}
          className={`group relative flex min-h-12 min-w-12 touch-manipulation items-center justify-center rounded-full border bg-[color-mix(in_oklab,var(--background)_88%,white)] px-3 py-3 text-[var(--accent)] shadow-[var(--shadow-soft)] backdrop-blur-xl transition-[box-shadow,border-color] duration-500 md:gap-2 md:px-4 focus-ring-premium ${
            mentorGlow && !reduce
              ? "border-[color-mix(in_oklab,var(--accent)_55%,white_18%)] shadow-[0_0_44px_-10px_rgba(201,169,98,0.42)] ring-2 ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
              : "border-[color-mix(in_oklab,var(--accent)_28%,var(--card-border))] hover:border-[color-mix(in_oklab,var(--accent)_40%,white_12%)] hover:shadow-[0_0_36px_-14px_rgba(196,163,90,0.22)]"
          }`}
          aria-label="Open The Sorting Hat advisor"
        >
          <span
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-white/[0.04]"
            aria-hidden
          >
            <svg viewBox="0 0 32 28" className="h-5 w-5" fill="none">
              <path
                d="M3 20 Q16 2 29 20"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <path d="M1 20 h30" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
              <path d="M10 20 v3 M22 20 v3" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />
            </svg>
            <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(196,163,90,0.2),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </span>
          <span className="hidden max-w-[10rem] truncate pl-1 text-left text-xs font-semibold tracking-tight text-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] sm:inline">
            The Sorting Hat
          </span>
        </motion.button>
        </motion.div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="presentation"
            className="fixed inset-0 z-[133] bg-black/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.12 : 0.32, ease: easeOrganic }}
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
            className="fixed inset-x-3 bottom-[max(5.5rem,env(safe-area-inset-bottom))] z-[137] mx-auto flex max-h-[min(78vh,620px)] w-full max-w-lg flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_94%,white)] shadow-[var(--shadow-soft)] backdrop-blur-xl md:inset-x-auto md:right-auto md:bottom-28 md:left-8"
            initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: reduce ? 0 : 10, filter: reduce ? "none" : "blur(8px)" }}
            transition={{ duration: reduce ? 0.14 : 0.42, ease: easeOrganic }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 sm:px-5">
              <p id={titleId} className="font-display flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--foreground)]">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                The Sorting Hat
              </p>
              <span className="hidden text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--foreground-muted)] sm:inline">
                Scholarly mentor
              </span>
              <button
                type="button"
                aria-label="Close advisor"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 text-[var(--foreground-muted)] transition-colors hover:bg-white/[0.06] hover:text-[var(--foreground)] focus-ring-premium"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Advisory prompts</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {sortingHatSuggestedQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => askPreset(q)}
                    className="rounded-full border border-[var(--card-border)] bg-white/[0.04] px-3 py-2 text-left text-[0.7rem] font-medium leading-snug text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))] transition-colors hover:border-[color-mix(in_oklab,var(--accent)_28%,white_10%)] focus-ring-premium sm:text-xs"
                  >
                    {q}
                  </button>
                ))}
              </div>

              <label className="mt-5 block">
                <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Your question</span>
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  rows={2}
                  placeholder="One line is enough."
                  className="mt-2 w-full resize-y rounded-xl border border-[var(--card-border)] bg-white/[0.03] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus-ring-premium"
                />
              </label>

              <button
                type="button"
                onClick={submit}
                className="btn-premium-primary mt-3 inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] px-4 text-sm font-semibold text-[var(--background)] focus-ring-premium"
              >
                Request counsel
              </button>

              {reply ? (
                <motion.div
                  key={reply.slice(0, 40)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: easeOrganic }}
                  className="mt-5 rounded-xl border border-[color-mix(in_oklab,var(--accent)_18%,var(--card-border))] bg-[color-mix(in_oklab,var(--background)_92%,var(--surface-walnut))] p-4 shadow-[0_0_40px_-20px_rgba(201,169,98,0.12)]"
                >
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Counsel</p>
                  <p
                    className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_92%,white)] [text-shadow:0_0_24px_rgba(201,169,98,0.12)]"
                  >
                    {reply}
                  </p>
                </motion.div>
              ) : (
                <p className="mt-5 text-center text-xs leading-relaxed text-[var(--foreground-muted)]">
                  Structured guidance only—no live model calls. Answers are synthesized from your portfolio framing.
                </p>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );

}
