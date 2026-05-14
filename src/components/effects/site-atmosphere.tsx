"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useActiveSection } from "@/components/providers/active-section-context";

/**
 * Site-wide ambient layer: parchment grain, dust motes, and soft hall light—no cyber grid.
 */
export function SiteAtmosphere() {
  const reduce = useReducedMotion();
  const scene = useActiveSection();

  const tint =
    scene === "skills"
      ? "rgba(15,45,36,0.14)"
      : scene === "achievements"
        ? "rgba(201,169,98,0.055)"
        : scene === "competitions"
          ? "rgba(165,28,48,0.045)"
          : scene === "vision"
            ? "rgba(12,18,24,0.16)"
            : scene === "atlas"
              ? "rgba(12,24,36,0.12)"
              : scene === "github"
                ? "rgba(232,220,196,0.03)"
                : scene === "projects"
                  ? "rgba(201,169,98,0.038)"
                  : scene === "contact"
                    ? "rgba(201,169,98,0.04)"
                    : scene === "about"
                      ? "rgba(232,220,196,0.035)"
                      : "transparent";

  const skillsEmerald =
    scene === "skills"
      ? ", radial-gradient(ellipse 52% 40% at 90% 92%, rgba(15,45,36,0.16), transparent 58%), radial-gradient(ellipse 38% 34% at 6% 94%, rgba(201,169,98,0.045), transparent 55%)"
      : "";

  if (reduce) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <div
          className="global-bg-academy absolute inset-0 opacity-[0.55]"
          style={{ maskImage: "radial-gradient(ellipse 82% 72% at 50% 18%, black 22%, transparent 72%)" }}
        />
        <div
          className="absolute inset-0 transition-[background-color] duration-[1.45s] ease-out"
          style={{
            background: `radial-gradient(ellipse 85% 55% at 50% -10%, ${tint}, transparent 58%), radial-gradient(ellipse 70% 50% at 100% 40%, rgba(165,28,48,0.05), transparent 55%)${skillsEmerald}`,
          }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="global-bg-academy absolute inset-0 opacity-[0.72] md:opacity-[0.88]"
        style={{ maskImage: "radial-gradient(ellipse 88% 78% at 50% 16%, black 16%, transparent 72%)" }}
      />
      <div
        className="academy-light-beams academy-candle-flicker absolute inset-0"
        style={{ maskImage: "radial-gradient(ellipse 95% 70% at 50% 12%, black 10%, transparent 68%)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] md:opacity-[0.055]"
        aria-hidden
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(232,220,196,0.12) 0%, transparent 22%),
            repeating-linear-gradient(92deg, transparent 0px, transparent 120px, rgba(201,169,98,0.04) 121px, transparent 122px)`,
          maskImage: "radial-gradient(ellipse 88% 65% at 50% 8%, black 8%, transparent 65%)",
        }}
      />
      <div
        className="magic-ink-layer absolute inset-0 opacity-90 md:opacity-100"
        style={{ maskImage: "radial-gradient(ellipse 90% 70% at 40% 55%, black 15%, transparent 68%)" }}
      />
      <div
        className="absolute inset-0 transition-[background-color] duration-[1.45s] ease-out"
        style={{
          background: `radial-gradient(ellipse 90% 60% at 50% 0%, ${tint}, transparent 55%)${skillsEmerald}`,
        }}
      />
      {scene === "vision" ? (
        <motion.div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 75% 58% at 50% 38%, rgba(201,169,98,0.07), transparent 62%), radial-gradient(ellipse 50% 40% at 20% 70%, rgba(165,28,48,0.04), transparent 55%)",
          }}
          animate={{ opacity: [0.55, 0.85, 0.6], scale: [1, 1.02, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
      {scene === "about" ? (
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-[0.07] md:opacity-[0.1]"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 85% 45% at 50% 12%, rgba(232,220,196,0.14), transparent 58%), linear-gradient(180deg, rgba(201,169,98,0.04) 0%, transparent 38%)",
          }}
          animate={{ opacity: [0.06, 0.1, 0.07] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
      {scene === "skills" ? (
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 95% 80% at 50% 22%, transparent 35%, rgba(0,0,0,0.34) 100%), radial-gradient(ellipse 60% 50% at 80% 90%, rgba(15,45,36,0.12), transparent 55%)",
          }}
        />
      ) : null}
      {scene === "contact" ? (
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 88% 70% at 50% 88%, rgba(10,8,7,0.55), transparent 58%), radial-gradient(ellipse 70% 50% at 50% 20%, rgba(201,169,98,0.04), transparent 52%)",
          }}
        />
      ) : null}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.03] md:opacity-[0.045]"
        aria-hidden
        style={{
          backgroundImage: `radial-gradient(ellipse 8% 120% at 12% 0%, rgba(196,120,58,0.35), transparent 55%),
            radial-gradient(ellipse 6% 100% at 38% 0%, rgba(201,169,98,0.22), transparent 50%),
            radial-gradient(ellipse 7% 110% at 62% 0%, rgba(246,241,230,0.12), transparent 52%),
            radial-gradient(ellipse 6% 105% at 88% 0%, rgba(201,169,98,0.2), transparent 50%)`,
          maskImage: "linear-gradient(180deg, black 0%, black 18%, transparent 42%)",
        }}
        animate={{ opacity: [0.028, 0.045, 0.032, 0.05, 0.03] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={`dust-${i}`}
          className="pointer-events-none absolute top-[8%] hidden h-[72vh] w-px bg-gradient-to-b from-[rgba(246,241,230,0.06)] via-[rgba(201,169,98,0.04)] to-transparent opacity-50 md:block"
          style={{ left: `${18 + i * 22}%` }}
          animate={{ y: [0, 10, 0], opacity: [0.22, 0.38, 0.22] }}
          transition={{
            duration: 22 + i * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.2,
          }}
          aria-hidden
        />
      ))}
      <motion.div
        className="absolute -left-[20%] top-[-15%] hidden h-[70vmin] w-[70vmin] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,98,0.055),transparent_68%)] blur-[100px] md:block"
        animate={{ x: [0, 12, -6, 0], y: [0, 8, 4, 0], opacity: [0.4, 0.55, 0.48, 0.4] }}
        transition={{ duration: 48, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[15%] bottom-[5%] hidden h-[65vmin] w-[65vmin] rounded-full bg-[radial-gradient(circle_at_center,rgba(165,28,48,0.05),transparent_68%)] blur-[110px] md:block"
        animate={{ x: [0, -14, 8, 0], y: [0, -10, -4, 0], opacity: [0.34, 0.48, 0.4, 0.34] }}
        transition={{ duration: 56, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
      <motion.div
        className="absolute left-[35%] top-[45%] hidden h-[min(50vw,380px)] w-[min(50vw,380px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(232,220,196,0.035),transparent_70%)] blur-[90px] md:block"
        animate={{ scale: [1, 1.06, 0.98, 1], opacity: [0.28, 0.4, 0.34, 0.28] }}
        transition={{ duration: 36, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <motion.span
          key={i}
          className={`absolute rounded-full bg-[color-mix(in_oklab,var(--foreground)_14%,var(--accent))] ${i > 3 ? "hidden sm:block" : ""}`}
          style={{
            width: 1 + (i % 3),
            height: 1 + (i % 3),
            left: `${12 + i * 13}%`,
            top: `${18 + (i * 9) % 52}%`,
          }}
          animate={{ opacity: [0.1, 0.32, 0.1], y: [0, -6, 0] }}
          transition={{
            duration: 12 + i * 1.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.85,
          }}
        />
      ))}
    </div>
  );
}
