"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";

type Service = {
  index: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
};

const services: Service[] = [
  {
    index: "01",
    title: "Full-stack web development",
    description:
      "Production-ready web applications — from database schema to pixel-perfect interface.",
    tags: ["React", "Next.js", "Node"],
    image: "/images/svc-web.webp",
    alt: "Code on a dark screen, graded in brand blue.",
  },
  {
    index: "02",
    title: "AI & machine learning solutions",
    description:
      "Models, RAG pipelines and intelligent features that turn your data into working products.",
    tags: ["PyTorch", "LangChain", "RAG"],
    image: "/images/svc-ml.webp",
    alt: "Abstract nebula of blue and gold particles.",
  },
  {
    index: "03",
    title: "AI agents & automation",
    description:
      "Tool-using agents and automated workflows that take repetitive work off your team's plate.",
    tags: ["Agents", "Tools", "Workflows"],
    image: "/images/svc-agents.webp",
    alt: "Flowing indigo wave lines.",
  },
  {
    index: "04",
    title: "API & backend engineering",
    description:
      "Fast, secure APIs and scalable services designed to plug into anything.",
    tags: ["REST", "GraphQL", "Postgres"],
    image: "/images/svc-api.webp",
    alt: "Macro circuit board in ocean blue and yellow.",
  },
  {
    index: "05",
    title: "SaaS & product development",
    description:
      "From zero to launch — architecture, subscriptions, dashboards and everything in between.",
    tags: ["MVP", "Billing", "Scale"],
    image: "/images/svc-saas.webp",
    alt: "Team planning a product around a laptop.",
  },
  {
    index: "06",
    title: "UI/UX & frontend engineering",
    description:
      "Interfaces people enjoy using, built with accessible, performant front-end craft.",
    tags: ["Design", "Motion", "a11y"],
    image: "/images/svc-uiux.webp",
    alt: "Hand sketching interface wireframes on paper.",
  },
];

export function Services() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // Scroll-driven selection: the card whose row crosses the viewport
    // midpoint becomes active, so the preview image changes as you scroll
    // (hover, focus and click still override it at any time).
    const setupScrollSpy = () => {
      q("[data-service-row]").forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    };

    // ── Full motion ──────────────────────────────────────────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setupScrollSpy();
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 74%",
        },
      });

      tl.from(q("[data-services-head]"), {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
      })
        .from(
          q("[data-service-row]"),
          { y: 30, opacity: 0, duration: 0.75, stagger: 0.07 },
          "-=0.5"
        )
        .from(
          q("[data-services-preview]"),
          { y: 36, opacity: 0, duration: 0.9 },
          "-=0.7"
        );

      // Quiet scroll parallax on the washed backdrop
      gsap.fromTo(
        q("[data-services-bg]"),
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

      // Cinematic preview drift: the sticky image glides downward through
      // the section while its artwork slowly zooms in.
      gsap.fromTo(
        q("[data-services-preview-card]"),
        { y: -56 },
        {
          y: 104,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        q("[data-services-preview-zoom]"),
        { scale: 1.04 },
        {
          scale: 1.18,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    });

    // ── Reduced motion: short fades only ─────────────────────────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      setupScrollSpy();
      gsap.from(
        q(
          "[data-services-head], [data-service-row], [data-services-preview]"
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
      id="services"
      className="grain relative overflow-hidden bg-cream text-navy"
      aria-labelledby="services-heading"
    >
      {/* Washed image backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          data-services-bg
          className="absolute -inset-y-[5%] inset-x-0 bg-cover bg-center opacity-30 will-change-transform"
          style={{ backgroundImage: "url(/images/light-waves.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,249,242,0.94)_0%,rgba(250,249,242,0.9)_55%,rgba(250,249,242,0.97)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_4%,rgba(232,224,133,0.22),transparent_48%)]" />
        <Aurora
          className="-top-48 right-[-10rem] h-[40rem] w-[40rem]"
          color="rgba(232, 224, 133, 0.4)"
          depth={0.14}
          delay={-9}
        />
        <Aurora
          className="left-[-12rem] bottom-[-16rem] h-[42rem] w-[42rem]"
          color="rgba(45, 116, 149, 0.2)"
          depth={-0.1}
          delay={-18}
        />
        <DrawPath
          d="M0 148 C 170 24, 430 8, 650 66 C 770 98, 850 96, 920 42"
          viewBox="0 0 920 160"
          scrub
          strokeWidth={1.2}
          className="absolute -top-6 right-0 hidden h-40 w-[min(58vw,52rem)] text-ocean/30 lg:block"
        />
        <span
          data-parallax="0.12"
          suppressHydrationWarning
          className="absolute -top-10 right-0 hidden font-semibold leading-[0.75] tracking-[-0.08em] text-outline-navy text-[clamp(11rem,24vw,22rem)] opacity-60 select-none will-change-transform lg:block"
        >
          03
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 sm:py-28 lg:py-36">
        <div className="mb-12 grid grid-cols-1 gap-8 md:mb-16 md:grid-cols-[1.3fr_0.7fr] md:items-end md:gap-12">
          <h2
            id="services-heading"
            data-services-head
            className="text-[clamp(2.6rem,6.2vw,5.2rem)] leading-[0.92] font-semibold tracking-[-0.052em]"
          >
            Services built for
            <span className="block text-ocean">real products.</span>
          </h2>
          <div data-services-head className="md:pb-1">
            <p className="max-w-md text-lg leading-relaxed text-navy/60 sm:text-xl">
              One studio, six ways we help — from first architecture sketch to
              the last production deploy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 xl:gap-20">
          {/* Numbered index */}
          <ul className="flex flex-col gap-1.5">
            {services.map((service, i) => {
              const isActive = active === i;
              return (
                <li
                  key={service.index}
                  data-service-row
                  onPointerEnter={() => setActive(i)}
                  className={`service-row ${isActive ? "service-row-active" : ""}`}
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="block w-full rounded-[1.5rem] px-4 py-7 text-left focus-visible:outline-offset-4 focus-visible:outline-ocean sm:px-6 sm:py-8"
                  >
                    <span className="grid grid-cols-[2.4rem_1fr_auto] items-start gap-x-4 sm:grid-cols-[3.4rem_1fr_auto] sm:gap-x-6">
                      <span
                        className={`pt-1 text-2xl font-semibold tracking-[-0.04em] transition-colors duration-300 sm:text-3xl ${
                          isActive ? "text-ocean" : "text-navy/20"
                        }`}
                      >
                        {service.index}
                      </span>

                      <span className="block min-w-0">
                        <span
                          className={`block text-[clamp(1.65rem,3vw,2.55rem)] leading-[1.04] font-semibold tracking-[-0.042em] transition-colors duration-300 ${
                            isActive ? "text-navy" : "text-navy/55"
                          }`}
                        >
                          {service.title}
                        </span>
                        <span className="mt-3 block max-w-xl text-[15px] leading-relaxed text-navy/58 sm:text-base">
                          {service.description}
                        </span>
                        <span className="mt-4 block text-sm font-medium text-navy/45">
                          {service.tags.join(" / ")}
                        </span>

                        {/* Inline image on small screens */}
                        <span className="relative mt-6 block aspect-[16/9] overflow-hidden rounded-[22px] bg-navy shadow-[0_20px_46px_-24px_rgba(3,1,100,0.65)] ring-1 ring-navy/10 lg:hidden">
                          <span
                            aria-hidden
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${service.image})` }}
                          />
                          <span
                            aria-hidden
                            className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent"
                          />
                          <span
                            aria-hidden
                            className="absolute right-4 -bottom-2 text-7xl font-semibold tracking-[-0.06em] text-outline-yellow sm:text-8xl"
                          >
                            {service.index}
                          </span>
                        </span>
                      </span>

                      <span
                        className={`mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 sm:h-11 sm:w-11 ${
                          isActive
                            ? "border-navy bg-navy text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_-10px_rgba(3,1,100,0.6)]"
                            : "border-navy/12 bg-white/35 text-navy/35"
                        }`}
                      >
                        <ArrowUpRight
                          size={19}
                          aria-hidden
                          className={`motion-safe:transition-transform motion-safe:duration-300 ${
                            isActive ? "-translate-y-0.5 translate-x-0.5" : ""
                          }`}
                        />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Sticky image preview (desktop) */}
          <div data-services-preview className="relative hidden lg:block">
            <div className="sticky top-28">
              <div
                data-services-preview-card
                className="relative will-change-transform"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_36px_80px_-36px_rgba(3,1,100,0.7)] ring-1 ring-navy/10">
                  {services.map((service, i) => {
                    const isActive = active === i;
                    return (
                      <div
                        key={service.index}
                        aria-hidden
                        className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                          isActive
                            ? "scale-100 opacity-100"
                            : "pointer-events-none scale-[1.05] opacity-0"
                        }`}
                      >
                        <div
                          data-services-preview-zoom
                          className="absolute inset-0 bg-cover bg-center will-change-transform"
                          style={{ backgroundImage: `url(${service.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/15 to-transparent" />
                        <span
                          className="absolute -top-4 -right-2 text-[clamp(6rem,10vw,10rem)] leading-none font-semibold tracking-[-0.07em] text-outline-yellow"
                          aria-hidden
                        >
                          {service.index}
                        </span>
                        <div className="absolute inset-x-4 bottom-4 rounded-[22px] border border-cream/12 bg-navy/50 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl">
                          <p className="text-2xl leading-[1.05] font-semibold tracking-[-0.03em] text-cream">
                            {service.title}
                          </p>
                          <p className="mt-2 text-sm font-medium text-yellow/80">
                            {service.tags.join(" / ")}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
