"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import type { ComponentProps, ReactNode } from "react";
import { useRef } from "react";

type MagneticButtonProps = ComponentProps<typeof motion.button> & {
  children: ReactNode;
  className?: string;
};

/** Slightly softer spring for a weightier, more organic feel */
const spring = { stiffness: 168, damping: 19, mass: 0.42 };

export function MagneticButton({
  children,
  className = "",
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, spring);
  const ySpring = useSpring(y, spring);
  const transform = useMotionTemplate`translate3d(${xSpring}px, ${ySpring}px, 0)`;

  return (
    <motion.button
      ref={ref}
      style={{ transform }}
      whileHover={{ scale: 1.012 }}
      whileTap={{ scale: 0.982 }}
      transition={{ type: "spring", stiffness: 460, damping: 32, mass: 0.35 }}
      className={className}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (e.pointerType !== "mouse") return;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        x.set(relX * 0.14);
        y.set(relY * 0.14);
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        x.set(0);
        y.set(0);
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
