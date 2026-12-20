"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Per-route entrance transition. Tiered: a short fade + slight rise when
 * motion is allowed, a 150ms opacity fade when reduced.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "opacity,transform" }
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.fromTo(
        el,
        { opacity: 0 },
        { opacity: 1, duration: 0.15, ease: "none", clearProps: "opacity" }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="flex min-h-full flex-1 flex-col">
      {children}
    </div>
  );
}
