"use client";

import { useRef } from "react";
import { Sparkles } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Aurora } from "@/components/aurora";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";

const statement =
  "We believe the best products feel effortless. So we design with intent, engineer with care, and let AI do the heavy lifting — turning complex problems into simple, human experiences.";

const accentWords: Record<string, string> = {
  effortless: "text-ocean",
  intent: "text-indigo",
  care: "text-ocean",
  human: "text-indigo",
};

const words = statement.split(" ");

/**
 * Editorial scroll moment: the manifesto lights up word by word while a
 * large image plate zooms in as it travels through the viewport.
 */
export function Manifesto() {
  const rootRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // ── Full motion: scrubbed word reveal + image zoom ───────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const statementEl = q("[data-manifesto-statement]")[0];
      const wordEls = q("[data-manifesto-word]");

      if (statementEl && wordEls.length) {
        gsap.fromTo(
          wordEls,
          { opacity: 0.16, y: 14 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            duration: 0.35,
            stagger: 0.08,
            scrollTrigger: {
              trigger: statementEl,
              start: "top 76%",
              end: "bottom 56%",
              scrub: 0.8,
            },
          }
        );
      }

      const media = q("[data-manifesto-media]")[0];
      const image = q("[data-manifesto-image]")[0];
      if (media && image) {
        // Slow zoom-in across the plate's full pass through the viewport
        gsap.fromTo(
          image,
          { scale: 1.06, yPercent: -3 },
          {
            scale: 1.34,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: media,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        // Caption rises into view as the plate enters
        gsap.fromTo(
          q("[data-manifesto-line]"),
          { yPercent: 115 },
          {
            yPercent: 0,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: media,
              start: "top 68%",
              end: "top 24%",
              scrub: 0.8,
            },
          }
        );

        gsap.from(q("[data-manifesto-fade]"), {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: media,
            start: "top 58%",
          },
        });
      }
    });

    // ── Reduced motion: static content, short fades ──────────────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(
        q("[data-manifesto-statement], [data-manifesto-media]"),
        {
          opacity: 0,
          duration: 0.15,
          stagger: 0.02,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="manifesto"
      className="grain relative bg-cream text-navy"
      aria-labelledby="manifesto-heading"
    >
      {/* Atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_4%,rgba(232,224,133,0.42),transparent_46%),radial-gradient(ellipse_at_6%_94%,rgba(45,116,149,0.12),transparent_44%)]" />
        <Aurora
          className="-top-40 right-[-10rem] h-[36rem] w-[36rem]"
          color="rgba(232, 224, 133, 0.48)"
          depth={0.1}
          delay={-6}
        />
        <Aurora
          className="bottom-[-14rem] left-[-10rem] h-[38rem] w-[38rem]"
          color="rgba(54, 49, 153, 0.14)"
          depth={-0.08}
          delay={-14}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 sm:py-28 lg:py-36">
        <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-navy/50 uppercase sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-ocean" />
          The studio ethos
        </div>

        <h2 id="manifesto-heading" className="sr-only">
          Our studio ethos
        </h2>
        <p
          data-manifesto-statement
          className="mt-8 max-w-5xl text-[clamp(2rem,4.9vw,4.6rem)] leading-[1.03] font-semibold tracking-[-0.042em]"
        >
          {words.map((word, i) => {
            const clean = word.toLowerCase().replace(/[^a-z]/g, "");
            const accent = accentWords[clean];
            return (
              <span key={`${word}-${i}`}>
                <span
                  data-manifesto-word
                  className={`inline-block will-change-transform ${accent ?? ""}`}
                >
                  {word}
                </span>{" "}
              </span>
            );
          })}
        </p>

        {/* Big zooming image plate */}
        <figure
          data-manifesto-media
          className="relative mt-16 aspect-[4/5] overflow-hidden rounded-[32px] bg-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_36px_80px_-36px_rgba(3,1,100,0.55)] ring-1 ring-navy/10 sm:mt-20 sm:aspect-[16/11] lg:mt-24 lg:aspect-[16/9] lg:rounded-[40px]"
        >
          <div
            data-manifesto-image
            className="absolute inset-x-0 -inset-y-[8%] bg-cover bg-center will-change-transform"
            style={{ backgroundImage: "url(/images/svc-saas.webp)" }}
          />
          <div
            data-manifesto-shade
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,1,100,0.22)_0%,rgba(3,1,100,0.04)_36%,rgba(3,1,100,0.9)_100%)]"
          />
          <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-9 lg:p-12">
            <div className="flex items-start justify-between gap-4">
              <span
                data-manifesto-fade
                className="rounded-full border border-cream/20 bg-navy/35 px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-cream/85 uppercase backdrop-blur-md sm:text-xs"
              >
                Inside the studio
              </span>
              <span
                data-manifesto-fade
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-navy/35 text-yellow backdrop-blur-md sm:flex"
              >
                <Sparkles size={18} aria-hidden />
              </span>
            </div>

            <div>
              <p className="text-[clamp(2.2rem,5.6vw,4.8rem)] leading-[0.92] font-semibold tracking-[-0.052em] text-cream">
                <span className="block overflow-hidden pb-[0.05em]">
                  <span data-manifesto-line className="block">
                    Two minds.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.07em]">
                  <span data-manifesto-line className="block">
                    One standard<span className="text-yellow">.</span>
                  </span>
                </span>
              </p>
              <p
                data-manifesto-fade
                className="mt-5 max-w-md text-base leading-relaxed text-cream/70 sm:text-lg"
              >
                From the first sketch to the final deploy, we stay close to the
                details — and own the outcome together.
              </p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
