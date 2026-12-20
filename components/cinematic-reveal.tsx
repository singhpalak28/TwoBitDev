"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";

const pillars = ["Strategy", "Design", "Engineering", "AI", "Motion"];

/**
 * Cinematic scroll reel: a full-bleed image opens from a rounded frame and
 * zooms in as the section is scrubbed, while the headline and supporting
 * copy rise into view. The stage stays sticky for the length of the section.
 */
export function CinematicReveal() {
  const rootRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // ── Full motion: scroll-scrubbed zoom + reveal ───────────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const media = q("[data-reel-media]")[0];
      const image = q("[data-reel-image]")[0];
      const dim = q("[data-reel-dim]")[0];
      const progress = q("[data-reel-progress]")[0];
      if (!media || !image || !dim) return;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
        },
      });

      tl.fromTo(
        media,
        { clipPath: "inset(13% 9% 13% 9% round 36px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          duration: 1.15,
          ease: "power2.inOut",
        },
        0
      )
        .fromTo(
          image,
          { scale: 1.14, yPercent: -2 },
          { scale: 1.46, yPercent: 3, duration: 3.2, ease: "none" },
          0
        )
        .fromTo(
          dim,
          { opacity: 0.55 },
          { opacity: 1, duration: 3.2, ease: "none" },
          0
        )
        .from(
          q("[data-reel-line]"),
          {
            yPercent: 118,
            rotate: 1.3,
            duration: 0.9,
            stagger: 0.16,
            ease: "power3.out",
          },
          0.38
        )
        .from(
          q("[data-reel-fade]"),
          {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          },
          1.05
        )
        .from(
          q("[data-reel-pill]"),
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: "power3.out",
          },
          1.25
        );

      if (progress) {
        tl.fromTo(
          progress,
          { scaleX: 0 },
          { scaleX: 1, duration: 3.2, ease: "none" },
          0
        );
      }
    });

    // ── Reduced motion: static composition, short fade ───────────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(q("[data-reel-content]"), {
        opacity: 0,
        duration: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="reel"
      className="relative bg-[#02014d] text-cream"
      aria-labelledby="reel-heading"
    >
      <div className="relative h-[240vh] motion-reduce:h-auto sm:h-[280vh]">
        <div
          data-reel-stage
          className="sticky top-0 flex h-[100svh] min-h-[620px] items-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:min-h-0"
        >
          {/* Zooming image plate */}
          <div
            data-reel-media
            className="absolute inset-0 overflow-hidden will-change-transform"
          >
            <div
              data-reel-image
              className="absolute -inset-[4%] bg-cover bg-center will-change-transform"
              style={{ backgroundImage: "url(/images/morph-b.webp)" }}
            />
            <div
              data-reel-dim
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,1,77,0.5)_0%,rgba(2,1,77,0.16)_36%,rgba(2,1,77,0.86)_100%)]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_14%_86%,rgba(3,1,100,0.62),transparent_58%)]" />
          </div>

          <div
            aria-hidden
            className="grain-dark pointer-events-none absolute inset-0"
          />

          <div
            data-reel-content
            className="relative z-10 mx-auto flex h-full min-h-[100svh] w-full max-w-7xl flex-col justify-between gap-16 px-6 py-24 sm:px-8 sm:py-28 motion-reduce:h-auto motion-reduce:min-h-[80svh]"
          >
            <div className="flex items-center justify-between gap-4 text-[11px] font-medium tracking-[0.24em] text-cream/75 uppercase sm:text-xs">
              <span data-reel-fade className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
                In motion — Reel 01
              </span>
              <span data-reel-fade className="hidden sm:inline">
                Scroll to zoom
              </span>
            </div>

            <div className="max-w-5xl">
              <h2
                id="reel-heading"
                className="text-[clamp(3rem,10.5vw,9rem)] leading-[0.86] font-semibold tracking-[-0.06em]"
              >
                <span className="block overflow-hidden pb-[0.05em]">
                  <span data-reel-line className="block">
                    Craft you
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-reel-line className="block">
                    can <span className="text-yellow">feel.</span>
                  </span>
                </span>
              </h2>

              <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
                <p
                  data-reel-fade
                  className="max-w-md text-base leading-relaxed text-cream/75 sm:text-lg"
                >
                  Strategy, design and engineering moving as one — from the
                  first sketch to the last deploy.
                </p>
                <ul
                  aria-label="What we bring"
                  className="flex flex-wrap gap-2.5"
                >
                  {pillars.map((pillar) => (
                    <li
                      key={pillar}
                      data-reel-pill
                      className="rounded-full border border-cream/15 bg-cream/[0.08] px-4 py-2 text-sm font-medium text-cream/90 backdrop-blur-md"
                    >
                      {pillar}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Scroll progress rail */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-cream/10"
          >
            <span
              data-reel-progress
              className="block h-full w-full origin-left bg-gradient-to-r from-yellow via-yellow/80 to-ocean"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
