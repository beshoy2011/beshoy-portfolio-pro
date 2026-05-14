"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Great hall suggestion: columns of light, drifting warmth, ember motes — no tech grid. */
export function HeroBackground() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="hero-diagonal-rays pointer-events-none absolute inset-0 opacity-[0.14] md:opacity-[0.2]"
        aria-hidden
        animate={
          reduce
            ? { backgroundPosition: "50% 50%" }
            : { backgroundPosition: ["52% 48%", "48% 52%", "52% 48%"] }
        }
        transition={{ duration: 48, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundImage: `linear-gradient(
            128deg,
            transparent 0%,
            rgba(201,169,98,0.06) 26%,
            transparent 34%,
            transparent 58%,
            rgba(246,241,230,0.05) 68%,
            transparent 78%
          )`,
          backgroundSize: "160% 160%",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 22%, black 15%, transparent 72%)",
          mixBlendMode: "screen",
        }}
      />

      <div
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent min(7.5rem, 18vw),
            rgba(201, 169, 98, 0.12) min(7.5rem, 18vw),
            rgba(201, 169, 98, 0.12) calc(min(7.5rem, 18vw) + 1px)
          )`,
          maskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, black 18%, transparent 70%)",
        }}
        aria-hidden
      />

      <motion.div
        className="absolute inset-0 opacity-[0.35] md:opacity-[0.48]"
        aria-hidden
        animate={reduce ? { rotate: 0, scale: 1 } : { rotate: [0, 4, 0], scale: [1, 1.015, 1] }}
        transition={{ duration: 36, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(closest-side at 40% 28%, rgba(201,169,98,0.14), transparent 52%), radial-gradient(closest-side at 68% 62%, rgba(165,28,48,0.08), transparent 48%)",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 20%, black 25%, transparent 72%)",
        }}
      />

      <motion.div
        className="absolute -left-[42vw] top-[-18%] h-[clamp(280px,92vw,520px)] w-[clamp(280px,92vw,520px)] max-w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(15,45,36,0.2),transparent_62%)] blur-3xl sm:-left-40 md:bg-[radial-gradient(circle_at_center,rgba(201,169,98,0.1),transparent_62%)]"
        aria-hidden
        animate={reduce ? { x: 0, y: 0 } : { x: [0, 14, 0], y: [0, 12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[48vw] bottom-[-28%] h-[clamp(300px,100vw,560px)] w-[clamp(300px,100vw,560px)] max-w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(165,28,48,0.1),transparent_62%)] blur-3xl sm:-right-44"
        aria-hidden
        animate={reduce ? { x: 0, y: 0 } : { x: [0, -14, 0], y: [0, -10, 0] }}
        transition={{ duration: 21, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />
      <motion.div
        className="absolute left-1/2 top-[28%] hidden h-[clamp(260px,85vw,420px)] w-[clamp(260px,85vw,420px)] max-w-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(232,220,196,0.06),transparent_65%)] blur-3xl md:block"
        aria-hidden
        animate={
          reduce ? { opacity: 0.45, scale: 1 } : { opacity: [0.32, 0.48, 0.32], scale: [0.98, 1.03, 0.98] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg
        className="absolute left-1/2 top-[18%] hidden h-[min(70vh,520px)] w-[min(92vw,640px)] -translate-x-1/2 opacity-[0.06] md:block"
        viewBox="0 0 400 400"
        aria-hidden
      >
        <defs>
          <linearGradient id="heroSigil" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#c9a962" stopOpacity="0.5" />
            <stop offset="1" stopColor="#a51c30" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <motion.g
          animate={reduce ? {} : { opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="200" cy="200" r="120" stroke="url(#heroSigil)" strokeWidth="0.35" fill="none" />
          <path d="M200 96v208M96 200h208" stroke="url(#heroSigil)" strokeWidth="0.25" opacity="0.6" />
        </motion.g>
      </svg>

      <div className="pointer-events-none absolute inset-y-16 left-[2%] z-[1] hidden w-[min(3.5rem,8vw)] md:block" aria-hidden>
        <motion.div
          className="h-full w-full rounded-sm border border-[color-mix(in_oklab,var(--accent-2)_25%,transparent)] bg-gradient-to-b from-[color-mix(in_oklab,var(--accent-2)_35%,#0a0807)] via-[#120a0c] to-[#060403)] opacity-55 shadow-[0_0_40px_-10px_rgba(165,28,48,0.25)]"
          animate={reduce ? {} : { rotate: [0, 1.2, -0.8, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-1 top-3 h-1 rounded-full bg-[color-mix(in_oklab,var(--accent)_40%,transparent)] opacity-60" />
      </div>
      <div className="pointer-events-none absolute inset-y-16 right-[2%] z-[1] hidden w-[min(3.5rem,8vw)] md:block" aria-hidden>
        <motion.div
          className="h-full w-full rounded-sm border border-[color-mix(in_oklab,var(--accent)_28%,transparent)] bg-gradient-to-b from-[#1a140c] via-[#0f0a08] to-[#060403)] opacity-50 shadow-[0_0_36px_-8px_rgba(201,169,98,0.2)]"
          animate={reduce ? {} : { rotate: [0, -1, 0.8, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="absolute inset-x-1 top-4 h-1 rounded-full bg-[color-mix(in_oklab,var(--accent-2)_35%,transparent)] opacity-50" />
      </div>

      <div className="pointer-events-none absolute bottom-[8%] left-[12%] flex gap-6 md:left-[18%]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="relative h-14 w-1.5 rounded-full bg-gradient-to-t from-black via-[rgba(201,169,98,0.35)] to-[rgba(246,241,230,0.15)] opacity-50 shadow-[0_0_20px_rgba(201,169,98,0.15)]"
            animate={reduce ? {} : { opacity: [0.35, 0.55, 0.38], scaleY: [1, 1.06, 1] }}
            transition={{ duration: 3.2 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
          />
        ))}
      </div>

      <div className="absolute inset-0" aria-hidden>
        {[
          ["10%", "16%", 8],
          ["82%", "20%", 10],
          ["68%", "56%", 7],
          ["28%", "74%", 9],
          ["90%", "68%", 6],
          ["48%", "12%", 5],
        ].map(([left, top, size], i) => (
          <motion.span
            key={i}
            className={`absolute rounded-full bg-[color-mix(in_oklab,white_8%,var(--accent))] ${i > 3 ? "hidden sm:block" : ""}`}
            style={{
              left,
              top,
              width: size,
              height: size,
            }}
            animate={reduce ? { opacity: 0.16, y: 0 } : { opacity: [0.08, 0.24, 0.08], y: [0, -12, 0] }}
            transition={{
              duration: 9 + i * 0.45,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.32,
            }}
          />
        ))}
      </div>
    </div>
  );
}
