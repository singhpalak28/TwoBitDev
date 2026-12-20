"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MorphText } from "@/components/morph-text";
import { HeroOrbits } from "@/components/hero-orbits";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import {
  useIsoLayoutEffect,
  scrollToSection,
} from "@/lib/use-iso-layout-effect";

const morphImages = [
  "/images/morph-a.webp",
  "/images/morph-b.webp",
  "/images/morph-c.webp",
];

const stats = [
  { value: "06", label: "Services", accent: "text-navy" },
  { value: "04", label: "Featured builds", accent: "text-indigo" },
  { value: "25", label: "Tools in our stack", accent: "text-ocean" },
  { value: "04", label: "Stages to launch", accent: "text-navy" },
];

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // ── Full motion ──────────────────────────────────────────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        delay: 0.08,
        defaults: { ease: "power3.out" },
      });

      tl.from(q("[data-hero-line]"), {
        yPercent: 112,
        rotate: 1.2,
        duration: 1.05,
        stagger: 0.1,
      })
        .from(
          q("[data-hero-tagline]"),
          { y: 22, opacity: 0, duration: 0.8 },
          "-=0.62"
        )
        .from(
          q("[data-hero-copy]"),
          { y: 22, opacity: 0, duration: 0.8 },
          "-=0.62"
        )
        .from(
          q("[data-hero-cta]"),
          { y: 18, opacity: 0, duration: 0.65 },
          "-=0.52"
        )
        .from(
          q("[data-hero-stat]"),
          { y: 22, opacity: 0, duration: 0.7, stagger: 0.07 },
          "-=0.45"
        );

      // Scroll-linked depth: background slowly drifts, title eases up
      gsap.to(q("[data-hero-bg]"), {
        yPercent: 12,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
      gsap.to(q("[data-hero-title]"), {
        y: 46,
        scale: 0.95,
        transformOrigin: "50% 0%",
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Scroll cue line draws in after the headline settles
      const cue = q("[data-hero-cue-line]")[0];
      if (cue) {
        gsap.from(cue, {
          scaleY: 0,
          transformOrigin: "50% 0%",
          duration: 0.8,
          delay: 1.35,
          ease: "power3.out",
        });
      }
    });

    // ── Cursor-responsive depth (fine pointers only) ──────────────
    mm.add(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const layers = q("[data-hero-depth]").map((el) => ({
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }),
          depth: Number((el as HTMLElement).dataset.heroDepth ?? 0.05),
        }));

        const spot = q("[data-hero-spot]")[0];
        let spotX: ((v: number) => void) | undefined;
        let spotY: ((v: number) => void) | undefined;
        let spotVisible = false;

        if (spot) {
          gsap.set(spot, {
            xPercent: -50,
            yPercent: -50,
            x: root.clientWidth / 2,
            y: root.clientHeight * 0.42,
          });
          spotX = gsap.quickTo(spot, "x", { duration: 0.75, ease: "power3" });
          spotY = gsap.quickTo(spot, "y", { duration: 0.75, ease: "power3" });
        }

        const onMove = (e: PointerEvent) => {
          const rect = root.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          layers.forEach((layer) => {
            layer.x(nx * layer.depth * 160);
            layer.y(ny * layer.depth * 160);
          });

          if (spot) {
            spotX?.(e.clientX - rect.left);
            spotY?.(e.clientY - rect.top);
            if (!spotVisible) {
              spotVisible = true;
              gsap.to(spot, { opacity: 1, duration: 0.7, overwrite: "auto" });
            }
          }
        };

        const onLeave = () => {
          layers.forEach((layer) => {
            layer.x(0);
            layer.y(0);
          });
          if (spot) {
            spotVisible = false;
            gsap.to(spot, { opacity: 0, duration: 0.5, overwrite: "auto" });
          }
        };

        root.addEventListener("pointermove", onMove, { passive: true });
        root.addEventListener("pointerleave", onLeave);

        return () => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        };
      }
    );

    // ── Reduced motion: short fades only ─────────────────────────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(
        q(
          "[data-hero-line], [data-hero-tagline], [data-hero-copy], [data-hero-cta], [data-hero-stat]"
        ),
        {
          opacity: 0,
          duration: 0.15,
          stagger: 0.015,
          ease: "none",
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="grain relative isolate overflow-hidden bg-cream text-navy"
      aria-label="Introduction"
    >
      {/* Living backdrop: image wash, drifting colour fields, paired orbits */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-hero-bg
          className="absolute inset-0 scale-[1.04] bg-cover bg-center opacity-25 will-change-transform"
          style={{ backgroundImage: "url(/images/morph-b.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,249,242,0.88)_0%,rgba(250,249,242,0.9)_52%,rgba(250,249,242,0.97)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_34%,rgba(232,224,133,0.42),transparent_58%)]" />

        <Aurora
          className="-top-48 -left-36 h-[40rem] w-[40rem]"
          color="rgba(232, 224, 133, 0.5)"
          depth={0.18}
          delay={-3}
        />
        <Aurora
          className="top-1/4 -right-44 h-[36rem] w-[36rem]"
          color="rgba(45, 116, 149, 0.22)"
          depth={-0.1}
          delay={-11}
        />
        <Aurora
          className="bottom-[-12rem] left-1/3 h-[34rem] w-[34rem]"
          color="rgba(54, 49, 153, 0.18)"
          depth={0.08}
          delay={-17}
        />

        <div
          data-parallax="0.09"
          suppressHydrationWarning
          className="absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <div data-hero-depth="0.06" className="will-change-transform">
            <HeroOrbits className="h-[min(152vw,1180px)] w-[min(152vw,1180px)] max-w-none opacity-70" />
          </div>
        </div>

        <div
          data-hero-spot
          className="absolute top-0 left-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(232,224,133,0.42),transparent_62%)] opacity-0 will-change-transform"
        />
      </div>

      {/* Vertical scroll cue */}
      <div
        aria-hidden
        className="absolute right-7 bottom-32 z-10 hidden flex-col items-center gap-3 lg:flex"
      >
        <span className="text-[10px] font-medium tracking-[0.32em] text-navy/35 uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span
          data-hero-cue-line
          className="relative block h-16 w-px overflow-hidden bg-navy/15"
        >
          <span className="scroll-cue-line absolute inset-x-0 top-0 block h-1/2 bg-navy/55" />
        </span>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col items-center justify-center px-6 pt-36 pb-16 text-center sm:px-8 lg:pt-40 lg:pb-20">
        <h1
          data-hero-title
          className="mx-auto max-w-full text-[clamp(3rem,13.4vw,12rem)] leading-[0.82] font-semibold tracking-[-0.06em]"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block">
              <MorphText
                text="TWOBITDEV"
                images={morphImages}
                hold={3.4}
                className="font-display block font-bold tracking-[-0.045em] whitespace-nowrap opacity-95"
              />
            </span>
          </span>
        </h1>

        <p
          data-hero-tagline
          className="mt-7 text-[clamp(1.4rem,2.7vw,2.3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-navy sm:mt-8"
        >
          We turn ideas into{" "}
          <span className="relative inline-block text-indigo">
            digital reality.
            <DrawPath
              d="M2 10 C 70 2, 210 2, 398 8"
              viewBox="0 0 400 14"
              trigger="mount"
              delay={1.05}
              duration={1.2}
              strokeWidth={2.6}
              className="absolute -bottom-1.5 left-0 h-3 w-full text-indigo/45"
            />
          </span>
        </p>

        <p
          data-hero-copy
          className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-navy/65 sm:text-lg lg:text-xl"
        >
          We design, engineer and build digital products, intelligent
          applications and experiences that make a difference.
        </p>

        <div
          data-hero-cta
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 lg:mt-12"
        >
          <button
            type="button"
            onClick={() => scrollToSection("work")}
            className="btn btn-primary group px-6 py-4 text-[15px]"
          >
            Explore our work
            <ArrowDown
              size={16}
              aria-hidden
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5"
            />
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="btn btn-glass-light group px-6 py-4 text-[15px]"
          >
            Let&apos;s talk
            <ArrowUpRight
              size={16}
              aria-hidden
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>

      {/* Numbers band */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-12 sm:px-8">
        <dl
          data-hero-stats
          className="glass-light grid grid-cols-2 overflow-hidden rounded-[28px] sm:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-hero-stat
              className={`flex flex-col-reverse gap-1 border-navy/10 py-5 text-left sm:border-b-0 sm:border-l sm:border-navy/10 sm:px-8 sm:py-7 sm:text-center ${
                i < 2 ? "border-b" : ""
              } ${i % 2 === 1 ? "border-l" : ""} ${
                i === 0 ? "sm:border-l-0" : ""
              }`}
            >
              <dt className="text-sm font-medium text-navy/55 sm:text-[15px]">
                {stat.label}
              </dt>
              <dd
                className={`text-4xl leading-none font-semibold tracking-[-0.05em] sm:text-5xl lg:text-6xl ${stat.accent}`}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
