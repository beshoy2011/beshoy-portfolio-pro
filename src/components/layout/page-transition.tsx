"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const easeOrganic = [0.33, 1, 0.68, 1] as const;

type PageTransitionProps = {
  children: ReactNode;
};

export function PageTransition({ children }: PageTransitionProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: reduce ? 1 : 0,
        y: reduce ? 0 : 16,
        filter: reduce ? "none" : "blur(10px)",
        scale: reduce ? 1 : 0.994,
      }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
      }}
      transition={{
        duration: reduce ? 0.12 : 0.84,
        ease: easeOrganic,
        delay: reduce ? 0 : 0.09,
      }}
    >
      {children}
    </motion.div>
  );
}
