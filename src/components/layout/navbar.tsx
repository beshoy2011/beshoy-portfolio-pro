"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, TiktokIcon } from "@/components/icons/brand-icons";
import { useActiveSection } from "@/components/providers/active-section-context";
import { useNavbarScrolled } from "@/hooks/use-navbar-scrolled";
import { NAV_SCROLL_OFFSET } from "@/lib/layout-constants";
import { navItems, siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { useEffect, useId, useState } from "react";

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

function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setProgress(0);
        return;
      }
      const scrollPercent = (window.scrollY / totalHeight) * 100;
      setProgress(scrollPercent);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[var(--accent-2)] via-[var(--accent)] to-[var(--accent-2)] transition-[width] duration-75 ease-out shadow-[0_0_8px_rgba(201,169,98,0.75)] transform-gpu"
      style={{ width: `${progress}%` }}
      aria-hidden
    />
  );
}

export function Navbar() {
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const scrolled = useNavbarScrolled();
  const activeId = useActiveSection();
  const [open, setOpen] = useState(false);
  const labelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.requestAnimationFrame(() => scrollToTarget(lenis, id));
  };

  const headerSurface = scrolled
    ? "border-[var(--card-border)] bg-[color-mix(in_oklab,var(--background)_88%,transparent)] shadow-[0_12px_48px_-28px_rgba(0,0,0,0.85)] supports-[backdrop-filter]:bg-[color-mix(in_oklab,var(--background)_68%,transparent)]"
    : "border-white/[0.05] bg-[color-mix(in_oklab,var(--background)_78%,transparent)] supports-[backdrop-filter]:bg-[color-mix(in_oklab,var(--background)_58%,transparent)]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[120] min-h-[var(--nav-h)] border-b backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-500 ease-out ${headerSurface}`}
      >
        <ReadingProgressBar />
        <div className="shell-max flex h-[var(--nav-h)] max-w-[var(--shell-max)] items-center justify-between gap-3 px-[var(--space-gutter-x)]">
          <Link
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            className="group relative inline-flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold tracking-tight text-white outline-none ring-[var(--ring)] transition-transform active:scale-[0.98] focus-visible:ring-2"
          >
            <span className="relative z-10 truncate font-display text-[0.9rem] sm:text-base">
              {siteConfig.name}
            </span>
            <span
              className="pointer-events-none absolute inset-0 -z-0 rounded-xl bg-white/[0.04] opacity-0 blur-[1px] transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden
            />
          </Link>

          <LayoutGroup id="primary-nav">
            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              {navItems.map((item) => {
                const active = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`relative min-h-11 overflow-hidden rounded-xl px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] ${
                      active ? "text-white" : "nav-link-underline text-white/72 hover:text-white"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-xl bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        aria-hidden
                      />
                    ) : null}
                    <span className={`relative z-10 ${active ? "font-medium" : ""}`}>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => go("contact")}
                className="ml-2 inline-flex min-h-11 items-center justify-center rounded-[var(--radius-md)] border border-[color-mix(in_oklab,var(--accent)_28%,white_10%)] bg-[color-mix(in_oklab,var(--foreground)_94%,var(--accent))] px-4 py-2.5 text-sm font-semibold text-[var(--background)] shadow-[0_1px_0_rgba(255,255,255,0.12)_inset] transition-[transform,box-shadow] duration-300 hover:shadow-[var(--shadow-candle-glow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] active:scale-[0.98]"
              >
                Let&apos;s Build
              </button>
            </nav>
          </LayoutGroup>

          <div className="flex items-center md:hidden">
            <button
              type="button"
              className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white backdrop-blur-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] active:scale-[0.97]"
              aria-expanded={open}
              aria-controls={labelId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <motion.span
                key={open ? "close" : "open"}
                initial={{ opacity: 0, rotate: reduce ? 0 : -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={labelId}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[125] flex flex-col md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-[color-mix(in_oklab,var(--background)_82%,black)] backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="relative z-10 flex min-h-0 flex-1 flex-col px-[var(--space-gutter-x)] pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[calc(var(--nav-h)+1rem)]"
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : 8 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: [0.33, 1, 0.68, 1] }}
            >
              <div className="flex flex-1 flex-col justify-center gap-2">
                {navItems.map((item, i) => {
                  const active = activeId === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: reduce ? 0 : -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduce ? 0 : 0.04 + i * 0.05, duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
                      onClick={() => go(item.id)}
                      className={`flex min-h-[3.25rem] items-center rounded-2xl border px-4 text-left text-lg font-medium tracking-tight transition-colors active:bg-white/[0.06] ${
                        active
                          ? "border-[color-mix(in_oklab,var(--accent)_40%,white_10%)] bg-white/[0.06] text-white shadow-[0_0_36px_-16px_rgba(196,163,90,0.2)]"
                          : "border-white/[0.08] text-white/88"
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.2, duration: 0.35 }}
                onClick={() => go("contact")}
                className="mt-6 inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-[var(--radius-md)] bg-white text-base font-semibold text-black active:scale-[0.98]"
              >
                Let&apos;s Build
              </motion.button>

              <div className="mt-8 flex flex-wrap justify-center gap-4 border-t border-white/[0.08] pt-8">
                <a
                  href={siteConfig.social.github}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white active:scale-[0.97]"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <GithubIcon className="h-6 w-6" />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white active:scale-[0.97]"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="h-6 w-6" />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white active:scale-[0.97]"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="h-6 w-6" />
                </a>
                <a
                  href={siteConfig.social.tiktok}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white active:scale-[0.97]"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                >
                  <TiktokIcon className="h-6 w-6" />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-[var(--accent)] active:scale-[0.97]"
                  aria-label="Email"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
