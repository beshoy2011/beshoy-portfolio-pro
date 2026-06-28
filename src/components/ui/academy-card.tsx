"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { Shield } from "lucide-react";

export interface AcademyCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: "default" | "walnut" | "parchment" | "transparent";
  borderIntensity?: "none" | "low" | "medium" | "high" | "double";
  hasLeftAccent?: boolean;
  hasCrestWatermark?: boolean;
  hasParchmentTexture?: boolean;
  glowOnHover?: boolean;
  className?: string;
  role?: string;
}

export function AcademyCard({
  children,
  variant = "default",
  borderIntensity = "medium",
  hasLeftAccent = false,
  hasCrestWatermark = false,
  hasParchmentTexture = true,
  glowOnHover = true,
  className = "",
  role,
  ...props
}: AcademyCardProps) {
  // 1. Build background color mapping
  let bgClasses = "bg-[color-mix(in_oklab,var(--background)_92%,var(--surface-walnut))]";
  if (variant === "walnut") {
    bgClasses = "bg-[var(--surface-walnut)]";
  } else if (variant === "parchment") {
    bgClasses = "bg-[var(--parchment)]";
  } else if (variant === "transparent") {
    bgClasses = "bg-transparent";
  }

  // 2. Build border classes based on intensity and custom double-border rule
  let borderClasses = "border border-[color-mix(in_oklab,var(--accent)_14%,transparent)]";
  let doubleBorderInner = false;

  if (borderIntensity === "none") {
    borderClasses = "border-0";
  } else if (borderIntensity === "low") {
    borderClasses = "border border-[color-mix(in_oklab,var(--foreground)_8%,transparent)]";
  } else if (borderIntensity === "high") {
    borderClasses = "border-2 border-[color-mix(in_oklab,var(--accent)_22%,var(--card-border))]";
  } else if (borderIntensity === "double") {
    borderClasses = "border-2 border-[color-mix(in_oklab,var(--accent)_25%,var(--card-border))] p-[2px]";
    doubleBorderInner = true;
  }

  // 3. Hover shadow logic
  const hoverShadow = glowOnHover
    ? {
        y: -4,
        boxShadow: "var(--shadow-candle-glow), 0 20px 48px -24px rgba(0, 0, 0, 0.18)",
      }
    : {};

  return (
    <motion.div
      role={role}
      className={`relative overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-soft)] transition-[box-shadow,border-color,transform] duration-500 ${bgClasses} ${borderClasses} ${className}`}
      whileHover={props.whileHover || hoverShadow}
      {...props}
    >
      {/* If double border is enabled, we nest an inner frame layer 2px offset */}
      {doubleBorderInner && (
        <div className="absolute inset-[2px] rounded-[calc(var(--radius-xl)-2px)] border border-[color-mix(in_oklab,var(--accent)_12%,transparent)] pointer-events-none" />
      )}

      {/* Decorative vertical left accent bar */}
      {hasLeftAccent && (
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-[3.5px] bg-gradient-to-b from-[var(--academy-crimson)] via-[color-mix(in_oklab,var(--academy-crimson)_55%,var(--academy-gold))] to-transparent opacity-85"
          aria-hidden
        />
      )}

      {/* Repeating printed paper/parchment texture */}
      {hasParchmentTexture && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[var(--radius-xl)] opacity-[0.14] mix-blend-multiply"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.035) 2px, rgba(0,0,0,0.035) 3px)`,
          }}
          aria-hidden
        />
      )}

      {/* Subtle Crest Watermark Stamp */}
      {hasCrestWatermark && (
        <div
          className="pointer-events-none absolute -right-6 -top-6 text-[color-mix(in_oklab,var(--academy-crimson)_35%,var(--academy-gold))] opacity-[0.12] transition-opacity duration-500 group-hover:opacity-[0.18]"
          aria-hidden
        >
          <Shield className="h-28 w-28" strokeWidth={0.8} />
        </div>
      )}

      {/* Content layout wrap */}
      <div className={`relative z-10 h-full w-full ${doubleBorderInner ? "p-[6px]" : ""}`}>
        {children}
      </div>
    </motion.div>
  );
}
