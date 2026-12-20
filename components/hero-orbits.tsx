"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";
import { cn } from "@/lib/utils";

/**
 * Two interlocking orbits — one per developer — that draw themselves in on
 * load, then rotate slowly in opposite directions. Reduced motion: the
 * completed static composition.
 */
export function HeroOrbits({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const paths = Array.from(
      root.querySelectorAll<SVGGeometryElement>("[data-orbit-path]")
    );
    const rings = Array.from(
      root.querySelectorAll<SVGGElement>("[data-orbit-spin]")
    );
    const dots = Array.from(
      root.querySelectorAll<SVGCircleElement>("[data-orbit-dot]")
    );
    if (paths.length === 0) return;

    const lengths = paths.map((path) => path.getTotalLength());
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      paths.forEach((path) => {
        gsap.set(path, { strokeDasharray: "none", strokeDashoffset: 0 });
      });
      gsap.set(dots, { clearProps: "transform" });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      paths.forEach((path, i) => {
        gsap.set(path, {
          strokeDasharray: lengths[i],
          strokeDashoffset: lengths[i],
        });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 2.6,
        delay: 0.45,
        stagger: 0.16,
        ease: "power2.inOut",
      });

      rings.forEach((ring, i) => {
        gsap.to(ring, {
          rotation: i % 2 === 0 ? 360 : -360,
          duration: 170 + i * 34,
          ease: "none",
          repeat: -1,
          svgOrigin: "500 500",
        });
      });

      dots.forEach((dot, i) => {
        gsap.to(dot, {
          y: i % 2 === 0 ? -10 : 10,
          x: i % 2 === 0 ? 5 : -5,
          duration: 3.6 + i * 0.55,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} aria-hidden className={cn("pointer-events-none", className)}>
      <svg viewBox="0 0 1000 1000" fill="none" className="h-full w-full">
        {/* Static dotted halo */}
        <circle
          cx="500"
          cy="500"
          r="392"
          stroke="var(--navy)"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="1 12"
          strokeLinecap="round"
        />

        {/* Two interlocking orbits */}
        <g data-orbit-spin>
          <ellipse
            data-orbit-path
            cx="500"
            cy="500"
            rx="468"
            ry="196"
            transform="rotate(-24 500 500)"
            stroke="var(--indigo)"
            strokeOpacity="0.3"
            strokeWidth="1.4"
          />
        </g>
        <g data-orbit-spin>
          <ellipse
            data-orbit-path
            cx="500"
            cy="500"
            rx="468"
            ry="196"
            transform="rotate(24 500 500)"
            stroke="var(--ocean)"
            strokeOpacity="0.32"
            strokeWidth="1.4"
          />
        </g>

        {/* Inner core ring */}
        <circle
          data-orbit-path
          cx="500"
          cy="500"
          r="292"
          stroke="var(--navy)"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Drifting nodes */}
        <circle data-orbit-dot cx="500" cy="306" r="4.5" fill="var(--yellow)" />
        <circle data-orbit-dot cx="500" cy="694" r="3.5" fill="var(--indigo)" />
        <circle data-orbit-dot cx="806" cy="500" r="3.5" fill="var(--ocean)" />
        <circle data-orbit-dot cx="194" cy="500" r="3" fill="var(--navy)" />
        <circle data-orbit-dot cx="690" cy="214" r="2.5" fill="var(--yellow)" />
        <circle data-orbit-dot cx="310" cy="786" r="2.5" fill="var(--indigo)" />
      </svg>
    </div>
  );
}
