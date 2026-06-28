"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

// Helper type to merge Framer Motion props with HTML Button attributes
type CombinedButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof HTMLMotionProps<"button">> &
  HTMLMotionProps<"button">;

export interface AcademyButtonProps extends CombinedButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export function AcademyButton({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className = "",
  disabled,
  ...props
}: AcademyButtonProps) {
  // 1. Variant class mapping
  let variantClasses = "";
  if (variant === "primary") {
    // Crimson background, Ivory text
    variantClasses =
      "bg-[var(--academy-crimson)] text-[#FAF8F5] border border-[color-mix(in_oklab,var(--academy-crimson)_85%,black)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] hover:bg-[color-mix(in_oklab,var(--academy-crimson)_88%,white)] active:bg-[color-mix(in_oklab,var(--academy-crimson)_82%,black)]";
  } else if (variant === "secondary") {
    // Gold background, dark text
    variantClasses =
      "bg-[var(--academy-gold)] text-[#181716] border border-[color-mix(in_oklab,var(--academy-gold)_85%,black)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)_inset] hover:bg-[color-mix(in_oklab,var(--academy-gold)_88%,white)] active:bg-[color-mix(in_oklab,var(--academy-gold)_82%,black)]";
  } else if (variant === "outline") {
    // Transparent, thin border, color-mix highlights
    variantClasses =
      "bg-transparent border border-[color-mix(in_oklab,var(--accent)_45%,var(--card-border))] text-[color-mix(in_oklab,var(--foreground)_90%,var(--accent))] hover:bg-white/[0.04] hover:border-[color-mix(in_oklab,var(--accent)_55%,white)] active:bg-white/[0.08]";
  } else if (variant === "ghost") {
    // Transparent base, background highlights on hover
    variantClasses =
      "bg-transparent border border-transparent text-[var(--foreground-muted)] hover:bg-white/[0.04] hover:text-[var(--foreground)] active:bg-white/[0.08]";
  } else if (variant === "link") {
    // Underlined link style
    variantClasses =
      "bg-transparent border-0 text-[var(--accent)] underline-offset-4 hover:underline p-0 min-h-0 h-auto rounded-none focus-ring-premium";
  }

  // 2. Sizing classes mapping
  let sizeClasses = "px-5 py-2.5 text-sm rounded-[var(--radius-md)]";
  if (size === "sm") {
    sizeClasses = "px-3 py-1.5 text-xs rounded-[var(--radius-sm)]";
  } else if (size === "lg") {
    sizeClasses = "px-7 py-3 text-base rounded-[var(--radius-lg)]";
  }

  // Combine state classes
  const isButtonDisabled = disabled || isLoading;
  const disabledClasses = isButtonDisabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "";

  return (
    <motion.button
      type="button"
      className={`focus-ring-premium inline-flex items-center justify-center font-semibold tracking-wide transition-[background-color,border-color,transform] duration-250 select-none active:scale-[0.98] ${variantClasses} ${sizeClasses} ${disabledClasses} ${className}`}
      whileTap={isButtonDisabled ? {} : { scale: 0.98 }}
      disabled={isButtonDisabled}
      {...props}
    >
      {isLoading && (
        <svg
          className="mr-2 h-4 w-4 animate-spin text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </motion.button>
  );
}
