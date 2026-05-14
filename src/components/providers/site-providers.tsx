"use client";

import { Lenis } from "lenis/react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type SiteProvidersProps = {
  children: ReactNode;
};

export function SiteProviders({ children }: SiteProvidersProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <Lenis
      root
      options={{
        lerp: 0.052,
        smoothWheel: true,
        wheelMultiplier: 0.76,
        touchMultiplier: 0.98,
        syncTouch: true,
        syncTouchLerp: 0.08,
      }}
    >
      {children}
    </Lenis>
  );
}
