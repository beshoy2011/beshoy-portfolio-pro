"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Gamepad2, Layers, Palette, Sparkles } from "lucide-react";
import { skillsSectionHeading, skillsSectionIntro } from "@/lib/content";
import { getSkillIntelligence } from "@/lib/sorting-hat-advisor";
import { sectionHallLabel } from "@/lib/section-halls";
import { skillHouses, skillHousesSortedLabel, type SkillHouse } from "@/lib/skill-houses";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

const crestMap = {
  sparkles: Sparkles,
  gamepad: Gamepad2,
  layers: Layers,
  palette: Palette,
} as const;

function HouseParticles({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" aria-hidden>
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[color-mix(in_oklab,var(--accent)_40%,white)]"
          style={{
            width: 2,
            height: 2,
            left: `${10 + (i * 11) % 80}%`,
            top: `${15 + (i * 17) % 70}%`,
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 0.55, 0], y: [0, -28, -48] }}
          transition={{
            duration: 2.8 + (i % 3) * 0.2,
            repeat: Infinity,
            delay: i * 0.22,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

function HouseCard({ house, index }: { house: SkillHouse; index: number }) {
  const reduce = useReducedMotion();
  const Crest = crestMap[house.crest];

  return (
    <motion.article
      data-house={house.id}
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduce ? 0.2 : 0.55,
        delay: reduce ? 0 : index * 0.08,
        ease: easeOrganic,
      }}
      whileHover={
        reduce
          ? {}
          : {
              y: -6,
              boxShadow:
                "0 0 0 1px color-mix(in oklab, var(--accent) 28%, transparent), 0 28px 64px -36px rgba(201, 169, 98, 0.18)",
              transition: { duration: 0.4, ease: easeOrganic },
            }
      }
      className={`house-card group relative rounded-3xl border bg-[color-mix(in_oklab,var(--background)_55%,black)] p-5 shadow-[0_0_0_1px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[box-shadow] duration-300 sm:p-6 ${
        index === 0
          ? "shadow-[0_0_56px_-28px_rgba(201,169,98,0.28)]"
          : "hover:shadow-[0_0_48px_-32px_rgba(165,28,48,0.12)]"
      }`}
    >
      <HouseParticles show={!reduce} />

      <div
        className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,98,0.14),transparent_62%)] opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">{house.motto}</p>
          <h3 className="font-display mt-2 text-xl font-semibold text-[var(--foreground)] sm:text-2xl">{house.name}</h3>
        </div>
        <motion.div
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[color-mix(in_oklab,var(--accent)_28%,white_8%)] bg-[color-mix(in_oklab,var(--background)_70%,white)] text-[var(--accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          aria-hidden
          animate={reduce ? {} : { rotate: [0, 4, -3, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <Crest className="h-6 w-6" strokeWidth={1.25} />
        </motion.div>
      </div>

      <ul className="relative mt-5 flex flex-col gap-2 border-t border-[color-mix(in_oklab,var(--card-border)_80%,transparent)] pt-5">
        {house.skills.map((item) => (
          <li
            key={item}
            className="text-sm text-[color-mix(in_oklab,var(--foreground)_82%,var(--accent))] transition-colors group-hover:text-[var(--foreground)]"
          >
            <span className="mr-2 font-mono text-[0.65rem] text-[var(--foreground-muted)]">—</span>
            {item}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export function SkillsSection() {
  const reduce = useReducedMotion();
  const intel = getSkillIntelligence();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-rhythm skills-collegiate-scene relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div className="shell-max">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduce ? 0.2 : 0.58, ease: easeOrganic }}
        >
          <p className="section-hall-kicker">{sectionHallLabel.skills}</p>
          <h2
            id="skills-heading"
            className="font-display mt-2 text-[clamp(1.65rem,3.6vw+0.5rem,2.5rem)] font-semibold text-[var(--foreground)] sm:mt-3 sm:text-4xl"
          >
            {skillsSectionHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-muted)] sm:mt-4 sm:text-base md:text-[0.9375rem]">
            {skillsSectionIntro}
          </p>
          <p className="mt-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[color-mix(in_oklab,var(--accent)_55%,var(--foreground-muted))]">
            {skillHousesSortedLabel}
          </p>
        </motion.div>

        <motion.div
          className="mt-8 rounded-2xl border border-[color-mix(in_oklab,var(--accent)_16%,var(--card-border))] bg-[color-mix(in_oklab,var(--background)_88%,var(--surface-walnut))] p-5 shadow-[var(--shadow-soft)] sm:p-6"
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduce ? 0.2 : 0.52, ease: easeOrganic }}
        >
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">Skill intelligence</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-muted)]">{intel.headline}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {intel.houses.map((h) => (
              <li
                key={h.id}
                className={`rounded-xl border px-4 py-3 text-left ${
                  h.strength === "high"
                    ? "border-[color-mix(in_oklab,var(--accent)_40%,transparent)] bg-white/[0.04]"
                    : h.strength === "stretch"
                      ? "border-[var(--card-border)] bg-white/[0.02]"
                      : "border-[var(--card-border)] bg-white/[0.03]"
                }`}
              >
                <p className="font-display text-sm font-semibold text-[var(--foreground)]">{h.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--foreground-muted)]">{h.note}</p>
                <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[color-mix(in_oklab,var(--accent)_70%,var(--foreground-muted))]">
                  {h.strength === "high" ? "Lead signal" : h.strength === "stretch" ? "Stretch lane" : "Balanced"}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:gap-6">
          {skillHouses.map((house, i) => (
            <HouseCard key={house.id} house={house} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
