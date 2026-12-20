"use client";

import { useRef } from "react";
import { CheckCircle2, Code2, Compass, PenTool, type LucideIcon } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";

type Step = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  Icon: LucideIcon;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand the problem.",
    description:
      "We dig into your goals, users and constraints to define what success actually looks like.",
    Icon: Compass,
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Plan the experience and architecture.",
    description:
      "We map the user journey and system design before a line of production code is written.",
    Icon: PenTool,
  },
  {
    number: "03",
    title: "Develop",
    subtitle: "Build and integrate.",
    description:
      "We ship in tight iterations, integrating AI, APIs and interfaces as one cohesive product.",
    Icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    subtitle: "Test, deploy and improve.",
    description:
      "We harden, launch and keep improving with real usage, feedback and clear measurements.",
    Icon: CheckCircle2,
  },
];

export function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // ── Full motion: header + per-step reveals on all sizes ──────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const headTl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 74%",
        },
      });
      headTl
        .from(q("[data-process-head]"), {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
        })
        .from(
          q("[data-process-intro]"),
          { y: 22, opacity: 0, duration: 0.75 },
          "-=0.58"
        );

      q("[data-process-step]").forEach((step) => {
        gsap.from(step, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: step,
            start: "top 86%",
          },
        });
      });

      gsap.fromTo(
        q("[data-process-bg]"),
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        }
      );
    });

    // ── Desktop: horizontal scrub-filled timeline ────────────────
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const list = q("[data-process-list]")[0];
        const progress = q("[data-process-progress-h]")[0];
        if (!list || !progress) return;

        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 72%",
              end: "bottom 68%",
              scrub: 0.6,
            },
          }
        );

        // Nodes light up as the progress line passes them
        q("[data-process-node]").forEach((node, i) => {
          gsap.to(node, {
            backgroundColor: "#e8e085",
            color: "#030164",
            borderColor: "#e8e085",
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: list,
              start: `top ${68 - i * 14}%`,
              toggleActions: "play none none reverse",
            },
          });
        });
      }
    );

    // ── Mobile: vertical scrub-filled timeline ───────────────────
    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const list = q("[data-process-list]")[0];
        const progress = q("[data-process-progress-v]")[0];
        if (!list || !progress) return;

        gsap.fromTo(
          progress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 76%",
              end: "bottom 82%",
              scrub: 0.5,
            },
          }
        );

        q("[data-process-node]").forEach((node) => {
          gsap.to(node, {
            backgroundColor: "#e8e085",
            color: "#030164",
            borderColor: "#e8e085",
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: node,
              start: "top 74%",
              toggleActions: "play none none reverse",
            },
          });
        });
      }
    );

    // ── Reduced motion: static full progress + short fades ───────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(q("[data-process-progress-h]"), { scaleX: 1 });
      gsap.set(q("[data-process-progress-v]"), { scaleY: 1 });
      gsap.set(q("[data-process-node]"), {
        backgroundColor: "#e8e085",
        color: "#030164",
        borderColor: "#e8e085",
      });
      gsap.from(
        q("[data-process-head], [data-process-intro], [data-process-step]"),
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
      id="process"
      className="on-dark grain-dark relative overflow-hidden bg-navy text-cream"
      aria-labelledby="process-heading"
    >
      {/* Image backdrop + atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          data-process-bg
          className="absolute -inset-y-[5%] inset-x-0 bg-cover bg-center opacity-30 will-change-transform"
          style={{ backgroundImage: "url(/images/light-waves.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(3,1,100,0.95)_0%,rgba(3,1,100,0.9)_52%,rgba(3,1,100,0.82)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_12%,rgba(54,49,153,0.32),transparent_48%),radial-gradient(ellipse_at_10%_90%,rgba(45,116,149,0.24),transparent_46%)]" />
        <Aurora
          className="top-[-14rem] right-[-10rem] h-[44rem] w-[44rem]"
          color="rgba(54, 49, 153, 0.34)"
          depth={0.12}
          delay={-7}
        />
        <Aurora
          className="bottom-[-18rem] left-[-12rem] h-[46rem] w-[46rem]"
          color="rgba(45, 116, 149, 0.26)"
          depth={-0.1}
          delay={-19}
        />
        <DrawPath
          d="M0 120 C 190 16, 410 12, 610 76 C 740 118, 880 100, 1040 22"
          viewBox="0 0 1040 140"
          scrub
          strokeWidth={1.2}
          className="absolute top-24 right-0 hidden h-36 w-[min(56vw,50rem)] text-yellow/25 lg:block"
        />
        <span
          data-parallax="0.12"
          suppressHydrationWarning
          className="absolute -top-10 right-0 hidden font-semibold leading-[0.75] tracking-[-0.08em] text-outline-yellow text-[clamp(11rem,24vw,22rem)] opacity-35 select-none will-change-transform lg:block"
        >
          06
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 sm:py-28 lg:py-36">
        <div className="mb-14 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-8">
          <h2
            id="process-heading"
            data-process-head
            className="max-w-3xl text-[clamp(2.6rem,6.2vw,5.2rem)] leading-[0.92] font-semibold tracking-[-0.052em] md:relative"
          >
            A clear path from
            <span className="block text-yellow">idea to launch.</span>
            <DrawPath
              d="M4 8 C 90 2, 230 2, 340 7 C 368 8, 386 9, 398 7"
              viewBox="0 0 400 14"
              start="top 78%"
              duration={1.5}
              delay={0.25}
              strokeWidth={2.2}
              className="mt-5 block h-3 w-[min(21rem,68%)] text-yellow/45 md:absolute md:top-full md:left-0"
            />
          </h2>
          <p
            data-process-intro
            className="max-w-md text-lg leading-relaxed text-cream/65 sm:text-xl md:pb-1"
          >
            Four focused stages. Tight feedback loops. No black boxes — you see
            the product take shape at every step.
          </p>
        </div>

        <div data-process-list className="relative mt-4 md:mt-8">
          {/* Mobile vertical track */}
          <div
            aria-hidden
            className="absolute top-7 bottom-7 left-7 w-px -translate-x-1/2 bg-cream/15 md:hidden"
          >
            <span
              data-process-progress-v
              className="absolute inset-0 origin-top bg-gradient-to-b from-yellow via-yellow/70 to-yellow"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          {/* Desktop horizontal track — spans node center to node center */}
          <div
            aria-hidden
            className="absolute top-7 right-[calc(25%-49px)] left-7 hidden h-px bg-cream/15 md:block"
          >
            <span
              data-process-progress-h
              className="absolute inset-0 origin-left bg-gradient-to-r from-yellow via-yellow/70 to-yellow"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-0 md:grid-cols-4 md:gap-7">
            {steps.map((step) => {
              const Icon = step.Icon;
              return (
                <li
                  key={step.number}
                  data-process-step
                  className="relative flex gap-5 pb-12 last:pb-0 md:flex-col md:gap-0 md:pb-0"
                >
                  {/* Numbered node on the timeline */}
                  <span
                    data-process-node
                    className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] border border-cream/15 bg-navy text-base font-semibold tracking-[-0.02em] text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_0_0_7px_var(--color-navy),0_12px_26px_-14px_rgba(0,0,0,0.7)] backdrop-blur-xl"
                  >
                    {step.number}
                  </span>

                  <div className="flex-1 pt-1 md:mt-8 md:pt-0">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] border border-cream/10 bg-cream/[0.055] text-yellow shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                        <Icon size={18} aria-hidden />
                      </span>
                      <h3 className="text-[clamp(1.9rem,3vw,2.55rem)] leading-none font-semibold tracking-[-0.04em] text-cream">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-base font-medium text-yellow/85">
                      {step.subtitle}
                    </p>
                    <p className="mt-2.5 max-w-[17rem] text-[15px] leading-relaxed text-cream/55">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
