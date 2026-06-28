"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export interface AcademySectionProps {
  children: ReactNode;
  id: string;
  ariaLabelledBy?: string;
  className?: string;
  hasTopBorder?: boolean;
}

export function AcademySection({
  children,
  id,
  ariaLabelledBy,
  className = "",
  hasTopBorder = true,
}: AcademySectionProps) {
  const borderClass = hasTopBorder ? "border-t border-[var(--card-border)]" : "";
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`section-rhythm scroll-mt-nav relative overflow-hidden ${borderClass} ${className}`}
    >
      <div className="shell-max relative z-10 w-full">
        {children}
      </div>
    </section>
  );
}

export interface AcademyGridProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  columns?: 2 | 3 | 4 | "1-2" | "2-1";
  className?: string;
}

export function AcademyGrid({
  children,
  columns = 2,
  className = "",
  ...props
}: AcademyGridProps) {
  let gridClasses = "grid gap-6 sm:gap-8";
  
  if (columns === 2) {
    gridClasses += " grid-cols-1 md:grid-cols-2";
  } else if (columns === 3) {
    gridClasses += " grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  } else if (columns === 4) {
    gridClasses += " grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  } else if (columns === "1-2") {
    gridClasses += " grid-cols-1 lg:grid-cols-12 lg:items-start lg:gap-12";
  } else if (columns === "2-1") {
    gridClasses += " grid-cols-1 lg:grid-cols-12 lg:items-start lg:gap-12";
  }

  return (
    <motion.div className={`${gridClasses} ${className}`} {...props}>
      {children}
    </motion.div>
  );
}

export interface AcademyDividerProps {
  className?: string;
  thickness?: "thin" | "double";
  vertical?: boolean;
}

export function AcademyDivider({
  className = "",
  thickness = "thin",
  vertical = false,
}: AcademyDividerProps) {
  const baseClass = vertical ? "w-px h-full bg-white/[0.06]" : "h-px w-full bg-white/[0.06]";

  if (thickness === "double") {
    return (
      <div className={`flex justify-between ${vertical ? "flex-row w-[5px] h-full" : "flex-col h-[5px] w-full"} ${className}`}>
        <div className={vertical ? "w-px h-full bg-white/[0.08]" : "h-px w-full bg-white/[0.08]"} />
        <div className={vertical ? "w-px h-full bg-white/[0.04]" : "h-px w-full bg-white/[0.04]"} />
      </div>
    );
  }

  return <div className={`${baseClass} ${className}`} />;
}
