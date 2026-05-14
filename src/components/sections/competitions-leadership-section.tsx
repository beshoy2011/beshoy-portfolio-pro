"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  competitionsGroupLabel,
  competitionsLeadershipCards,
  competitionsLeadershipHeading,
  competitionsLeadershipIntro,
  leadershipGroupLabel,
  type CompetitionLeadershipCard,
} from "@/lib/content";
import { sectionHallLabel } from "@/lib/section-halls";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

function Card({
  card,
  index,
  emphasis,
}: {
  card: CompetitionLeadershipCard;
  index: number;
  emphasis?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduce ? 0.2 : 0.52,
        delay: reduce ? 0 : Math.min(index * 0.07, 0.42),
        ease: easeOrganic,
      }}
      whileHover={
        reduce
          ? {}
          : {
              y: -4,
              transition: { duration: 0.38, ease: easeOrganic },
            }
      }
      tabIndex={0}
      className={`group relative flex flex-col rounded-3xl border bg-white/[0.025] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md outline-none transition-[box-shadow,border-color] duration-500 focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] sm:p-7 ${
        emphasis
          ? "border-[color-mix(in_oklab,var(--accent-2)_30%,white_10%)] shadow-[0_0_52px_-28px_rgba(167,139,246,0.38)]"
          : "border-[var(--card-border)] hover:border-white/14"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(167,139,246,0.14), 0 0 48px -20px rgba(139,92,246,0.22)",
        }}
        aria-hidden
      />

      <div className="relative flex flex-1 flex-col gap-4">
        <div className="flex items-start gap-4">
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-2xl shadow-inner sm:h-16 sm:w-16 sm:text-[1.65rem]"
            aria-hidden
          >
            {card.badge}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">{card.title}</h3>
            <p className="mt-2 inline-flex rounded-full border border-[color-mix(in_oklab,var(--accent-2)_35%,white_12%)] bg-[color-mix(in_oklab,var(--accent-2)_12%,transparent)] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-[color-mix(in_oklab,white_92%,var(--accent-2))] sm:text-xs">
              {card.achievement}
            </p>
          </div>
        </div>
        <p className="text-sm leading-[1.72] text-white/62 sm:text-[0.9375rem] sm:leading-[1.75]">{card.description}</p>
      </div>
    </motion.article>
  );
}

function CardGrid({ cards, offset }: { cards: CompetitionLeadershipCard[]; offset: number }) {
  return (
    <ul className="mt-8 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {cards.map((card, i) => (
        <li key={`${card.kind}-${card.title}`}>
          <Card card={card} index={offset + i} emphasis={offset === 0 && i === 0} />
        </li>
      ))}
    </ul>
  );
}

export function CompetitionsLeadershipSection() {
  const reduce = useReducedMotion();
  const competitions = competitionsLeadershipCards.filter((c) => c.kind === "competition");
  const leadership = competitionsLeadershipCards.filter((c) => c.kind === "leadership");

  return (
    <section
      id="competitions"
      aria-labelledby="competitions-leadership-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div className="shell-max">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduce ? 0.2 : 0.58, ease: easeOrganic }}
        >
          <p className="section-hall-kicker">{sectionHallLabel.competitions}</p>
          <h2
            id="competitions-leadership-heading"
            className="font-display mt-2 text-[clamp(1.65rem,3.6vw+0.5rem,2.5rem)] font-semibold text-white sm:mt-3 sm:text-4xl"
          >
            {competitionsLeadershipHeading}
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-white/55 sm:mt-4 sm:text-base sm:leading-[1.68] md:text-[0.9375rem]">
            {competitionsLeadershipIntro}
          </p>
        </motion.div>

        <div className="mt-12 lg:mt-14">
          <motion.h3
            className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white/45"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {competitionsGroupLabel}
          </motion.h3>
          <CardGrid cards={competitions} offset={0} />
        </div>

        <div className="mt-14 lg:mt-16">
          <motion.h3
            className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white/45"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {leadershipGroupLabel}
          </motion.h3>
          <CardGrid cards={leadership} offset={competitions.length} />
        </div>
      </div>
    </section>
  );
}
