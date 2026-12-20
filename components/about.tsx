"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MorphText } from "@/components/morph-text";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import {
  useIsoLayoutEffect,
  scrollToSection,
} from "@/lib/use-iso-layout-effect";

const morphImages = [
  "/images/morph-b.webp",
  "/images/morph-c.webp",
  "/images/morph-a.webp",
];

const highlights = [
  {
    index: "01",
    title: "Meaningful software",
    description:
      "We build products people actually use — thoughtful, reliable and designed to last beyond launch day.",
  },
  {
    index: "02",
    title: "Emerging technologies",
    description:
      "We experiment with AI, agents and new tooling to find what genuinely moves the needle for your product.",
  },
  {
    index: "03",
    title: "Complex → practical",
    description:
      "We untangle hard problems into clear architecture and software that ships, scales and stays maintainable.",
  },
  {
    index: "04",
    title: "Craft, end to end",
    description:
      "From first sketch to production deploy, we stay close to the details and own the outcome together.",
  },
];

export function About() {
  const rootRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // ── Full motion ──────────────────────────────────────────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 70%",
        },
      });

      tl.from(q("[data-about-line]"), {
        yPercent: 112,
        rotate: 1.2,
        duration: 1,
        stagger: 0.09,
      })
        .from(
          q("[data-about-copy] > *"),
          { y: 22, opacity: 0, duration: 0.8, stagger: 0.09 },
          "-=0.62"
        )
        .from(
          q("[data-about-media]"),
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.15,
            ease: "power3.inOut",
          },
          "-=0.62"
        )
        .from(
          q("[data-about-highlight]"),
          { y: 30, opacity: 0, duration: 0.75, stagger: 0.08 },
          "-=0.7"
        )
        .from(
          q("[data-about-cta]"),
          { y: 16, opacity: 0, duration: 0.55 },
          "-=0.42"
        );

      // Image parallax inside the plate
      gsap.fromTo(
        q("[data-about-image]"),
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-about-media]")[0],
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    });

    // ── Reduced motion: short fades only ─────────────────────────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(
        q(
          "[data-about-line], [data-about-copy] > *, [data-about-media], [data-about-highlight], [data-about-cta]"
        ),
        {
          opacity: 0,
          duration: 0.15,
          stagger: 0.02,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      className="on-dark grain-dark relative overflow-hidden bg-navy text-cream"
      aria-labelledby="about-heading"
    >
      {/* Image backdrop + atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url(/images/morph-b.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,1,100,0.92)_0%,rgba(3,1,100,0.95)_55%,rgba(3,1,100,0.98)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_16%_12%,rgba(232,224,133,0.12),transparent_46%),radial-gradient(ellipse_at_88%_88%,rgba(45,116,149,0.28),transparent_48%)]" />
        <Aurora
          className="-top-52 left-[-10rem] h-[42rem] w-[42rem]"
          color="rgba(232, 224, 133, 0.2)"
          depth={0.14}
          delay={-6}
        />
        <Aurora
          className="right-[-12rem] bottom-[-14rem] h-[44rem] w-[44rem]"
          color="rgba(45, 116, 149, 0.3)"
          depth={-0.1}
          delay={-15}
        />
        <span
          data-parallax="0.12"
          suppressHydrationWarning
          className="absolute -top-10 right-0 hidden font-semibold leading-[0.75] tracking-[-0.08em] text-outline-yellow text-[clamp(11rem,24vw,22rem)] opacity-35 select-none will-change-transform lg:block"
        >
          02
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-8">
          {/* Heading */}
          <div className="lg:relative">
            <h2
              id="about-heading"
              className="text-[clamp(2.7rem,6.4vw,5.5rem)] leading-[0.9] font-semibold tracking-[-0.052em]"
            >
              <span className="block overflow-hidden pb-[0.05em]">
                <span data-about-line className="block">
                  Small team.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-about-line className="block">
                  <MorphText text="Big ideas." images={morphImages} hold={3} />
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-about-line className="block">
                  Serious engineering
                  <span className="text-yellow">.</span>
                </span>
              </span>
            </h2>
            <DrawPath
              d="M4 8 C 90 2, 230 2, 340 7 C 366 8, 384 9, 398 7"
              viewBox="0 0 400 14"
              start="top 82%"
              duration={1.5}
              delay={0.25}
              strokeWidth={2.2}
              className="mt-5 block h-3 w-[min(22rem,72%)] text-yellow/50 lg:absolute lg:top-full lg:left-0"
            />
          </div>

          {/* Story */}
          <div
            data-about-copy
            className="flex flex-col justify-end gap-5 text-lg leading-relaxed text-cream/65 sm:text-xl lg:pb-1"
          >
            <p>
              TwoBitDev is a small, hands-on digital product studio. We partner
              with founders and teams to turn ambitious ideas into software
              that works — and matters.
            </p>
            <p className="text-cream/45">
              We believe the best products come from staying curious. So we
              build meaningful software, experiment with emerging
              technologies, and turn complex problems into practical
              solutions.
            </p>
          </div>
        </div>

        {/* Image plate + numbered list */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <figure data-about-media className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_80px_-36px_rgba(0,0,0,0.8)] ring-1 ring-cream/10">
              <div
                data-about-image
                className="absolute inset-x-0 -inset-y-[7%] bg-cover bg-center will-change-transform"
                style={{ backgroundImage: "url(/images/about-arch.webp)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent" />
              <p className="absolute right-6 bottom-6 left-6 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-cream">
                Small by design.
                <span className="block text-yellow">Senior by default.</span>
              </p>
            </div>
          </figure>

          <div className="flex flex-col">
            <div className="relative">
              <DrawPath
                d="M0 2 H 1200"
                viewBox="0 0 1200 4"
                trigger="scroll"
                start="top 78%"
                duration={1.4}
                strokeWidth={1.5}
                className="absolute -top-0.5 left-0 z-10 h-0.5 w-full text-yellow/55"
              />
              <ol className="border-t border-cream/15">
              {highlights.map((item) => (
                <li
                  key={item.title}
                  data-about-highlight
                  className="group border-b border-cream/15"
                >
                  <div className="grid grid-cols-[2.75rem_1fr] gap-x-4 gap-y-2 py-7 sm:grid-cols-[4rem_1fr_1.15fr] sm:gap-x-6 sm:py-8">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[13px] border border-cream/10 bg-cream/[0.045] text-[15px] font-semibold tracking-[-0.01em] text-cream/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 group-hover:border-yellow/30 group-hover:bg-yellow/[0.08] group-hover:text-yellow">
                      {item.index}
                    </span>
                    <h3 className="text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-cream transition-colors duration-300 group-hover:text-yellow sm:self-start">
                      {item.title}
                    </h3>
                    <p className="col-start-2 max-w-md text-[15px] leading-relaxed text-cream/55 sm:col-start-3 sm:self-center sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
              </ol>
            </div>

            <div data-about-cta className="mt-10">
              <button
                type="button"
                onClick={() => scrollToSection("services")}
                className="btn btn-glass-dark group px-5 py-3 text-[15px]"
              >
                See what we do
                <ArrowUpRight
                  size={18}
                  aria-hidden
                  className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
