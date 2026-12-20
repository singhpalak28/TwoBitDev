"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";
import { cn } from "@/lib/utils";

type DrawPathProps = {
  /** SVG path data. */
  d: string;
  viewBox?: string;
  className?: string;
  strokeWidth?: number;
  /** Draw on mount (hero) or as the path scrolls into view. */
  trigger?: "mount" | "scroll";
  /** ScrollTrigger start position when `trigger` is "scroll". */
  start?: string;
  /** Tie the draw progress directly to scroll position. */
  scrub?: boolean;
  duration?: number;
  delay?: number;
  once?: boolean;
  preserveAspectRatio?: string;
};

/**
 * A single stroked SVG path that draws itself in with `stroke-dashoffset`.
 * Motion allowed: animates from hidden to fully drawn. Reduced motion:
 * the finished path is shown immediately (no drawing motion).
 */
export function DrawPath({
  d,
  viewBox = "0 0 400 14",
  className,
  strokeWidth = 1.6,
  trigger = "scroll",
  start = "top 86%",
  scrub = false,
  duration = 1.6,
  delay = 0,
  once = true,
  preserveAspectRatio = "none",
}: DrawPathProps) {
  const pathRef = useRef<SVGPathElement>(null);

  useIsoLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    if (!length) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(path, { strokeDasharray: "none", strokeDashoffset: 0 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      if (scrub) {
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: path,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
        return;
      }

      if (trigger === "mount") {
        gsap.to(path, {
          strokeDashoffset: 0,
          duration,
          delay,
          ease: "power2.inOut",
        });
        return;
      }

      gsap.to(path, {
        strokeDashoffset: 0,
        duration,
        delay,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: path,
          start,
          once,
        },
      });
    });

    return () => mm.revert();
  }, [d, trigger, start, scrub, duration, delay, once]);

  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      fill="none"
      className={cn("pointer-events-none", className)}
    >
      <path
        ref={pathRef}
        d={d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
