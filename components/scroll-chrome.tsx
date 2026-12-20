"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Scroll progress bar plus a custom cursor that replaces the native pointer
 * on fine-pointer devices. The cursor shapes are white with
 * mix-blend-mode: difference, so they always render in the opposite color of
 * whatever sits beneath them (black on cream, white on navy, indigo on yellow).
 */
export function ScrollChrome() {
  const barRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // Progress bar + refresh triggers once fonts finish loading
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.3,
          },
        }
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: true,
          },
        }
      );
    });

    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  // Global depth layer: any element marked [data-parallax="0.12"] drifts
  // against the scroll relative to its section. Disabled for reduced motion
  // (the CSS backstop also strips transforms from [data-parallax]).
  useEffect(() => {
    let mm: gsap.MatchMedia | undefined;

    // Defer a frame so the parallax setup never mutates server-rendered
    // markup mid-hydration (which React flags as a mismatch).
    const raf = requestAnimationFrame(() => {
      mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-parallax]");

        layers.forEach((layer) => {
          const depth = Number(layer.dataset.parallax ?? 0.1);
          if (!Number.isFinite(depth) || depth === 0) return;

          const trigger = layer.closest("section, footer, article") ?? layer;

          gsap.fromTo(
            layer,
            { yPercent: -depth * 100 },
            {
              yPercent: depth * 100,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      mm?.revert();
    };
  }, []);

  // Custom cursor — works on all fine pointers; smoothing only when motion allowed
  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const mm = gsap.matchMedia();

    const setup = (smooth: boolean) => {
      gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

      const ringX = smooth
        ? gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3" })
        : (v: number) => gsap.set(ring, { x: v });
      const ringY = smooth
        ? gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3" })
        : (v: number) => gsap.set(ring, { y: v });
      const dotX = smooth
        ? gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2" })
        : (v: number) => gsap.set(dot, { x: v });
      const dotY = smooth
        ? gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2" })
        : (v: number) => gsap.set(dot, { y: v });

      let shown = false;
      const dur = smooth ? 0.22 : 0;

      const onMove = (e: PointerEvent) => {
        if (!shown) {
          shown = true;
          gsap.to([ring, dot], { opacity: 1, duration: dur, overwrite: "auto" });
        }
        ringX(e.clientX);
        ringY(e.clientY);
        dotX(e.clientX);
        dotY(e.clientY);
      };

      const onOver = (e: Event) => {
        const target = (e.target as Element | null)?.closest(
          "a, button, input, textarea, select, label, [data-cursor='grow']"
        );
        gsap.to(ring, {
          scale: target ? 1.7 : 1,
          duration: smooth ? 0.32 : 0,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(dot, {
          scale: target ? 0.45 : 1,
          duration: smooth ? 0.32 : 0,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      const onLeave = () => {
        shown = false;
        gsap.to([ring, dot], {
          opacity: 0,
          duration: smooth ? 0.18 : 0,
          overwrite: "auto",
        });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerover", onOver, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);

      return () => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerover", onOver);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    };

    mm.add(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => setup(true)
    );
    mm.add("(pointer: fine) and (prefers-reduced-motion: reduce)", () =>
      setup(false)
    );

    return () => mm.revert();
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px]"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-indigo via-ocean to-yellow"
        />
      </div>

      {/* White shapes + difference blend = opposite color of the backdrop */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden h-8 w-8 rounded-full border-[1.5px] border-white opacity-0 mix-blend-difference will-change-transform [@media(pointer:fine)]:block"
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden h-1 w-1 rounded-full bg-white opacity-0 mix-blend-difference will-change-transform [@media(pointer:fine)]:block"
      />
    </>
  );
}
