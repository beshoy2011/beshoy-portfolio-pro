"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

/** Minimal abstract emblems — background only, slow drift, soft gold edge. */
function Emblem({
  uid,
  className,
  rotateSec,
}: {
  uid: string;
  className: string;
  rotateSec: number;
}) {
  const gid = `sym-${uid}`;
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-s`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#c9a962" stopOpacity="0.55" />
          <stop offset="1" stopColor="#a51c30" stopOpacity="0.35" />
        </linearGradient>
        <filter id={`${gid}-g`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.g
        filter={`url(#${gid}-g)`}
        animate={{ rotate: 360 }}
        transition={{ duration: rotateSec, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "50px 50px" }}
      >
        <path
          d="M50 8 L88 30 L88 70 L50 92 L12 70 L12 30 Z"
          stroke={`url(#${gid}-s)`}
          strokeWidth="0.45"
          opacity="0.35"
        />
        <circle cx="50" cy="50" r="22" stroke={`url(#${gid}-s)`} strokeWidth="0.35" opacity="0.28" />
        <path d="M50 34v32M34 50h32" stroke={`url(#${gid}-s)`} strokeWidth="0.28" opacity="0.22" />
      </motion.g>
    </svg>
  );
}

export function AcademySymbolLayer() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 28, damping: 18, mass: 0.85 });
  const py = useSpring(my, { stiffness: 28, damping: 18, mass: 0.85 });
  const t1 = useMotionTemplate`translate3d(${px}px, ${py}px, 0)`;
  const t2 = useMotionTemplate`translate3d(${px}px, ${py}px, 0) scale(1.04)`;

  useEffect(() => {
    if (reduce || typeof window === "undefined") return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce, mx, my]);

  if (reduce) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.06]" aria-hidden>
        <Emblem uid="a" className="absolute left-[6%] top-[14%] h-24 w-24 opacity-70 md:h-32 md:w-32" rotateSec={420} />
        <Emblem uid="b" className="absolute right-[8%] top-[22%] h-20 w-20 opacity-60 md:h-28 md:w-28" rotateSec={480} />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <motion.div className="absolute left-[4%] top-[12%] h-[min(28vw,200px)] w-[min(28vw,200px)] opacity-[0.07] md:opacity-[0.1]" style={{ transform: t1 }}>
        <Emblem uid="p" className="h-full w-full" rotateSec={380} />
      </motion.div>
      <motion.div
        className="absolute right-[6%] top-[18%] h-[min(24vw,168px)] w-[min(24vw,168px)] opacity-[0.06] md:opacity-[0.09]"
        style={{ transform: t2 }}
      >
        <Emblem uid="q" className="h-full w-full" rotateSec={440} />
      </motion.div>
      <motion.div
        className="absolute bottom-[20%] left-[10%] h-[min(22vw,150px)] w-[min(22vw,150px)] opacity-[0.05] md:opacity-[0.08]"
        style={{ transform: t1 }}
      >
        <Emblem uid="r" className="h-full w-full" rotateSec={520} />
      </motion.div>
      <motion.div
        className="absolute bottom-[26%] right-[12%] hidden h-[min(20vw,140px)] w-[min(20vw,140px)] opacity-[0.05] md:block md:opacity-[0.075]"
        style={{ transform: t2 }}
      >
        <Emblem uid="s" className="h-full w-full" rotateSec={460} />
      </motion.div>
    </div>
  );
}
