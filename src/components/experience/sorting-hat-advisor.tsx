"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { GraduationCap, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useAcademyProgress } from "@/components/providers/academy-progress-context";
import {
  getArchetypeProfile,
  getCareerSimulatorRoadmap,
  getFutureSimulation,
  getSortingHatReply,
  pathQuizSteps,
  resolveAcademyArchetype,
  sortingHatSuggestedQuestions,
  type AcademyArchetype,
  type PathQuizChoice,
} from "@/lib/sorting-hat-advisor";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

type Tab = "counsel" | "path" | "career" | "future";

function scrollToId(lenis: ReturnType<typeof useLenis>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const nav = 72 + 12;
  if (lenis) {
    lenis.scrollTo(el, { offset: -nav, duration: 0.95, easing: (t) => 1 - (1 - t) ** 3 });
    return;
  }
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SortingHatAdvisor() {
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const { recordInteraction } = useAcademyProgress();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("counsel");
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<string | null>(null);
  const [mentorGlow, setMentorGlow] = useState(false);
  const [pathStep, setPathStep] = useState(0);
  const [pathPicks, setPathPicks] = useState<(PathQuizChoice | null)[]>([null, null, null]);
  const [pathResult, setPathResult] = useState<AcademyArchetype | null>(null);
  const [careerGoal, setCareerGoal] = useState("");
  const [careerOut, setCareerOut] = useState<string | null>(null);
  const [futureOut, setFutureOut] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const lastHatOpenXp = useRef(0);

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
      setCareerOut(null);
      setFutureOut(null);
      setPathStep(0);
      setPathPicks([null, null, null]);
      setPathResult(null);
      setTab("counsel");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const now = Date.now();
    if (now - lastHatOpenXp.current < 90_000) return;
    lastHatOpenXp.current = now;
    recordInteraction("hat_open");
  }, [open, recordInteraction]);

  const pulseGlow = useCallback(() => {
    if (reduce) return;
    setMentorGlow(true);
    window.setTimeout(() => setMentorGlow(false), 1600);
  }, [reduce]);

  const submit = useCallback(() => {
    const text = question.trim() || sortingHatSuggestedQuestions[0];
    setReply(getSortingHatReply(text));
    recordInteraction("hat_counsel");
    pulseGlow();
  }, [question, recordInteraction, pulseGlow]);

  const askPreset = useCallback(
    (q: string) => {
      setQuestion(q);
      setReply(getSortingHatReply(q));
      recordInteraction("hat_counsel");
      pulseGlow();
    },
    [recordInteraction, pulseGlow],
  );

  const pickPathOption = (choice: PathQuizChoice) => {
    setPathPicks((prev) => {
      const next = [...prev] as (PathQuizChoice | null)[];
      next[pathStep] = choice;
      if (pathStep === 2 && next[0] && next[1]) {
        const a = resolveAcademyArchetype(next[0], next[1], choice);
        queueMicrotask(() => {
          setPathResult(a);
          setPathStep(3);
          recordInteraction("path_complete");
          pulseGlow();
        });
      }
      return next;
    });
    if (pathStep < 2) setPathStep((s) => s + 1);
  };

  const runCareer = () => {
    setCareerOut(getCareerSimulatorRoadmap(careerGoal));
    recordInteraction("hat_counsel");
    pulseGlow();
  };

  const runFuture = () => {
    setFutureOut(getFutureSimulation(pathResult));
    recordInteraction("future_sim");
    pulseGlow();
  };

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
                    panelRef.current?.querySelector<HTMLElement>("textarea, button")?.focus(),
                  );
                }
                return next;
              });
            }}
            whileTap={reduce ? {} : { scale: 0.96 }}
            className={`group relative flex min-h-12 min-w-12 touch-manipulation items-center justify-center rounded-full border bg-[color-mix(in_oklab,var(--background)_88%,white)] px-3 py-3 text-[var(--accent)] shadow-[var(--shadow-soft)] backdrop-blur-xl transition-[box-shadow,border-color] duration-500 md:gap-2 md:px-4 ${
              mentorGlow && !reduce
                ? "border-[color-mix(in_oklab,var(--accent)_55%,white_18%)] shadow-[0_0_44px_-10px_rgba(201,169,98,0.42)] ring-2 ring-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                : "border-[color-mix(in_oklab,var(--accent)_28%,var(--card-border))] hover:border-[color-mix(in_oklab,var(--accent)_40%,white_12%)] hover:shadow-[0_0_36px_-14px_rgba(196,163,90,0.22)]"
            }`}
            aria-label="Open the Academy mentor"
          >
            <span
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-white/[0.04]"
              aria-hidden
            >
              <svg viewBox="0 0 32 28" className="h-5 w-5" fill="none">
                <path d="M3 20 Q16 2 29 20" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                <path d="M1 20 h30" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
                <path d="M10 20 v3 M22 20 v3" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />
              </svg>
              <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(196,163,90,0.2),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </span>
            <span className="hidden max-w-[10rem] truncate pl-1 text-left text-xs font-semibold tracking-tight text-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] sm:inline">
              Academy mentor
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
            className="fixed inset-x-3 bottom-[max(5.5rem,env(safe-area-inset-bottom))] z-[137] mx-auto flex max-h-[min(82vh,680px)] w-full max-w-lg flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_94%,white)] shadow-[var(--shadow-soft)] backdrop-blur-xl md:inset-x-auto md:bottom-28 md:left-8 md:max-w-[min(100vw-2rem,28rem)]"
            initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: reduce ? 0 : 10, filter: reduce ? "none" : "blur(8px)" }}
            transition={{ duration: reduce ? 0.14 : 0.42, ease: easeOrganic }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 sm:px-5">
              <p id={titleId} className="font-display flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--foreground)]">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                Academy mentor
              </p>
              <button
                type="button"
                aria-label="Close mentor"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 text-[var(--foreground-muted)] transition-colors hover:bg-white/[0.06] hover:text-[var(--foreground)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex shrink-0 gap-1 border-b border-white/[0.05] px-2 py-2 sm:px-3">
              {(
                [
                  ["counsel", "Counsel"],
                  ["path", "Your path"],
                  ["career", "Roadmap"],
                  ["future", "Future"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`min-h-9 flex-1 rounded-lg px-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors sm:text-xs ${
                    tab === id
                      ? "bg-white/[0.08] text-[var(--foreground)]"
                      : "text-[var(--foreground-muted)] hover:bg-white/[0.04] hover:text-[var(--foreground)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
              {tab === "counsel" ? (
                <>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Quick prompts</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sortingHatSuggestedQuestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => askPreset(q)}
                        className="rounded-full border border-[var(--card-border)] bg-white/[0.04] px-3 py-2 text-left text-[0.7rem] font-medium leading-snug text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))] transition-colors hover:border-[color-mix(in_oklab,var(--accent)_28%,white_10%)] sm:text-xs"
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
                      className="mt-2 w-full resize-y rounded-xl border border-[var(--card-border)] bg-white/[0.03] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={submit}
                    className="btn-premium-primary mt-3 inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] px-4 text-sm font-semibold text-[var(--background)]"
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
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_92%,white)]">
                        {reply}
                      </p>
                    </motion.div>
                  ) : (
                    <p className="mt-5 text-center text-xs leading-relaxed text-[var(--foreground-muted)]">
                      Rule-based guidance — no live model. Answers match your portfolio framing.
                    </p>
                  )}
                </>
              ) : null}

              {tab === "path" ? (
                <div className="space-y-4">
                  {pathStep < 3 ? (
                    <>
                      <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                        Step {pathStep + 1} of 3
                      </p>
                      <p className="font-display text-base font-semibold text-[var(--foreground)]">{pathQuizSteps[pathStep].prompt}</p>
                      <div className="flex flex-col gap-2">
                        {pathQuizSteps[pathStep].options.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => pickPathOption(opt.id)}
                            className="rounded-xl border border-[var(--card-border)] bg-white/[0.03] px-4 py-3 text-left text-sm leading-snug text-[color-mix(in_oklab,var(--foreground)_90%,var(--accent))] transition-colors hover:border-[color-mix(in_oklab,var(--accent)_30%,white_10%)] hover:bg-white/[0.05]"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : pathResult ? (
                    <>
                      {(() => {
                        const profile = getArchetypeProfile(pathResult);
                        return (
                          <>
                            <div className="flex items-start gap-2">
                              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
                              <div>
                                <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Your academy path</p>
                                <p className="font-display mt-1 text-lg font-semibold text-[var(--foreground)]">{profile.title}</p>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-muted)]">{profile.tagline}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Missions</p>
                              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_88%,white)]">
                                {profile.missions.map((m) => (
                                  <li key={m}>{m}</li>
                                ))}
                              </ol>
                            </div>
                            <div>
                              <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Explore on site</p>
                              <div className="mt-2 flex flex-wrap gap-2">
                                {profile.anchors.map((a) => (
                                  <button
                                    key={a.id}
                                    type="button"
                                    onClick={() => scrollToId(lenis, a.id)}
                                    className="rounded-full border border-[color-mix(in_oklab,var(--accent)_28%,var(--card-border))] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                                  >
                                    {a.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setPathStep(0);
                                setPathPicks([null, null, null]);
                                setPathResult(null);
                              }}
                              className="w-full rounded-xl border border-[var(--card-border)] py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--foreground-muted)] transition-colors hover:bg-white/[0.04]"
                            >
                              Retake path
                            </button>
                          </>
                        );
                      })()}
                    </>
                  ) : null}
                </div>
              ) : null}

              {tab === "career" ? (
                <div className="space-y-3">
                  <p className="text-sm text-[var(--foreground-muted)]">
                    Describe a north star (e.g. “MIT CS student”, “AI research internship”, “indie game on Steam”).
                  </p>
                  <textarea
                    value={careerGoal}
                    onChange={(e) => setCareerGoal(e.target.value)}
                    rows={3}
                    className="w-full resize-y rounded-xl border border-[var(--card-border)] bg-white/[0.03] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                    placeholder="I want to become…"
                  />
                  <button
                    type="button"
                    onClick={runCareer}
                    className="btn-premium-primary inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] px-4 text-sm font-semibold text-[var(--background)]"
                  >
                    Generate roadmap
                  </button>
                  {careerOut ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl border border-[color-mix(in_oklab,var(--accent)_18%,var(--card-border))] bg-[color-mix(in_oklab,var(--background)_92%,var(--surface-walnut))] p-4"
                    >
                      <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Roadmap</p>
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_92%,white)]">{careerOut}</p>
                    </motion.div>
                  ) : null}
                </div>
              ) : null}

              {tab === "future" ? (
                <div className="space-y-3">
                  <p className="text-sm text-[var(--foreground-muted)]">
                    A calm, imagined arc — not prediction. Complete <span className="text-[var(--foreground)]">Your path</span> first for a
                    tighter match (optional).
                  </p>
                  <button
                    type="button"
                    onClick={runFuture}
                    className="btn-premium-primary inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] bg-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] px-4 text-sm font-semibold text-[var(--background)]"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden />
                    See my future (simulation)
                  </button>
                  {futureOut ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl border border-[color-mix(in_oklab,var(--accent)_18%,var(--card-border))] bg-[color-mix(in_oklab,var(--background)_92%,var(--surface-walnut))] p-4"
                    >
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_92%,white)]">{futureOut}</p>
                    </motion.div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
