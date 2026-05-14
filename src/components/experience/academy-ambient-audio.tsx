"use client";

import { useEffect, useRef } from "react";
import { usePortfolioExperience } from "@/components/providers/portfolio-experience-context";

/**
 * Optional “library hall” room tone — procedural, very quiet, muted by default.
 */
export function AcademyAmbientAudio() {
  const { ambientAcademyEnabled } = usePortfolioExperience();
  const disconnectRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    disconnectRef.current?.();
    disconnectRef.current = null;

    if (!ambientAcademyEnabled || typeof window === "undefined") return;

    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();

    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;

    const gain = ctx.createGain();
    gain.gain.value = 0.0001;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    const target = 0.018;
    gain.gain.exponentialRampToValueAtTime(target, ctx.currentTime + 1.2);
    void ctx.resume();

    const chimeInterval = window.setInterval(() => {
      try {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = 880 + Math.random() * 120;
        g.gain.value = 0.0001;
        o.connect(g);
        g.connect(ctx.destination);
        o.start();
        const t = ctx.currentTime;
        g.gain.exponentialRampToValueAtTime(0.01, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
        o.stop(t + 0.38);
      } catch {
        /* */
      }
    }, 38000);

    disconnectRef.current = () => {
      window.clearInterval(chimeInterval);
      try {
        noise.stop();
      } catch {
        /* */
      }
      void ctx.close();
    };

    return () => {
      disconnectRef.current?.();
      disconnectRef.current = null;
    };
  }, [ambientAcademyEnabled]);

  return null;
}
