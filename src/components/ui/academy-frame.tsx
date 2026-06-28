"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export interface AcademyFrameProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  glowColor?: string;
  borderIntensity?: "low" | "medium" | "high";
  hasLeftAccent?: boolean;
  hasParchmentTexture?: boolean;
  className?: string;
}

export function AcademyFrame({
  children,
  glowColor,
  borderIntensity = "medium",
  hasLeftAccent = false,
  hasParchmentTexture = true,
  className = "",
  ...props
}: AcademyFrameProps) {
  // Determine border classes based on intensity
  let borderClasses = "border border-[color-mix(in_oklab,var(--accent)_14%,transparent)]";
  if (borderIntensity === "low") {
    borderClasses = "border border-white/10";
  } else if (borderIntensity === "high") {
    borderClasses = "border-2 border-[color-mix(in_oklab,var(--accent)_22%,var(--card-border))]";
  }

  return (
    <motion.div
      className={`relative overflow-hidden rounded-[1.35rem] bg-[color-mix(in_oklab,var(--background)_92%,var(--surface-walnut))] p-6 shadow-[var(--shadow-soft)] transition-[box-shadow,border-color,transform] duration-500 ${borderClasses} ${className}`}
      {...props}
    >
      {/* Dynamic corner glow radial effect */}
      {glowColor && (
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at center, ${glowColor}, transparent 62%)`,
          }}
          aria-hidden
        />
      )}

      {/* Left accent border gradient line */}
      {hasLeftAccent && (
        <div 
          className="pointer-events-none absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_55%,transparent)] via-[color-mix(in_oklab,var(--accent-2)_35%,transparent)] to-transparent opacity-80" 
          aria-hidden 
        />
      )}

      {/* Repeating aged paper / parchment texture grid */}
      {hasParchmentTexture && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[1.35rem] opacity-[0.12] mix-blend-multiply"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 3px)`,
          }}
          aria-hidden
        />
      )}

      {/* Frame content */}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
}
