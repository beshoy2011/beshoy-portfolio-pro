"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, Compass, Music, Sliders, Shield, MessageSquare, ExternalLink, X, Keyboard } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolioExperience } from "@/components/providers/portfolio-experience-context";
import { useLenis } from "lenis/react";
import { NAV_SCROLL_OFFSET } from "@/lib/layout-constants";
import { siteConfig } from "@/lib/site-config";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

type CommandItem = {
  id: string;
  category: "Navigation" | "Controls" | "Links";
  name: string;
  subtitle?: string;
  shortcut?: string;
  Icon: React.ComponentType<{ className?: string }>;
  action: () => void;
};

export function CommandPalette() {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const {
    journeyMode,
    toggleJourneyMode,
    ambientAcademyEnabled,
    toggleAmbientAcademy,
    setAiMentorOpen,
  } = usePortfolioExperience();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Helper function to scroll to sections
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, {
        offset: -NAV_SCROLL_OFFSET,
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  }, [lenis]);

  // List of available commands
  const commands: CommandItem[] = [
    // Navigation
    { id: "nav-about", category: "Navigation", name: "Scroll to Chronicle", subtitle: "Go to About section", shortcut: "G A", Icon: Compass, action: () => scrollTo("about") },
    { id: "nav-journey", category: "Navigation", name: "Scroll to Scholar Journey", subtitle: "Go to Atlas Map section", shortcut: "G J", Icon: Compass, action: () => scrollTo("atlas") },
    { id: "nav-vision", category: "Navigation", name: "Scroll to Core Vision", subtitle: "Go to Goals section", shortcut: "G V", Icon: Compass, action: () => scrollTo("vision") },
    { id: "nav-achievements", category: "Navigation", name: "Scroll to Milestones", subtitle: "Go to Achievements section", shortcut: "G M", Icon: Compass, action: () => scrollTo("achievements") },
    { id: "nav-skills", category: "Navigation", name: "Scroll to Houses of Mastery", subtitle: "Go to Skills section", shortcut: "G S", Icon: Compass, action: () => scrollTo("skills") },
    { id: "nav-projects", category: "Navigation", name: "Scroll to Research Folios", subtitle: "Go to Projects section", shortcut: "G P", Icon: Compass, action: () => scrollTo("projects") },
    { id: "nav-github", category: "Navigation", name: "Scroll to Open Source", subtitle: "Go to GitHub section", shortcut: "G G", Icon: Compass, action: () => scrollTo("github") },
    { id: "nav-contact", category: "Navigation", name: "Scroll to Communication Chamber", subtitle: "Go to Contact section", shortcut: "G C", Icon: Compass, action: () => scrollTo("contact") },
    
    // Controls
    { id: "ctrl-audio", category: "Controls", name: "Toggle Library Tone", subtitle: ambientAcademyEnabled ? "Mute ambient audio" : "Unmute ambient audio", shortcut: "M", Icon: Music, action: () => { toggleAmbientAcademy(); setOpen(false); } },
    { id: "ctrl-journey", category: "Controls", name: "Toggle Journey Overlay", subtitle: journeyMode ? "Disable visual timeline overlay" : "Enable visual timeline overlay", shortcut: "J", Icon: Sliders, action: () => { toggleJourneyMode(); setOpen(false); } },
    { id: "ctrl-ai", category: "Controls", name: "Consult AI Mentor", subtitle: "Open Ask Bishoy advisor panel", shortcut: "A", Icon: MessageSquare, action: () => { setAiMentorOpen(true); setOpen(false); } },

    // Social Links
    { id: "link-github", category: "Links", name: "Open GitHub Profile", subtitle: "Visit public repositories", Icon: ExternalLink, action: () => window.open(siteConfig.social.github, "_blank") },
    { id: "link-linkedin", category: "Links", name: "Open LinkedIn Profile", subtitle: "Connect professionally", Icon: ExternalLink, action: () => window.open(siteConfig.social.linkedin, "_blank") },
  ];

  // Filter commands by search string
  const filteredCommands = commands.filter((cmd) => {
    const q = search.toLowerCase();
    return cmd.name.toLowerCase().includes(q) || (cmd.subtitle && cmd.subtitle.toLowerCase().includes(q));
  });

  // Keep active index inside bounds when list shrinks
  useEffect(() => {
    setActiveIndex(0);
  }, [search]);

  // Global Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      // Ignore shortcut key bindings when users are filling input/text forms
      const activeEl = document.activeElement;
      const isInput = activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.getAttribute("contenteditable") === "true");

      // 1. Toggle Command Palette with Cmd+K / Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }

      // If palette is open, handle navigation keys
      if (open) {
        if (e.key === "Escape") {
          e.preventDefault();
          setOpen(false);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIndex((idx) => (idx + 1) % filteredCommands.length);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIndex((idx) => (idx - 1 + filteredCommands.length) % filteredCommands.length);
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (filteredCommands[activeIndex]) {
            filteredCommands[activeIndex].action();
          }
        }
        return;
      }

      // If palette is closed, allow global hotkey single-strokes
      if (!isInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const key = e.key.toLowerCase();
        if (key === "m") {
          e.preventDefault();
          toggleAmbientAcademy();
        } else if (key === "j") {
          e.preventDefault();
          toggleJourneyMode();
        } else if (key === "a") {
          e.preventDefault();
          setAiMentorOpen((prev) => !prev);
        }
      }
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [open, activeIndex, filteredCommands, toggleAmbientAcademy, toggleJourneyMode, setAiMentorOpen]);

  // Lock scrolling when palette is active
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      // Auto-focus search input
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
      setSearch("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Keyboard Shortcut Hints Badge at Bottom Left of Screen */}
      <div className="fixed bottom-8 left-8 z-[130] hidden xl:block">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-black/40 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-wider text-white/50 backdrop-blur-md transition-[box-shadow,border-color] hover:border-white/18 hover:text-white/80"
          type="button"
        >
          <Keyboard className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>Press <kbd className="font-mono bg-white/10 px-1.5 py-0.5 rounded text-[10px]">⌘K</kbd> to explore</span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[200] overflow-y-auto p-4 pt-[12vh] sm:p-6 md:p-20">
            {/* Backdrop Blur overlay */}
            <motion.div
              className="fixed inset-0 bg-black/75 backdrop-blur-[4px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              transition={{ duration: 0.22 }}
            />

            {/* Main Command Box Modal */}
            <motion.div
              ref={modalRef}
              className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-[color-mix(in_oklab,var(--accent)_22%,white_8%)] bg-[color-mix(in_oklab,var(--background)_92%,white)] shadow-[0_0_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
              initial={{ opacity: 0, scale: 0.96, y: reduce ? 0 : 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: reduce ? 0 : 4 }}
              transition={{ duration: reduce ? 0.12 : 0.28, ease: easeOrganic }}
            >
              {/* Search Bar header */}
              <div className="relative border-b border-white/[0.06] p-4 flex items-center gap-3">
                <Search className="w-5 h-5 text-[var(--accent)]" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or scroll destination..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent border-0 text-white placeholder-white/35 focus:ring-0 text-[0.9375rem] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-white/50 hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Commands List panel */}
              <div className="max-h-[360px] overflow-y-auto p-2.5">
                {filteredCommands.length > 0 ? (
                  <div className="space-y-4">
                    {/* Group by category */}
                    {["Navigation", "Controls", "Links"].map((cat) => {
                      const items = filteredCommands.filter((cmd) => cmd.category === cat);
                      if (items.length === 0) return null;

                      return (
                        <div key={cat} className="space-y-1">
                          <h4 className="px-3 py-1 font-mono text-[0.58rem] font-bold uppercase tracking-[0.2em] text-white/30">
                            {cat}
                          </h4>
                          {items.map((cmd) => {
                            const globalIndex = filteredCommands.indexOf(cmd);
                            const active = globalIndex === activeIndex;
                            const Icon = cmd.Icon;

                            return (
                              <button
                                key={cmd.id}
                                onClick={() => cmd.action()}
                                onMouseMove={() => setActiveIndex(globalIndex)}
                                className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left transition-[background-color,border-color] ${
                                  active
                                    ? "bg-white/[0.05] border border-white/10"
                                    : "bg-transparent border border-transparent"
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors ${
                                    active ? "border-[var(--accent)] bg-white/[0.04] text-[var(--accent)]" : "border-white/10 bg-white/[0.02] text-white/60"
                                  }`}>
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-[0.85rem] font-semibold text-white/90 leading-tight">
                                      {cmd.name}
                                    </p>
                                    {cmd.subtitle && (
                                      <p className="text-[0.72rem] text-white/45 mt-0.5 font-medium truncate">
                                        {cmd.subtitle}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {cmd.shortcut && (
                                  <span className="font-mono text-[10px] font-semibold text-white/35 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded-md">
                                    {cmd.shortcut}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-8 text-center text-sm text-white/35">
                    No matching commands found.
                  </div>
                )}
              </div>

              {/* Guide Bar footer */}
              <div className="flex items-center justify-between border-t border-white/[0.06] bg-black/25 px-4 py-3 text-[10px] text-white/30 font-medium">
                <div className="flex items-center gap-3">
                  <span>
                    <kbd className="font-mono bg-white/10 px-1 py-0.5 rounded">↑↓</kbd> Navigate
                  </span>
                  <span>
                    <kbd className="font-mono bg-white/10 px-1.5 py-0.5 rounded">↵</kbd> Select
                  </span>
                  <span>
                    <kbd className="font-mono bg-white/10 px-1 py-0.5 rounded">Esc</kbd> Close
                  </span>
                </div>
                <div>
                  Press <kbd className="font-mono bg-white/10 px-1 py-0.5 rounded">M</kbd> to mute audio
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
