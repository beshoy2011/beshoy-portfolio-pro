"use client";

import { motion, useReducedMotion } from "framer-motion";
import { signatureQuote } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

export function SignatureClosingSection() {
  const reduce = useReducedMotion();
  const name = siteConfig.name;

  return (
    <section
      aria-labelledby="signature-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        initial={{ opacity: 0.35 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: reduce ? 0.2 : 1.4, ease: easeOrganic }}
      >
        <div className="absolute left-1/2 top-1/2 h-[min(90vw,520px)] w-[min(90vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(196,163,90,0.1),transparent_62%)] blur-3xl" />
        <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(158,34,52,0.08),transparent_65%)] blur-3xl" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-3xl text-center">
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-white/40">Quote</p>
        <h2 id="signature-heading" className="sr-only">
          Personal quote
        </h2>
        <motion.p
          className="mt-6 text-pretty font-display text-[clamp(1.15rem,2.8vw+0.35rem,1.65rem)] font-medium leading-snug text-white/85 sm:text-[clamp(1.2rem,2.4vw+0.4rem,1.75rem)]"
          initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: reduce ? 0.12 : 0.55,
            delay: reduce ? 0 : 0.08,
            ease: easeOrganic,
          }}
        >
          {signatureQuote}
        </motion.p>
        <motion.p
          className="mt-10 text-pretty text-sm font-medium text-white/45 sm:text-base"
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduce ? 0.12 : 0.65, delay: reduce ? 0 : 0.28, ease: easeOrganic }}
        >
          — {name}
        </motion.p>
      </div>
    </section>
  );
}
