"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ACADEMY_INTRO_FINISHED, ACADEMY_INTRO_STORAGE_KEY } from "@/lib/academy-entry-events";
import { academyWelcomeLine, heroRoleLine, heroTagline } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { Shield } from "lucide-react";
import { animate, createTimeline, stagger } from "animejs";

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

export function AcademyIntro() {
  const uid = useId().replace(/:/g, "");
  const [phase, setPhase] = useState<"idle" | "playing" | "exiting" | "done">("idle");
  const [dolly, setDolly] = useState(false);
  const timelineRef = useRef<ReturnType<typeof createTimeline> | null>(null);
  const dismissed = useRef(false);
  const introFinishedEventSent = useRef(false);

  useIntroHum(phase === "playing", false);

  useEffect(() => {
    if (phase !== "done") {
      introFinishedEventSent.current = false;
      return;
    }
    if (introFinishedEventSent.current || typeof window === "undefined") return;
    introFinishedEventSent.current = true;
    window.dispatchEvent(new CustomEvent(ACADEMY_INTRO_FINISHED));
  }, [phase]);

  const dismiss = useCallback(
    (remember: boolean) => {
      if (dismissed.current) return;
      dismissed.current = true;

      if (timelineRef.current) {
        timelineRef.current.pause();
      }

      if (remember && typeof window !== "undefined") {
        sessionStorage.setItem(ACADEMY_INTRO_STORAGE_KEY, "1");
      }

      setPhase("exiting");
      setDolly(true);

      // Animate the final screen fadeout with Anime.js for GPU acceleration
      animate(".academy-intro-wrapper", {
        opacity: 0,
        scale: 1.08,
        filter: "brightness(1.15) blur(10px)",
        duration: 550,
        ease: "outQuad",
        onComplete: () => {
          setPhase("done");
        }
      });
    },
    []
  );

  useEffect(() => {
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

    setPhase("playing");

    // Construct the Anime.js cinematic entrance timeline
    const tl = createTimeline({
      onComplete: () => {
        dismiss(true);
      }
    });

    timelineRef.current = tl;

    // 1. Open the luxury velvet curtains
    tl.add(".velvet-curtain-left", {
      translateX: "-100%",
      duration: 2400,
      ease: "cubicBezier(0.25, 1, 0.3, 1)"
    }, 400)
    .add(".velvet-curtain-right", {
      translateX: "100%",
      duration: 2400,
      ease: "cubicBezier(0.25, 1, 0.3, 1)"
    }, 400)
    
    // 2. Slow reveal of ambient lighting layer
    .add(".intro-ambient-overlay", {
      opacity: [0.12, 1],
      duration: 1600,
      ease: "outQuad"
    }, "-=2200")

    // 3. Staggered reveal of background elements
    .add(".intro-crest-bg", {
      opacity: [0, 0.34],
      scale: [0.94, 1.02],
      duration: 1800,
      ease: "outCubic"
    }, "-=1600")

    // 4. Staggered fade-in of welcome paragraphs
    .add(".intro-welcome", {
      opacity: [0, 1],
      translateY: [24, 0],
      filter: ["blur(12px)", "blur(0px)"],
      duration: 1000,
      ease: "outQuad"
    }, "-=1200")

    // 5. Elite staggering title reveal (letter by letter)
    .add(".intro-name-letter", {
      opacity: [0, 1],
      translateY: [28, 0],
      filter: ["blur(8px)", "blur(0px)"],
      delay: stagger(60),
      duration: 1200,
      ease: "outElastic(1, .85)"
    }, "-=800")

    // 6. Reveal subheading / role line
    .add(".intro-role", {
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 900,
      ease: "outQuad"
    }, "-=900")

    // 7. Reveal description text
    .add(".intro-tag", {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 950,
      ease: "outQuad"
    }, "-=700")

    // 8. Staggered launch of crest shields in corners
    .add(".floating-crest-shield", {
      opacity: [0, 1],
      scale: [0.8, 1],
      rotate: [0, -4],
      delay: stagger(150),
      duration: 1400,
      ease: "outElastic(1.1, 0.78)"
    }, "-=1500")

    // 9. Open entrance doors
    .add(".entrance-door-left", {
      translateX: "-22%",
      duration: 1400,
      ease: "cubicBezier(0.22, 1, 0.36, 1)"
    }, "-=1100")
    .add(".entrance-door-right", {
      translateX: "22%",
      duration: 1400,
      ease: "cubicBezier(0.22, 1, 0.36, 1)"
    }, "-=1400");

    return () => {
      tl.pause();
    };
  }, [dismiss]);

  if (phase === "done" || phase === "idle") return null;

  const name = siteConfig.name;
  const nameLetters = name.split("").map((char, index) => (
    <span key={index} className="intro-name-letter inline-block opacity-0">
      {char === " " ? "\u00A0" : char}
    </span>
  ));

  // Curtain velvet gradient configurations
  const getCurtainStyle = (side: "left" | "right") => {
    const fold = side === "left"
      ? `repeating-linear-gradient(90deg, rgba(0,0,0,0.24) 0px, rgba(0,0,0,0.24) 2px, transparent 2px, transparent 14px, rgba(255,255,255,0.04) 14px, rgba(255,255,255,0.04) 15px)`
      : `repeating-linear-gradient(-90deg, rgba(0,0,0,0.24) 0px, rgba(0,0,0,0.24) 2px, transparent 2px, transparent 14px, rgba(255,255,255,0.04) 14px, rgba(255,255,255,0.04) 15px)`;

    return {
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
      boxShadow: side === "left"
        ? "inset -12px 0 32px rgba(0,0,0,0.75), 0 0 0 1px rgba(201,169,98,0.18)"
        : "inset 12px 0 32px rgba(0,0,0,0.75), 0 0 0 1px rgba(201,169,98,0.18)"
    };
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic academy entrance"
      className="academy-intro-wrapper fixed inset-0 z-[156] overflow-hidden bg-black opacity-100 transform-gpu"
    >
      {/* 1. Dust sparkles background layer */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {Array.from({ length: 26 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[rgba(201,169,98,0.35)]"
            style={{
              width: 1 + (i % 3),
              height: 1 + (i % 3),
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
              opacity: 0.18
            }}
          />
        ))}
      </div>

      {/* 2. Central crest logo container */}
      <div
        className="intro-crest-bg pointer-events-none absolute left-1/2 top-[40%] z-[154] w-[min(72vw,340px)] -translate-x-1/2 -translate-y-1/2 md:w-[min(48vw,400px)] opacity-0"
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
      </div>

      {/* 3. Ambient atmospheric gradient backgrounds */}
      <div
        className="intro-ambient-overlay pointer-events-none absolute inset-0 z-[150] opacity-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 55% at 50% 28%, rgba(201,169,98,0.14) 0%, transparent 55%),
            radial-gradient(ellipse 60% 45% at 50% 100%, rgba(165,28,48,0.12) 0%, transparent 50%),
            radial-gradient(ellipse 90% 70% at 50% 40%, rgba(15,45,36,0.25) 0%, transparent 60%),
            linear-gradient(180deg, #050302 0%, #0f0a08 45%, #080605 100%)
          `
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

      {/* 4. Floating Crests (Corner seals) */}
      <div
        className="floating-crest-shield pointer-events-none absolute z-[158] h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 top-[12%] left-[8%] opacity-0"
        aria-hidden
      >
        <Shield className="h-full w-full text-[#c9a962]" strokeWidth={1} />
      </div>
      <div
        className="floating-crest-shield pointer-events-none absolute z-[158] h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 top-[18%] right-[10%] opacity-0"
        aria-hidden
      >
        <Shield className="h-full w-full text-[#a51c30]" strokeWidth={1} />
      </div>
      <div
        className="floating-crest-shield pointer-events-none absolute z-[158] h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 bottom-[28%] left-[12%] opacity-0"
        aria-hidden
      >
        <Shield className="h-full w-full text-[#a51c30]" strokeWidth={1} />
      </div>
      <div
        className="floating-crest-shield pointer-events-none absolute z-[158] h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 bottom-[22%] right-[14%] opacity-0"
        aria-hidden
      >
        <Shield className="h-full w-full text-[#c9a962]" strokeWidth={1} />
      </div>

      {/* 5. Main intro text layouts */}
      <div className="relative z-[160] flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
        <p
          className="intro-welcome mb-8 max-w-2xl text-pretty font-display text-lg font-medium leading-snug text-[color-mix(in_oklab,var(--foreground)_90%,var(--accent))] sm:mb-10 sm:text-xl md:text-2xl opacity-0"
        >
          {academyWelcomeLine}
        </p>
        <h1
          className="intro-name cinematic-gold-title font-display max-w-4xl text-balance text-[clamp(1.85rem,6vw+0.5rem,3.75rem)] font-semibold tracking-tight"
        >
          {nameLetters}
        </h1>
        <p
          className="intro-role mt-5 max-w-xl text-pretty text-sm font-medium uppercase tracking-[0.28em] text-[color-mix(in_oklab,var(--foreground-muted)_90%,var(--accent))] sm:text-base opacity-0"
        >
          {heroRoleLine}
        </p>
        <p
          className="intro-tag cinematic-gold-subtitle mt-6 max-w-lg text-pretty text-base leading-relaxed sm:text-lg opacity-0"
        >
          {heroTagline}
        </p>
      </div>

      {/* 6. Sliding Gates / Doors */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[159] flex h-[min(48vh,380px)]" aria-hidden>
        <div
          className="entrance-door-left h-full w-1/2 origin-left bg-gradient-to-r from-[#0c0705] via-[#1a120e] to-transparent shadow-[inset_-16px_0_40px_rgba(0,0,0,0.85)] transform-gpu"
        />
        <div
          className="entrance-door-right h-full w-1/2 origin-right bg-gradient-to-l from-[#0c0705] via-[#1a120e] to-transparent shadow-[inset_16px_0_40px_rgba(0,0,0,0.85)] transform-gpu"
        />
      </div>

      {/* 7. Velvet Curtains */}
      <div
        className="velvet-curtain-left pointer-events-none fixed inset-y-0 left-0 z-[162] w-1/2 max-w-[50vw] origin-right transform-gpu"
        style={getCurtainStyle("left")}
        aria-hidden
      />
      <div
        className="velvet-curtain-right pointer-events-none fixed inset-y-0 right-0 z-[162] w-1/2 max-w-[50vw] origin-left transform-gpu"
        style={getCurtainStyle("right")}
        aria-hidden
      />

      {/* 8. Skip button */}
      <button
        type="button"
        className="pointer-events-auto fixed right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-[170] rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,white_10%)] bg-black/50 px-4 py-2 text-xs font-semibold tracking-wide text-[var(--foreground)] backdrop-blur-md sm:text-sm"
        onClick={() => dismiss(true)}
      >
        Skip intro
      </button>
    </div>
  );
}
