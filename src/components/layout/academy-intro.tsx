"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ACADEMY_INTRO_FINISHED, ACADEMY_INTRO_STORAGE_KEY } from "@/lib/academy-entry-events";
import { academyWelcomeLine, heroRoleLine, heroTagline } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
const ease = [0.22, 1, 0.36, 1] as const;

type Timings = {
  curtainStart: number;
  curtainDuration: number;
  crests: number;
  name: number;
  role: number;
  tag: number;
  doors: number;
  dismiss: number;
};

const TIMINGS_MOBILE: Timings = {
  curtainStart: 350,
  curtainDuration: 1600,
  crests: 900,
  name: 2600,
  role: 3400,
  tag: 4200,
  doors: 5200,
  dismiss: 6600,
};

const TIMINGS_DESKTOP: Timings = {
  curtainStart: 500,
  curtainDuration: 2800,
  crests: 1400,
  name: 4400,
  role: 5600,
  tag: 6800,
  doors: 8200,
  dismiss: 10200,
};

function pickTimings(): Timings {
  if (typeof window === "undefined") return TIMINGS_DESKTOP;
  return window.innerWidth < 768 ? TIMINGS_MOBILE : TIMINGS_DESKTOP;
}

function useIntroHum(active: boolean, reduce: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!active || reduce || typeof window === "undefined") return;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    ctxRef.current = ctx;
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.018 * w) / 1.02;
      d[i] = last * 1.8;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 380;
    const g = ctx.createGain();
    g.gain.value = 0.0001;
    src.connect(f);
    f.connect(g);
    g.connect(ctx.destination);
    src.start();
    g.gain.exponentialRampToValueAtTime(0.012, ctx.currentTime + 1.4);
    void ctx.resume();
    return () => {
      try {
        src.stop();
      } catch {
        /* */
      }
      void ctx.close();
      ctxRef.current = null;
    };
  }, [active, reduce]);
}

function VelvetCurtain({
  side,
  open,
  durationMs,
}: {
  side: "left" | "right";
  open: boolean;
  durationMs: number;
}) {
  const fold =
    side === "left"
      ? `repeating-linear-gradient(90deg,
          rgba(0,0,0,0.22) 0px,
          rgba(0,0,0,0.22) 2px,
          transparent 2px,
          transparent 14px,
          rgba(255,255,255,0.04) 14px,
          rgba(255,255,255,0.04) 15px)`
      : `repeating-linear-gradient(-90deg,
          rgba(0,0,0,0.22) 0px,
          rgba(0,0,0,0.22) 2px,
          transparent 2px,
          transparent 14px,
          rgba(255,255,255,0.04) 14px,
          rgba(255,255,255,0.04) 15px)`;

  return (
    <motion.div
      className={`pointer-events-none fixed inset-y-0 z-[162] w-1/2 max-w-[50vw] ${
        side === "left" ? "left-0 origin-right" : "right-0 origin-left"
      }`}
      initial={{ x: 0 }}
      animate={{ x: open ? (side === "left" ? "-58%" : "58%") : 0 }}
      transition={{ duration: durationMs / 1000, ease }}
      style={{
        background: `
          ${fold},
          linear-gradient(${side === "left" ? "90deg" : "270deg"},
            #1a0508 0%,
            #4a0f18 18%,
            #2d0810 38%,
            #5c1422 52%,
            #2d0810 72%,
            #140306 100%
          )
        `,
        boxShadow:
          side === "left"
            ? "inset -12px 0 32px rgba(0,0,0,0.75), 0 0 0 1px rgba(201,169,98,0.18)"
            : "inset 12px 0 32px rgba(0,0,0,0.75), 0 0 0 1px rgba(201,169,98,0.18)",
      }}
      aria-hidden
    >
      <div
        className={`pointer-events-none absolute inset-y-6 ${side === "left" ? "right-1 w-1" : "left-1 w-1"} rounded-full bg-gradient-to-b from-transparent via-[rgba(201,169,98,0.55)] to-transparent opacity-80`}
      />
    </motion.div>
  );
}

function FloatingCrest({
  uid,
  style,
  delayMs,
  reduce,
  parallax,
}: {
  uid: string;
  style: React.CSSProperties;
  delayMs: number;
  reduce: boolean;
  parallax: { x: number; y: number };
}) {
  const gid = `crest-${uid}`;
  return (
    <motion.div
      className="pointer-events-none absolute z-[158] h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24"
      style={{
        ...style,
        x: reduce ? 0 : parallax.x * 10,
        y: reduce ? 0 : parallax.y * 8,
      }}
      initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: reduce ? 0 : [0, 4, -3, 0] }}
      transition={{
        opacity: { delay: delayMs / 1000, duration: 0.7, ease },
        scale: { delay: delayMs / 1000, duration: 0.7, ease },
        rotate: { duration: 14, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-[0_0_20px_rgba(201,169,98,0.35)]" fill="none" aria-hidden>
        <defs>
          <linearGradient id={`${gid}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#c9a962" stopOpacity="0.95" />
            <stop offset="1" stopColor="#a51c30" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <path
          d="M40 6 L62 18 L62 42 L40 74 L18 42 L18 18 Z"
          stroke={`url(#${gid}-g)`}
          strokeWidth="1.2"
          fill="rgba(10,8,7,0.5)"
        />
        <circle cx="40" cy="34" r="10" stroke={`url(#${gid}-g)`} strokeWidth="0.6" opacity="0.5" />
      </svg>
    </motion.div>
  );
}

export function AcademyIntro() {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const [phase, setPhase] = useState<"idle" | "playing" | "exiting" | "done">("idle");
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [crestsVisible, setCrestsVisible] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [dolly, setDolly] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [timings, setTimings] = useState<Timings>(TIMINGS_DESKTOP);
  const timers = useRef<number[]>([]);
  const dismissed = useRef(false);
  const introFinishedEventSent = useRef(false);

  useIntroHum(phase === "playing" && !reduce, Boolean(reduce));

  useEffect(() => {
    if (phase !== "done") {
      introFinishedEventSent.current = false;
      return;
    }
    if (introFinishedEventSent.current || typeof window === "undefined") return;
    introFinishedEventSent.current = true;
    window.dispatchEvent(new CustomEvent(ACADEMY_INTRO_FINISHED));
  }, [phase]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  const dismiss = useCallback(
    (remember: boolean) => {
      if (dismissed.current) return;
      dismissed.current = true;
      clearTimers();
      if (remember && typeof window !== "undefined") {
        sessionStorage.setItem(ACADEMY_INTRO_STORAGE_KEY, "1");
      }
      setPhase((p) => (p === "done" ? "done" : "exiting"));
      window.setTimeout(() => setPhase("done"), 520);
    },
    [clearTimers],
  );

  useEffect(() => {
    if (reduce) {
      setPhase("done");
      return;
    }
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.has("nointro")) {
      sessionStorage.setItem(ACADEMY_INTRO_STORAGE_KEY, "1");
      setPhase("done");
      return;
    }
    if (sessionStorage.getItem(ACADEMY_INTRO_STORAGE_KEY) === "1") {
      setPhase("done");
      return;
    }

    const t = pickTimings();
    setTimings(t);

    const start = window.setTimeout(() => {
      setPhase("playing");
      timers.current.push(
        window.setTimeout(() => setCurtainsOpen(true), t.curtainStart),
      );
      timers.current.push(window.setTimeout(() => setCrestsVisible(true), t.crests));
      timers.current.push(
        window.setTimeout(() => {
          setDoorsOpen(true);
          setDolly(true);
        }, t.doors),
      );
      timers.current.push(window.setTimeout(() => dismiss(true), t.dismiss));
    }, 220);

    timers.current.push(start);
    return () => {
      window.clearTimeout(start);
      clearTimers();
    };
  }, [reduce, dismiss, clearTimers]);

  useEffect(() => {
    if (phase !== "playing" || reduce) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [phase, reduce]);

  if (phase === "done" || phase === "idle") return null;

  const name = siteConfig.name;
  const td = timings;
  const playOffsetMs = 220;
  const textDelay = (ms: number) => Math.max(0.08, (ms - playOffsetMs) / 1000);

  return (
    <AnimatePresence>
      {phase === "playing" || phase === "exiting" ? (
        <motion.div
          key="academy-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic academy entrance"
          className="fixed inset-0 z-[156] overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          animate={{
            opacity: phase === "exiting" ? 0 : 1,
            scale: phase === "exiting" ? (dolly ? 1.08 : 1) : dolly ? 1.05 : 1,
            filter: phase === "exiting" ? "brightness(1.15) blur(10px)" : dolly ? "brightness(1.04)" : "brightness(1)",
          }}
          transition={{ duration: phase === "exiting" ? 0.52 : 1.15, ease }}
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {Array.from({ length: reduce ? 10 : 26 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-[rgba(201,169,98,0.35)]"
                style={{
                  width: 1 + (i % 3),
                  height: 1 + (i % 3),
                  left: `${(i * 17) % 100}%`,
                  top: `${(i * 23) % 100}%`,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.08, 0.32, 0.12], y: [0, -5, 0] }}
                transition={{
                  duration: 5 + (i % 4),
                  repeat: Infinity,
                  delay: i * 0.07,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <motion.div
            className="pointer-events-none absolute left-1/2 top-[40%] z-[154] w-[min(72vw,340px)] -translate-x-1/2 -translate-y-1/2 md:w-[min(48vw,400px)]"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{
              opacity: curtainsOpen ? 0.06 : [0, 0.4, 0.34],
              scale: curtainsOpen ? 1.06 : 1,
            }}
            transition={{ duration: curtainsOpen ? 1.4 : 2.2, ease }}
            aria-hidden
          >
            <svg viewBox="0 0 200 200" className="w-full opacity-90" fill="none">
              <defs>
                <linearGradient id={`acad-crest-${uid}`} x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#c9a962" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#a51c30" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <path
                d="M100 12 L168 48 L168 120 L100 188 L32 120 L32 48 Z"
                stroke={`url(#acad-crest-${uid})`}
                strokeWidth="0.55"
                fill="rgba(8,6,5,0.38)"
              />
              <circle cx="100" cy="88" r="28" stroke={`url(#acad-crest-${uid})`} strokeWidth="0.45" opacity="0.45" />
            </svg>
          </motion.div>

          <div
            className="pointer-events-none absolute inset-0 z-[150] transition-opacity duration-[1.8s]"
            style={{
              opacity: curtainsOpen ? 1 : 0.12,
              background: `
                radial-gradient(ellipse 80% 55% at 50% 28%, rgba(201,169,98,0.14) 0%, transparent 55%),
                radial-gradient(ellipse 60% 45% at 50% 100%, rgba(165,28,48,0.12) 0%, transparent 50%),
                radial-gradient(ellipse 90% 70% at 50% 40%, rgba(15,45,36,0.25) 0%, transparent 60%),
                linear-gradient(180deg, #050302 0%, #0f0a08 45%, #080605 100%)
              `,
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 z-[151] opacity-[0.08] mix-blend-screen"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cpath d='M60 8 L108 32 L108 88 L60 112 L12 88 L12 32 Z' fill='none' stroke='%23c9a962' stroke-width='0.3' opacity='0.4'/%3E%3C/svg%3E")`,
              backgroundSize: "min(28vw,180px)",
            }}
            aria-hidden
          />

          {crestsVisible ? (
            <>
              <FloatingCrest uid={`${uid}-a`} style={{ top: "12%", left: "8%" }} delayMs={0} reduce={Boolean(reduce)} parallax={parallax} />
              <FloatingCrest uid={`${uid}-b`} style={{ top: "18%", right: "10%" }} delayMs={100} reduce={Boolean(reduce)} parallax={parallax} />
              <FloatingCrest uid={`${uid}-c`} style={{ bottom: "28%", left: "12%" }} delayMs={180} reduce={Boolean(reduce)} parallax={parallax} />
              <FloatingCrest uid={`${uid}-d`} style={{ bottom: "22%", right: "14%" }} delayMs={260} reduce={Boolean(reduce)} parallax={parallax} />
            </>
          ) : null}

          <div className="relative z-[160] flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
            {curtainsOpen ? (
              <motion.p
                className="mb-8 max-w-2xl text-pretty font-display text-lg font-medium leading-snug text-[color-mix(in_oklab,var(--foreground)_90%,var(--accent))] sm:mb-10 sm:text-xl md:text-2xl"
                initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.95, delay: 0.12, ease }}
              >
                {academyWelcomeLine}
              </motion.p>
            ) : null}
            <motion.h1
              className="cinematic-gold-title font-display max-w-4xl text-balance text-[clamp(1.85rem,6vw+0.5rem,3.75rem)] font-semibold tracking-tight"
              initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: textDelay(td.name), duration: 0.9, ease }}
            >
              {name}
            </motion.h1>
            <motion.p
              className="mt-5 max-w-xl text-pretty text-sm font-medium uppercase tracking-[0.28em] text-[color-mix(in_oklab,var(--foreground-muted)_90%,var(--accent))] sm:text-base"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: textDelay(td.role), duration: 0.75, ease }}
            >
              {heroRoleLine}
            </motion.p>
            <motion.p
              className="cinematic-gold-subtitle mt-6 max-w-lg text-pretty text-base leading-relaxed sm:text-lg"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: textDelay(td.tag), duration: 0.85, ease }}
            >
              {heroTagline}
            </motion.p>
          </div>

          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[159] flex h-[min(48vh,380px)]" aria-hidden>
            <motion.div
              className="h-full w-1/2 origin-left bg-gradient-to-r from-[#0c0705] via-[#1a120e] to-transparent shadow-[inset_-16px_0_40px_rgba(0,0,0,0.85)]"
              initial={{ x: 0 }}
              animate={{ x: doorsOpen ? "-22%" : 0 }}
              transition={{ duration: 1.2, ease }}
            />
            <motion.div
              className="h-full w-1/2 origin-right bg-gradient-to-l from-[#0c0705] via-[#1a120e] to-transparent shadow-[inset_16px_0_40px_rgba(0,0,0,0.85)]"
              initial={{ x: 0 }}
              animate={{ x: doorsOpen ? "22%" : 0 }}
              transition={{ duration: 1.2, ease }}
            />
          </div>

          <VelvetCurtain side="left" open={curtainsOpen} durationMs={td.curtainDuration} />
          <VelvetCurtain side="right" open={curtainsOpen} durationMs={td.curtainDuration} />

          <motion.button
            type="button"
            className="pointer-events-auto fixed right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-[170] rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,white_10%)] bg-black/50 px-4 py-2 text-xs font-semibold tracking-wide text-[var(--foreground)] backdrop-blur-md sm:text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            onClick={() => dismiss(true)}
          >
            Skip intro
          </motion.button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
