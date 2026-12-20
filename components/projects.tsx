"use client";

import { useRef } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MorphText } from "@/components/morph-text";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import {
  useIsoLayoutEffect,
  scrollToSection,
} from "@/lib/use-iso-layout-effect";
import { GitHubIcon } from "@/components/icons";
import {
  AiTutorMockup,
  AiWebMockup,
  CoWatchMockup,
  KnowledgeEngineMockup,
} from "@/components/project-mockups";

const morphImages = [
  "/images/morph-a.webp",
  "/images/morph-b.webp",
  "/images/morph-c.webp",
];

type Project = {
  index: string;
  name: string;
  category: string;
  description: string;
  tech: string[];
  live: string;
  repo: string;
  image: string;
  mockup: () => React.JSX.Element;
};

const projects: Project[] = [
  {
    index: "01",
    name: "AI Tutor",
    category: "EdTech / AI",
    description:
      "A conversational learning companion that adapts to each student's pace, generates practice sets and explains mistakes step by step.",
    tech: ["Next.js", "FastAPI", "OpenAI", "PostgreSQL"],
    live: "https://example.com/",
    repo: "https://github.com/",
    image: "/images/project-tutor.webp",
    mockup: AiTutorMockup,
  },
  {
    index: "02",
    name: "Knowledge Engine",
    category: "Enterprise RAG",
    description:
      "A retrieval-augmented workspace that searches across internal documents and returns cited, trustworthy answers in seconds.",
    tech: ["LangChain", "Pinecone", "Python", "React"],
    live: "https://example.com/",
    repo: "https://github.com/",
    image: "/images/project-knowledge.webp",
    mockup: KnowledgeEngineMockup,
  },
  {
    index: "03",
    name: "CoWatch",
    category: "Realtime collaboration",
    description:
      "Real-time review rooms where distributed teams watch, annotate and discuss product demos together — without leaving the browser.",
    tech: ["WebRTC", "Socket.IO", "Node.js", "Redis"],
    live: "https://example.com/",
    repo: "https://github.com/",
    image: "/images/project-cowatch.webp",
    mockup: CoWatchMockup,
  },
  {
    index: "04",
    name: "AI Web",
    category: "Generative product",
    description:
      "A no-code studio that turns a plain-language brief into a responsive, deployable landing page in under a minute.",
    tech: ["Next.js", "Tailwind CSS", "LLM Agents", "Vercel"],
    live: "https://example.com/",
    repo: "https://github.com/",
    image: "/images/project-aiweb.webp",
    mockup: AiWebMockup,
  },
];

export function Projects() {
  const rootRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // ── Full motion ──────────────────────────────────────────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const headTl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 74%",
        },
      });
      headTl
        .from(q("[data-work-head]"), {
          y: 34,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
        })
        .from(
          q("[data-work-intro]"),
          { y: 22, opacity: 0, duration: 0.7 },
          "-=0.55"
        )
        .from(
          q("[data-work-cta]"),
          { y: 30, opacity: 0, duration: 0.75 },
          "-=0.4"
        );

      // Each project spread reveals on its own
      q("[data-project-panel]").forEach((panel) => {
        gsap.from(panel.querySelector("[data-project-visual]"), {
          y: 56,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 78%",
          },
        });

        gsap.from(panel.querySelectorAll("[data-project-copy] > *"), {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 72%",
          },
        });

        // Full-bleed background image drifts against scroll
        const bg = panel.querySelector("[data-project-bg]");
        if (bg) {
          gsap.fromTo(
            bg,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }

        // Mockup floats against scroll
        const visual = panel.querySelector("[data-project-visual]");
        if (visual) {
          gsap.to(visual, {
            y: -22,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      });
    });

    // ── Reduced motion: short fades only ─────────────────────────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(
        q(
          "[data-work-head], [data-work-intro], [data-project-panel], [data-work-cta]"
        ),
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
      id="work"
      className="on-dark grain-dark relative overflow-hidden bg-[#02014d] text-cream"
      aria-labelledby="work-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_14%_0%,rgba(45,116,149,0.22),transparent_44%),radial-gradient(ellipse_at_88%_82%,rgba(54,49,153,0.28),transparent_46%)]" />
        <Aurora
          className="top-[-14rem] right-[-8rem] h-[44rem] w-[44rem]"
          color="rgba(232, 224, 133, 0.16)"
          depth={0.12}
          delay={-5}
        />
        <Aurora
          className="bottom-[-16rem] left-[-12rem] h-[46rem] w-[46rem]"
          color="rgba(45, 116, 149, 0.26)"
          depth={-0.1}
          delay={-16}
        />
        <span
          data-parallax="0.12"
          suppressHydrationWarning
          className="absolute -top-10 right-0 hidden text-[clamp(11rem,24vw,22rem)] leading-[0.75] font-semibold tracking-[-0.08em] text-outline-yellow opacity-35 select-none will-change-transform lg:block"
        >
          04
        </span>
      </div>

      {/* Header */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 sm:px-8 sm:pt-28 lg:pt-36">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:pb-9">
          <h2
            id="work-heading"
            data-work-head
            className="max-w-3xl text-[clamp(2.7rem,6.4vw,5.4rem)] leading-[0.92] font-semibold tracking-[-0.052em] md:relative"
          >
            <span className="block text-cream">Featured</span>
            <span className="block">
              <MorphText text="projects." images={morphImages} hold={3.2} />
            </span>
            <DrawPath
              d="M4 8 C 90 2, 230 2, 340 7 C 368 8, 386 9, 398 7"
              viewBox="0 0 400 14"
              start="top 78%"
              duration={1.5}
              delay={0.3}
              strokeWidth={2.2}
              className="mt-6 block h-3 w-[min(21rem,68%)] text-yellow/50 md:absolute md:top-full md:left-0"
            />
          </h2>
          <p
            data-work-intro
            className="max-w-sm text-lg leading-relaxed text-cream/60 sm:text-xl md:pb-1"
          >
            A closer look at products where design, engineering and AI came
            together to solve something real.
          </p>
        </div>
      </div>

      {/* Editorial spreads */}
      <div className="relative z-10 mt-14 sm:mt-16 lg:mt-20">
        {projects.map((project, i) => {
          const Mockup = project.mockup;
          const flipped = i % 2 === 1;
          return (
            <article
              key={project.name}
              data-project-panel
              aria-labelledby={`project-${i + 1}-title`}
              className="relative overflow-hidden border-t border-cream/10"
            >
              {/* Full-bleed image backdrop with dark ink wash */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-0"
              >
                <div
                  data-project-bg
                  className="absolute inset-0 scale-[1.08] bg-cover bg-center opacity-30 will-change-transform"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div
                  className={`absolute inset-0 ${
                    flipped
                      ? "bg-[linear-gradient(270deg,rgba(2,1,77,0.97)_0%,rgba(2,1,77,0.9)_46%,rgba(2,1,77,0.62)_100%)]"
                      : "bg-[linear-gradient(90deg,rgba(2,1,77,0.97)_0%,rgba(2,1,77,0.9)_46%,rgba(2,1,77,0.62)_100%)]"
                  }`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,1,77,0.35)_0%,transparent_28%,transparent_72%,rgba(2,1,77,0.35)_100%)]" />
              </div>

              <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:py-28">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 xl:gap-20">
                  {/* Visual: browser + product mockup */}
                  <div
                    data-project-visual
                    className={`relative will-change-transform ${
                      flipped ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(232,224,133,0.16),transparent_65%)] blur-2xl"
                    />
                    <figure>
                      <div className="overflow-hidden rounded-[32px] border border-cream/12 bg-[#04033d]/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_36px_90px_-24px_rgba(0,0,0,0.6)] ring-1 ring-cream/[0.04] backdrop-blur-xl">
                        {/* Browser chrome */}
                        <div className="flex items-center gap-3 border-b border-cream/10 px-5 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-ocean" />
                            <span className="h-2.5 w-2.5 rounded-full bg-yellow/75" />
                            <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
                          </div>
                          <div className="mx-auto h-5 w-1/2 max-w-[18rem] rounded-full border border-cream/10 bg-cream/[0.04] shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />
                        </div>
                        <div className="aspect-[16/11] overflow-hidden">
                          <Mockup />
                        </div>
                      </div>
                    </figure>
                  </div>

                  {/* Copy */}
                  <div
                    data-project-copy
                    className={`relative flex flex-col ${
                      flipped ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="text-outline-yellow text-[clamp(4.5rem,9vw,7.5rem)] leading-[0.72] font-semibold tracking-[-0.07em] select-none"
                    >
                      {project.index}
                    </span>

                    <p className="mt-5 text-base font-medium text-yellow/90">
                      {project.category}
                    </p>

                    <h3
                      id={`project-${i + 1}-title`}
                      className="mt-2 text-[clamp(2.5rem,5.1vw,4.4rem)] leading-[0.94] font-semibold tracking-[-0.045em] text-cream"
                    >
                      {project.name}
                    </h3>

                    <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/65 sm:text-[17px]">
                      {project.description}
                    </p>

                    <p className="mt-6 max-w-lg text-[15px] leading-relaxed font-medium text-cream/70">
                      {project.tech.join(" / ")}
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-3">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo (opens in new tab)`}
                        className="btn btn-accent group px-5 py-2.5 text-[15px]"
                      >
                        Live demo
                        <ArrowUpRight
                          size={15}
                          aria-hidden
                          className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        />
                      </a>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} source code on GitHub (opens in new tab)`}
                        className="btn btn-ghost-dark group px-5 py-2.5 text-[15px]"
                      >
                        <GitHubIcon size={15} />
                        GitHub
                        <ExternalLink
                          size={13}
                          aria-hidden
                          className="opacity-60 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Closing invitation */}
      <div
        data-work-cta
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 sm:px-8 sm:pb-28 lg:pb-36"
      >
        <div className="flex flex-col gap-7 border-t border-cream/10 pt-12 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-[clamp(1.8rem,3.8vw,3rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-cream">
            Have a product in mind?{" "}
            <span className="text-yellow">Let&apos;s make it real.</span>
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="btn btn-accent group shrink-0 px-5 py-3 text-[15px]"
          >
            Start a conversation
            <ArrowUpRight
              size={16}
              aria-hidden
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
