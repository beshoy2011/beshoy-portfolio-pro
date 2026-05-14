"use client";

import { useLenis } from "lenis/react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HeroBackground } from "@/components/effects/hero-background";
import { HeroCursorGlow } from "@/components/effects/hero-cursor-glow";
import { HeroVisualCollage } from "@/components/effects/hero-visual-collage";
import { MagneticButton } from "@/components/ui/magnetic-button";
import {
  heroAtmosphereLabel,
  heroCtaContact,
  heroCtaEnterAcademy,
  heroCtaExploreResearch,
  heroRoleLine,
  heroTagline,
} from "@/lib/content";
import { ACADEMY_ENTRY_TRANSFORMATION_COMPLETE } from "@/lib/academy-entry-events";
import { NAV_SCROLL_OFFSET } from "@/lib/layout-constants";
import { siteConfig } from "@/lib/site-config";

function scrollToTarget(lenis: ReturnType<typeof useLenis>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, {
      offset: -NAV_SCROLL_OFFSET,
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
    return;
  }
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const easeOrganic = [0.33, 1, 0.68, 1] as const;

function HeroAcademyEmblem({ awaken }: { awaken: boolean }) {
  const reduce = useReducedMotion();
  const show = reduce || awaken;
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[38%] z-0 h-[min(110vw,480px)] w-[min(110vw,480px)] -translate-x-1/2 -translate-y-1/2 md:top-[40%] md:h-[min(92vw,520px)] md:w-[min(92vw,520px)] lg:h-[min(44rem,560px)] lg:w-[min(44rem,560px)]"
      aria-hidden
    >
      <motion.div
        className="absolute inset-[6%] rounded-full border border-[color-mix(in_oklab,var(--accent)_22%,transparent)] opacity-50"
        initial={false}
        animate={{ opacity: show ? 0.5 : 0.08, scale: show ? 1 : 0.92 }}
        transition={{ duration: reduce ? 0.2 : 1.1, ease: easeOrganic, delay: reduce ? 0 : show ? 0.05 : 0 }}
      />
      <motion.div
        className="absolute inset-[14%] rounded-full border border-[color-mix(in_oklab,var(--accent-2)_18%,transparent)] opacity-35"
        initial={false}
        animate={{ opacity: show ? 0.35 : 0.06, scale: show ? 1 : 0.9 }}
        transition={{ duration: reduce ? 0.2 : 1.05, ease: easeOrganic, delay: reduce ? 0 : show ? 0.12 : 0 }}
      />
      <motion.div
        className="absolute inset-[3%] rounded-full opacity-[0.045] mix-blend-screen md:opacity-[0.075]"
        style={{
          background:
            "conic-gradient(from 200deg at 50% 50%, rgba(201,169,98,0.55) 0deg, transparent 14deg, transparent 32deg, rgba(165,28,48,0.35) 42deg, transparent 58deg, transparent 78deg, rgba(246,241,230,0.2) 88deg, transparent 108deg, transparent 140deg, rgba(201,169,98,0.4) 152deg, transparent 172deg, transparent 220deg, rgba(15,45,36,0.45) 236deg, transparent 255deg, transparent 300deg, rgba(201,169,98,0.35) 318deg, transparent 360deg)",
        }}
        animate={reduce ? {} : { rotate: [0, 360] }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
      />
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-[18%] opacity-[0.18] md:opacity-[0.26]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="100" cy="100" r="78" stroke="url(#sealGrad)" strokeWidth="0.5" />
        <path
          d="M100 36v128M36 100h128"
          stroke="url(#sealGrad)"
          strokeWidth="0.35"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="sealGrad" x1="36" y1="36" x2="164" y2="164" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c9a962" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#a51c30" stopOpacity="0.55" />
            <stop offset="1" stopColor="#c9a962" stopOpacity="0.75" />
          </linearGradient>
        </defs>
      </svg>
      <div
        className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(201,169,98,0.07),transparent_62%)] blur-2xl md:blur-3xl"
        aria-hidden
      />
    </div>
  );
}

export function HeroSection() {
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const [awaken, setAwaken] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(38);
  const ready = reduce || awaken;

  useEffect(() => {
    if (reduce) {
      setAwaken(true);
      return;
    }
    const onDone = () => setAwaken(true);
    window.addEventListener(ACADEMY_ENTRY_TRANSFORMATION_COMPLETE, onDone);
    const t = window.setTimeout(() => setAwaken(true), 4200);
    return () => {
      window.removeEventListener(ACADEMY_ENTRY_TRANSFORMATION_COMPLETE, onDone);
      window.clearTimeout(t);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgParallax = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -48]);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Introduction"
      onPointerMove={(e) => {
        if (reduce) return;
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        cursorX.set(((e.clientX - rect.left) / rect.width) * 100);
        cursorY.set(((e.clientY - rect.top) / rect.height) * 100);
      }}
      onPointerLeave={() => {
        cursorX.set(50);
        cursorY.set(40);
      }}
      className="relative flex min-h-[100svh] flex-col items-center overflow-x-hidden px-[var(--space-gutter-x)] pb-[max(4rem,10dvh)] pt-[calc(var(--nav-h)+max(1.25rem,4dvh))] sm:pb-24 sm:pt-32"
    >
      <motion.div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden" style={{ y: bgParallax }} aria-hidden>
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: ready ? 1 : 0.38 }}
          transition={{ duration: reduce ? 0.12 : 1.45, ease: easeOrganic }}
        >
          <HeroBackground />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          aria-hidden
          initial={false}
          animate={{
            opacity: ready ? [0.12, 0.42, 0.28] : 0,
            scale: ready ? [0.92, 1] : 0.94,
          }}
          transition={{ duration: reduce ? 0.1 : 1.55, ease: easeOrganic }}
          style={{
            background:
              "radial-gradient(ellipse 58% 48% at 50% 30%, rgba(246,241,230,0.12), transparent 64%), radial-gradient(ellipse 40% 36% at 50% 28%, rgba(201,169,98,0.08), transparent 58%)",
            mixBlendMode: "screen",
          }}
        />
      </motion.div>
      <HeroCursorGlow x={cursorX} y={cursorY} />

      <div className="shell-max relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <HeroAcademyEmblem awaken={awaken} />

        <motion.p
          className="section-hall-kicker relative z-10 mb-3 sm:mb-4"
          initial={false}
          animate={
            ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 12, filter: reduce ? "none" : "blur(8px)" }
          }
          transition={{ duration: reduce ? 0.2 : 0.72, ease: easeOrganic, delay: reduce ? 0 : ready ? 0.08 : 0 }}
        >
          {heroAtmosphereLabel}
        </motion.p>

        <motion.div
          className="relative z-10"
          initial={false}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: reduce ? 1 : 0.985 }}
          transition={{ duration: reduce ? 0.2 : 0.9, ease: easeOrganic, delay: reduce ? 0 : ready ? 0.06 : 0 }}
        >
            <h1
              className={`font-display text-[clamp(2rem,5.8vw+0.4rem,4.5rem)] font-semibold sm:text-[clamp(2.25rem,5vw,4.75rem)] ${ready && !reduce ? "hero-ink-reveal-block" : ""}`}
            >
              <span className="sr-only">{siteConfig.name}</span>
              <span aria-hidden className="inline-flex flex-wrap justify-center gap-x-[0.12em]">
                {siteConfig.name.split("").map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  className="inline-block bg-gradient-to-b from-[color-mix(in_oklab,var(--foreground)_96%,var(--accent))] via-[var(--foreground)] to-[color-mix(in_oklab,var(--foreground)_58%,var(--accent-2))] bg-clip-text text-transparent"
                  initial={false}
                  animate={
                    ready
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: reduce ? 0 : 16, filter: reduce ? "none" : "blur(10px)" }
                  }
                  transition={{
                    duration: reduce ? 0.15 : 0.58,
                    delay: reduce ? 0 : ready ? 0.12 + i * 0.026 + (i % 4) * 0.008 : 0,
                    ease: easeOrganic,
                  }}
                >
                  {char === " " ? "\u00a0" : char}
                </motion.span>
              ))}
            </span>
          </h1>
        </motion.div>

        <motion.p
          className="relative z-10 mt-4 max-w-[34rem] text-pretty text-[0.9375rem] leading-[1.68] text-[var(--foreground-muted)] sm:mt-5 sm:text-lg sm:leading-[1.7]"
          initial={false}
          animate={
            ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 12, filter: reduce ? "none" : "blur(6px)" }
          }
          transition={{ duration: reduce ? 0.2 : 0.74, delay: reduce ? 0 : ready ? 0.22 : 0, ease: easeOrganic }}
        >
          {heroRoleLine}
        </motion.p>

        <motion.p
          className="relative z-10 mt-5 max-w-xl text-pretty text-sm font-medium leading-[1.75] text-[color-mix(in_oklab,var(--foreground)_78%,var(--accent))] sm:text-[0.9375rem]"
          initial={false}
          animate={
            ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 10, filter: reduce ? "none" : "blur(6px)" }
          }
          transition={{ duration: reduce ? 0.2 : 0.72, delay: reduce ? 0 : ready ? 0.28 : 0, ease: easeOrganic }}
        >
          {heroTagline}
        </motion.p>

        <motion.div
          className="relative z-10 mt-9 flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
          initial={false}
          animate={
            ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 14, filter: reduce ? "none" : "blur(6px)" }
          }
          transition={{ duration: reduce ? 0.2 : 0.76, delay: reduce ? 0 : ready ? 0.34 : 0, ease: easeOrganic }}
        >
          <MagneticButton
            type="button"
            onClick={() => scrollToTarget(lenis, "about")}
            className="btn-academy-seal group relative inline-flex min-h-[2.75rem] w-full touch-manipulation items-center justify-center overflow-hidden px-7 text-sm font-semibold text-[color-mix(in_oklab,var(--foreground)_94%,var(--accent))] duration-500 sm:min-h-12 sm:w-auto"
          >
            <span className="relative z-10">{heroCtaEnterAcademy}</span>
            <span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,20%),rgba(201,169,98,0.22),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden
            />
          </MagneticButton>

          <MagneticButton
            type="button"
            onClick={() => scrollToTarget(lenis, "projects")}
            className="btn-academy-seal group relative inline-flex min-h-[2.75rem] w-full touch-manipulation items-center justify-center overflow-hidden px-7 text-sm font-semibold text-[color-mix(in_oklab,var(--foreground)_94%,var(--accent))] duration-500 sm:min-h-12 sm:w-auto"
          >
            <span className="relative z-10">{heroCtaExploreResearch}</span>
            <span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,20%),rgba(201,169,98,0.22),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden
            />
          </MagneticButton>

          <MagneticButton
            type="button"
            onClick={() => scrollToTarget(lenis, "contact")}
            className="btn-academy-seal group relative inline-flex min-h-[2.75rem] w-full touch-manipulation items-center justify-center overflow-hidden px-7 text-sm font-semibold text-[color-mix(in_oklab,var(--foreground)_94%,var(--accent))] duration-500 sm:min-h-12 sm:w-auto"
          >
            <span className="relative z-10">{heroCtaContact}</span>
            <span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,20%),rgba(201,169,98,0.18),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden
            />
          </MagneticButton>
        </motion.div>

        <div className="relative z-10 mt-14 w-full max-w-md sm:mt-16 md:max-w-lg">
          <HeroVisualCollage />
        </div>
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to about section"
        className="absolute bottom-[max(1rem,4dvh)] left-1/2 z-10 flex -translate-x-1/2 touch-manipulation flex-col items-center gap-2 rounded-full px-3 py-2 text-[var(--foreground-muted)] outline-none ring-[var(--ring)] transition-colors hover:text-[color-mix(in_oklab,var(--foreground)_88%,var(--accent))] focus-visible:ring-2 sm:bottom-8"
        onClick={() => scrollToTarget(lenis, "about")}
        initial={false}
        animate={{ opacity: ready ? 1 : 0, y: reduce ? 0 : ready ? [0, 5, 0] : 0 }}
        transition={{
          opacity: { delay: reduce ? 0 : ready ? 0.42 : 0, duration: reduce ? 0.2 : 0.55 },
          y: { delay: reduce ? 0 : ready ? 0.75 : 0, duration: reduce ? 0 : 2.6, repeat: reduce ? 0 : Infinity, ease: "easeInOut" },
        }}
      >
        <span className="text-[0.6rem] font-medium tracking-[0.26em] sm:text-[0.65rem]">SCROLL</span>
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--accent)_25%,white_6%)] bg-white/[0.04]">
          <motion.span
            className="absolute inset-x-2 top-1 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-60"
            animate={reduce ? {} : { opacity: [0.35, 0.85, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />
          <ChevronDown className="relative h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
        </span>
      </motion.button>
    </section>
  );
}
