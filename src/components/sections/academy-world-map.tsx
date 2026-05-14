"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { sectionHallLabel } from "@/lib/section-halls";

const ease = [0.33, 1, 0.68, 1] as const;

type Pin = {
  id: string;
  label: string;
  sub: string;
  x: string;
  y: string;
  story: string;
};

const PINS: Pin[] = [
  {
    id: "egypt",
    label: "Egypt",
    sub: "Origin · Cairo",
    x: "54%",
    y: "46%",
    story:
      "Where the arc begins: curiosity sharpened into discipline—early builds, competitions, and the decision to pursue world-class computer science from a home base of relentless craft.",
  },
  {
    id: "arena",
    label: "Competitions",
    sub: "SeaPerch · IEEE · challenges",
    x: "52%",
    y: "52%",
    story:
      "Arenas that test engineering under pressure: robotics lanes, obstacle courses, and community recognition—each win framed as evidence, not ornament.",
  },
  {
    id: "archive",
    label: "Build archive",
    sub: "Projects · GitHub",
    x: "48%",
    y: "40%",
    story:
      "The living folio: repositories read as research documents—abstract, methodology, results—updated as the work evolves. This is the map’s mid-ocean trade route for shipping proof.",
  },
  {
    id: "stanford",
    label: "Stanford",
    sub: "Future anchor (west)",
    x: "14%",
    y: "38%",
    story:
      "A western anchor for research intensity and product impact—kept abstract here as a direction, not a claim. The path is built from artifacts and sustained depth.",
  },
  {
    id: "mit",
    label: "MIT",
    sub: "Future anchor (northeast)",
    x: "26%",
    y: "36%",
    story:
      "A symbol of uncompromising science and systems thinking. The portfolio treats MIT-level work as a bar for clarity: reproducibility, evaluation, and honest limits.",
  },
  {
    id: "harvard",
    label: "Harvard",
    sub: "Future anchor (northeast)",
    x: "29%",
    y: "33%",
    story:
      "Prestige paired with breadth—interdisciplinary signal and communication craft. The map keeps Harvard as a coordinate for long-horizon scholarship, not a trophy sticker.",
  },
];

export function AcademyWorldMap() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  const activePin = active ? PINS.find((p) => p.id === active) : null;

  return (
    <section
      id="atlas"
      aria-labelledby="atlas-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div className="shell-max">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduce ? 0.2 : 0.55, ease }}
        >
          <p className="section-hall-kicker">{sectionHallLabel.atlas}</p>
          <h2
            id="atlas-heading"
            className="font-display mt-2 text-[clamp(1.65rem,3.6vw+0.5rem,2.5rem)] font-semibold text-[var(--foreground)] sm:mt-3 sm:text-4xl"
          >
            The Scholar&apos;s Atlas
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-muted)] sm:text-base">
            Click each beacon: origin, arenas of merit, the build archive, and future anchors—connected as one journey, not scattered pins.
          </p>
        </motion.div>

        <motion.div
          className="relative mt-10 aspect-[21/10] w-full max-w-5xl overflow-hidden rounded-[var(--radius-xl)] border border-[color-mix(in_oklab,var(--accent)_18%,var(--card-border))] bg-[color-mix(in_oklab,var(--navy-mist)_40%,var(--background))] shadow-[var(--shadow-soft)] sm:mt-12"
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduce ? 0.2 : 0.62, delay: reduce ? 0 : 0.06, ease }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 45% 42%, rgba(15,45,36,0.35) 0%, transparent 55%), radial-gradient(ellipse 50% 40% at 72% 30%, rgba(165,28,48,0.08), transparent 50%), linear-gradient(165deg, #060a10 0%, #0a0807 45%, #080c14 100%)",
            }}
            aria-hidden
          />
          <svg className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] opacity-[0.22]" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <defs>
              <linearGradient id="mapRoute" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#c9a962" stopOpacity="0.35" />
                <stop offset="1" stopColor="#a51c30" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M 432 166 Q 420 200 416 187 Q 400 150 208 130"
              fill="none"
              stroke="url(#mapRoute)"
              strokeWidth="0.8"
              strokeDasharray="5 7"
              opacity="0.55"
            />
            <path
              d="M 416 187 L 384 144"
              fill="none"
              stroke="url(#mapRoute)"
              strokeWidth="0.65"
              opacity="0.45"
            />
            <path
              d="M 208 130 Q 140 118 112 132"
              fill="none"
              stroke="url(#mapRoute)"
              strokeWidth="0.65"
              opacity="0.4"
            />
            <path
              d="M 208 130 Q 232 118 232 118"
              fill="none"
              stroke="url(#mapRoute)"
              strokeWidth="0.55"
              opacity="0.38"
            />
          </svg>
          <svg className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] opacity-[0.16]" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <defs>
              <linearGradient id="mapCoast" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#c9a962" stopOpacity="0.35" />
                <stop offset="1" stopColor="#1a2433" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <path
              fill="url(#mapCoast)"
              d="M120 140 Q200 100 320 120 T520 100 Q640 90 720 130 L740 200 Q700 240 620 220 T400 230 Q260 240 160 200 Z"
              opacity="0.6"
            />
            <path fill="url(#mapCoast)" d="M380 80 Q460 60 540 90 L560 150 Q500 180 420 160 Z" opacity="0.45" />
          </svg>

          {PINS.map((pin) => (
            <button
              key={pin.id}
              type="button"
              style={{ left: pin.x, top: pin.y }}
              className="absolute z-[2] -translate-x-1/2 -translate-y-1/2 touch-manipulation outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              onClick={() => setActive((v) => (v === pin.id ? null : pin.id))}
              aria-expanded={active === pin.id}
              aria-label={`${pin.label}: ${pin.sub}`}
            >
              <span className="relative flex h-4 w-4 items-center justify-center sm:h-5 sm:w-5">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full bg-[rgba(201,169,98,0.45)] opacity-75 ${reduce ? "" : "animate-ping"}`}
                  style={reduce ? undefined : { animationDuration: "2.4s" }}
                />
                <span className="relative h-2.5 w-2.5 rounded-full border border-[color-mix(in_oklab,var(--accent)_60%,white)] bg-[color-mix(in_oklab,var(--accent-2)_40%,var(--accent))] shadow-[0_0_20px_rgba(201,169,98,0.5)] sm:h-3 sm:w-3" />
              </span>
            </button>
          ))}

          <AnimatePresence>
            {activePin ? (
              <motion.div
                key={activePin.id}
                role="dialog"
                aria-label={`${activePin.label} story`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.25, ease }}
                className="absolute bottom-4 left-4 right-4 z-[3] max-h-[min(48vh,320px)] overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_88%,black)] p-4 text-left shadow-[var(--shadow-soft)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:max-w-none sm:p-5"
              >
                <p className="font-display text-lg font-semibold text-[var(--foreground)]">{activePin.label}</p>
                <p className="mt-1 text-sm text-[var(--foreground-muted)]">{activePin.sub}</p>
                <p className="mt-3 text-sm leading-relaxed text-[color-mix(in_oklab,var(--foreground)_82%,var(--accent))]">{activePin.story}</p>
                <button
                  type="button"
                  className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] underline-offset-4 hover:underline"
                  onClick={() => setActive(null)}
                >
                  Close story
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
