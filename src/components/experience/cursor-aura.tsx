"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Ripple = { id: number; x: number; y: number };

export function CursorAura() {
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const rippleId = useRef(0);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 280, damping: 28, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 280, damping: 28, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const onMove = useCallback(
    (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    },
    [x, y],
  );

  const onDown = useCallback((e: MouseEvent) => {
    rippleId.current += 1;
    const id = rippleId.current;
    setRipples((r) => [...r.slice(-4), { id, x: e.clientX, y: e.clientY }]);
    window.setTimeout(() => {
      setRipples((r) => r.filter((x) => x.id !== id));
    }, 600);
  }, []);

  useEffect(() => {
    if (!finePointer || reduce) return;
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
    };
  }, [finePointer, reduce, onMove, onDown]);

  if (!finePointer || reduce) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[128] hidden md:block" aria-hidden>
      <motion.div
        className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_62%)] blur-2xl"
        style={{ left: sx, top: sy }}
      />
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/[0.04]"
          style={{ left: r.x, top: r.y }}
          initial={{ scale: 0.4, opacity: 0.55 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
        />
      ))}
    </div>
  );
}
