"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, TiktokIcon } from "@/components/icons/brand-icons";
import Link from "next/link";
import type { ReactNode } from "react";
import { FormEvent, useState } from "react";
import {
  contactEmailCtaLabel,
  contactSectionIntroParagraphs,
  contactSectionTitle,
} from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { sectionHallLabel } from "@/lib/section-halls";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

const social = [
  { label: "GitHub", href: siteConfig.social.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedinIcon },
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon },
  { label: "TikTok", href: siteConfig.social.tiktok, icon: TiktokIcon },
] as const;

function GlowField({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-left ${className}`}>
      <span className="text-xs font-medium tracking-wide text-white/50">{label}</span>
      <div className="input-glow-wrap mt-2">
        <div className="input-glow-inner overflow-hidden">{children}</div>
      </div>
    </label>
  );
}

export function ContactSection() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(
      [`From: ${name}`, `Reply-to: ${email}`, "", message].join("\n"),
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("opened");
    window.setTimeout(() => setStatus("idle"), 2500);
  };

  const fieldClass =
    "w-full border-0 bg-transparent px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/25 focus:ring-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,var(--accent)_70%,transparent)]";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-rhythm relative scroll-mt-nav border-t border-[var(--card-border)]"
    >
      <div className="shell-max text-center">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduce ? 0.2 : 0.6, ease: easeOrganic }}
          className="mx-auto max-w-2xl"
        >
          <p className="section-hall-kicker">{sectionHallLabel.contact}</p>
          <h2
            id="contact-heading"
            className="font-display mt-2 text-[clamp(1.85rem,3.8vw+0.5rem,2.85rem)] font-semibold text-white sm:mt-3"
          >
            {contactSectionTitle}
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-[1.68] text-white/55 sm:text-base sm:leading-[1.72] md:text-[0.9375rem]">
            {contactSectionIntroParagraphs.map((p, i) => (
              <p
                key={p}
                className={
                  i === 0
                    ? "font-display text-[1.05rem] font-semibold leading-snug text-[color-mix(in_oklab,var(--foreground)_92%,var(--accent))] sm:text-xl"
                    : ""
                }
              >
                {p}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-4 sm:mt-12 sm:gap-5"
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: easeOrganic }}
        >
          <Link
            href={`mailto:${siteConfig.email}`}
            className="group inline-flex min-h-[3.5rem] min-w-[3.5rem] touch-manipulation items-center justify-center rounded-2xl border border-[var(--card-border)] bg-white/[0.04] text-[var(--accent)] backdrop-blur-md transition-[transform,box-shadow] hover:shadow-[0_0_36px_-14px_rgba(196,163,90,0.22)] active:scale-[0.97] sm:min-h-14 sm:min-w-14"
            aria-label={`${contactEmailCtaLabel} (${siteConfig.email})`}
          >
            <Mail className="h-6 w-6 sm:h-7 sm:w-7" />
          </Link>
          {social.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              className="inline-flex min-h-[3.5rem] min-w-[3.5rem] touch-manipulation items-center justify-center rounded-2xl border border-[var(--card-border)] bg-white/[0.04] text-white/90 backdrop-blur-md transition-[transform,box-shadow] hover:border-[color-mix(in_oklab,var(--accent)_22%,white_10%)] hover:shadow-[0_0_32px_-14px_rgba(158,34,52,0.14)] active:scale-[0.97] sm:min-h-14 sm:min-w-14"
            >
              <item.icon className="h-6 w-6 text-[var(--accent-2)] sm:h-7 sm:w-7" />
            </Link>
          ))}
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          className="contact-chamber-form mx-auto mt-10 w-full max-w-xl rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-white/[0.025] p-5 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md sm:mt-12 sm:p-8"
          initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{
            duration: status === "opened" && !reduce ? 0.5 : reduce ? 0.2 : 0.62,
            ease: easeOrganic,
          }}
          animate={
            status === "opened" && !reduce
              ? {
                  scale: [1, 1.012, 1],
                  boxShadow: [
                    "0 0 0 1px rgba(255,255,255,0.03)",
                    "0 0 0 1px color-mix(in oklab, var(--accent) 25%, transparent), 0 24px 64px -32px rgba(158,34,52,0.12)",
                    "0 0 0 1px rgba(255,255,255,0.03)",
                  ],
                }
              : {}
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <GlowField label="Name" className="sm:col-span-1">
              <input
                name="name"
                autoComplete="name"
                required
                className={fieldClass}
                placeholder="Your name"
              />
            </GlowField>
            <GlowField label="Email" className="sm:col-span-1">
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className={fieldClass}
                placeholder="you@domain.com"
              />
            </GlowField>
            <GlowField label="Message" className="sm:col-span-2">
              <textarea
                name="message"
                required
                rows={5}
                className={`${fieldClass} min-h-[140px] resize-y`}
                placeholder="What are we building?"
              />
            </GlowField>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <motion.button
              type="submit"
              whileTap={reduce ? {} : { scale: 0.98 }}
              className="btn-premium-primary group relative inline-flex min-h-12 w-full touch-manipulation items-center justify-center gap-2 overflow-hidden rounded-2xl bg-white px-8 text-sm font-semibold text-black sm:w-auto"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                {contactEmailCtaLabel}
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
              <span
                className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-transparent via-white/25 to-transparent opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                aria-hidden
              />
            </motion.button>
            <p className="text-center text-xs text-white/45 sm:text-left" role="status">
              {status === "opened" ? "Your mail client should open shortly." : "Opens your email app—no server required."}
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
