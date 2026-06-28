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
};

const PINS: Pin[] = [
  { id: "egypt", label: "Egypt", sub: "Home · Cairo", x: "54%", y: "46%" },
  { id: "mit", label: "MIT", sub: "Future destination", x: "26%", y: "36%" },
  { id: "harvard", label: "Harvard", sub: "Future destination", x: "27%", y: "34%" },
  { id: "stanford", label: "Stanford", sub: "Future destination", x: "14%", y: "38%" },
  { id: "arena", label: "Competitions", sub: "SeaPerch · IEEE · challenges", x: "52%", y: "52%" },
];

export function AcademyWorldMap() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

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
            Glowing markers trace origins, arenas of competition, and the universities that anchor the long arc ahead.
          </p>
        </motion.div>

        <motion.div
          className="relative mt-10 aspect-[13/10] sm:aspect-[21/10] w-full max-w-5xl overflow-hidden rounded-[var(--radius-xl)] border border-[color-mix(in_oklab,var(--accent)_18%,var(--card-border))] bg-[color-mix(in_oklab,var(--navy-mist)_40%,var(--background))] shadow-[var(--shadow-soft)] sm:mt-12"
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
          <svg className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] opacity-[0.18]" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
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
            <path
              fill="url(#mapCoast)"
              d="M380 80 Q460 60 540 90 L560 150 Q500 180 420 160 Z"
              opacity="0.45"
            />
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
            {active ? (
              <motion.div
                key={active}
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.25, ease }}
                className="absolute bottom-4 left-4 right-4 z-[3] rounded-2xl border border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_88%,black)] p-4 text-left shadow-[var(--shadow-soft)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm sm:p-5"
              >
                {(() => {
                  const pin = PINS.find((p) => p.id === active);
                  if (!pin) return null;
                  return (
                    <>
                      <p className="font-display text-lg font-semibold text-[var(--foreground)]">{pin.label}</p>
                      <p className="mt-1 text-sm text-[var(--foreground-muted)]">{pin.sub}</p>
                    </>
                  );
                })()}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
