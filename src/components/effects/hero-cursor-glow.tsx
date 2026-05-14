"use client";

import { motion, useMotionTemplate, useReducedMotion, useSpring, type MotionValue } from "framer-motion";

type HeroCursorGlowProps = {
  x: MotionValue<number>;
  y: MotionValue<number>;
};

export function HeroCursorGlow({ x, y }: HeroCursorGlowProps) {
  const reduce = useReducedMotion();
  const xSpring = useSpring(x, { stiffness: 320, damping: 32, mass: 0.35 });
  const ySpring = useSpring(y, { stiffness: 320, damping: 32, mass: 0.35 });
  const background = useMotionTemplate`radial-gradient(520px circle at ${xSpring}% ${ySpring}%, rgba(201,169,98,0.1), rgba(165,28,48,0.045) 38%, transparent 56%)`;

  if (reduce) return null;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-[1]"
      style={{ background }}
      aria-hidden
    />
  );
}
