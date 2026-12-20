"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MorphText } from "@/components/morph-text";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";

type LogoId =
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "framer"
  | "node"
  | "python"
  | "fastapi"
  | "go"
  | "graphql"
  | "pytorch"
  | "tensorflow"
  | "langchain"
  | "huggingface"
  | "openai"
  | "postgres"
  | "mongodb"
  | "redis"
  | "pinecone"
  | "supabase"
  | "aws"
  | "docker"
  | "kubernetes"
  | "vercel"
  | "github";

type Tech = { name: string; logo: LogoId };

const groups: { name: string; caption: string; items: Tech[] }[] = [
  {
    name: "Frontend",
    caption: "Interfaces & design systems",
    items: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "TypeScript", logo: "typescript" },
      { name: "Tailwind CSS", logo: "tailwind" },
      { name: "Framer Motion", logo: "framer" },
    ],
  },
  {
    name: "Backend",
    caption: "APIs, services & logic",
    items: [
      { name: "Node.js", logo: "node" },
      { name: "Python", logo: "python" },
      { name: "FastAPI", logo: "fastapi" },
      { name: "Go", logo: "go" },
      { name: "GraphQL", logo: "graphql" },
    ],
  },
  {
    name: "AI / ML",
    caption: "Models, agents & retrieval",
    items: [
      { name: "PyTorch", logo: "pytorch" },
      { name: "TensorFlow", logo: "tensorflow" },
      { name: "LangChain", logo: "langchain" },
      { name: "Hugging Face", logo: "huggingface" },
      { name: "OpenAI", logo: "openai" },
    ],
  },
  {
    name: "Databases",
    caption: "Storage & vector search",
    items: [
      { name: "PostgreSQL", logo: "postgres" },
      { name: "MongoDB", logo: "mongodb" },
      { name: "Redis", logo: "redis" },
      { name: "Pinecone", logo: "pinecone" },
      { name: "Supabase", logo: "supabase" },
    ],
  },
  {
    name: "Cloud & DevOps",
    caption: "Ship, scale & observe",
    items: [
      { name: "AWS", logo: "aws" },
      { name: "Docker", logo: "docker" },
      { name: "Kubernetes", logo: "kubernetes" },
      { name: "Vercel", logo: "vercel" },
      { name: "GitHub Actions", logo: "github" },
    ],
  },
];

const marqueeItems = groups.flatMap((g) => g.items);

function TechLogo({ id }: { id: LogoId }) {
  const common = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "h-6 w-6 shrink-0",
  };

  switch (id) {
    case "react":
      return (
        <svg {...common} fill="none">
          <g stroke="#087EA4" strokeWidth="1.1">
            <ellipse cx="12" cy="12" rx="10" ry="4.1" />
            <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
          </g>
          <circle cx="12" cy="12" r="1.8" fill="#087EA4" />
        </svg>
      );
    case "nextjs":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" fill="#0B0B1A" />
          <path
            d="M9.2 16.4V7.6l6.4 8.8V7.6"
            fill="none"
            stroke="#FAF9F2"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="#fff"
            fontFamily="ui-monospace, monospace"
          >
            TS
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg {...common}>
          <path
            d="M3.5 9.5c1.4-2.8 3.4-3.5 5.3-2 1.1.9 2 2 3.3 2 1.5 0 2.6-.9 3.3-2.4 1.4 2.8-.2 5.3-2.8 5.3-1.5 0-2.7-.9-3.8-1.9-1.1-.9-2.2-1.5-3.2-1-1 .3-1.7 1-2.1 2.1-.2-1.2 0-2.2 0-2.1Z"
            fill="#06B6D4"
          />
          <path
            d="M7.5 15.1c1.4-2.8 3.4-3.5 5.3-2 1.1.9 2 2 3.3 2 1.5 0 2.6-.9 3.3-2.4 1.4 2.8-.2 5.3-2.8 5.3-1.5 0-2.7-.9-3.8-1.9-1.1-.9-2.2-1.5-3.2-1-1 .3-1.7 1-2.1 2.1-.2-1.2 0-2.2 0-2.1Z"
            fill="#06B6D4"
            opacity="0.75"
          />
        </svg>
      );
    case "framer":
      return (
        <svg {...common}>
          <path d="M6 3h12v6h-6L6 3Zm0 6h6l6 6H6V9Zm0 6h6v6l-6-6Z" fill="#0B0B1A" />
        </svg>
      );
    case "node":
      return (
        <svg {...common}>
          <path d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2Z" fill="#339933" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fill="#FAF9F2"
            fontFamily="ui-monospace, monospace"
          >
            JS
          </text>
        </svg>
      );
    case "python":
      return (
        <svg {...common}>
          <path
            d="M11.8 2.4c-3.1 0-2.9 1.4-2.9 3v2.1h5.9v.8H6.2c-2.1 0-3.7 1.2-3.7 3.8 0 2.6 1.5 3.8 3.4 3.8h1.1v-2.4c0-1.9 1.7-3.3 3.5-3.3h4.5c1.5 0 2.8-1.2 2.8-2.7V5.4c0-1.8-1.6-3-6-3Z"
            fill="#3776AB"
          />
          <path
            d="M12.2 21.6c3.1 0 2.9-1.4 2.9-3v-2.1H9.2v-.8h8.6c2.1 0 3.7-1.2 3.7-3.8 0-2.6-1.5-3.8-3.4-3.8h-1.1v2.4c0 1.9-1.7 3.3-3.5 3.3H9c-1.5 0-2.8 1.2-2.8 2.7v1.6c0 1.8 1.6 3 6 3Z"
            fill="#FFD43B"
          />
          <circle cx="9.4" cy="5.3" r="0.8" fill="#FAF9F2" />
          <circle cx="14.6" cy="18.7" r="0.8" fill="#FAF9F2" />
        </svg>
      );
    case "fastapi":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M13.4 3.5 5.6 13.3h4.8l-.9 7.2 8.5-11h-5.1l.5-6Z" fill="#FAF9F2" />
        </svg>
      );
    case "go":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#E6F7FB" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fontStyle="italic"
            fill="#00ADD8"
            fontFamily="ui-sans-serif, sans-serif"
          >
            GO
          </text>
        </svg>
      );
    case "graphql":
      return (
        <svg {...common} fill="none">
          <path
            d="M12 2.6 20.1 7.3v9.4L12 21.4l-8.1-4.7V7.3L12 2.6Z"
            stroke="#E10098"
            strokeWidth="1.3"
          />
          <path
            d="M12 2.6v18.8M3.9 7.3l16.2 9.4M20.1 7.3 3.9 16.7"
            stroke="#E10098"
            strokeWidth="1.1"
          />
          {[
            [12, 2.6],
            [20.1, 7.3],
            [20.1, 16.7],
            [12, 21.4],
            [3.9, 16.7],
            [3.9, 7.3],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.5" fill="#E10098" />
          ))}
        </svg>
      );
    case "pytorch":
      return (
        <svg {...common}>
          <path
            d="M12.2 2.3c1.2 3.3 5.9 5.3 5.9 10.8a6 6 0 1 1-12 0c0-2.9 1.5-4.9 2.9-6.9.4 1.6 1 2.4 1.7 3.2.7-2.5 1.2-5.1 1.5-7.1Z"
            fill="#EE4C2C"
          />
          <circle cx="12.1" cy="14.2" r="1.5" fill="#FAF9F2" />
        </svg>
      );
    case "tensorflow":
      return (
        <svg {...common}>
          <path
            d="M3.6 3.6 9.4 5.5v13.2l-2.9-.9v-6.2l-2.9.9V3.6Zm8.2 1.9L20.4 2v5.1l-5.3 1.6v10.7l-3.3 1.2V5.5Z"
            fill="#FF6F00"
          />
        </svg>
      );
    case "langchain":
      return (
        <svg {...common} fill="none">
          <path
            d="M9.9 14.1a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1.2 1.2M14.1 9.9a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1.2-1.2"
            stroke="#1C7C54"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "huggingface":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.6" fill="#FFD21E" />
          <path
            d="M2.6 14.5c1.3-1 3-.8 4 .4M21.4 14.5c-1.3-1-3-.8-4 .4"
            stroke="#E0A800"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="9.2" cy="10.2" r="1.1" fill="#030164" />
          <circle cx="14.8" cy="10.2" r="1.1" fill="#030164" />
          <path
            d="M8.6 14.1c.9 1.5 2.1 2.2 3.4 2.2s2.5-.7 3.4-2.2"
            stroke="#030164"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "openai":
      return (
        <svg {...common} fill="none">
          <g transform="translate(12 12)" stroke="#0B1F1F" strokeWidth="1.6" strokeLinecap="round">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M0 -8.4a3.4 3.4 0 0 1 4.9 3"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
          <circle cx="12" cy="12" r="2.1" fill="#0B1F1F" />
        </svg>
      );
    case "postgres":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5.6" rx="7.4" ry="2.9" fill="#4169E1" />
          <path
            d="M4.6 5.6v6c0 1.6 3.3 2.9 7.4 2.9s7.4-1.3 7.4-2.9v-6"
            fill="#4169E1"
            opacity="0.72"
          />
          <path
            d="M4.6 11.6v6c0 1.6 3.3 2.9 7.4 2.9s7.4-1.3 7.4-2.9v-6"
            fill="#4169E1"
            opacity="0.46"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg {...common}>
          <path
            d="M12 2.3c3.8 4.2 5.9 7.5 5.9 10.6 0 3.4-2.3 6-5.2 6.9l-.7 1.9-.7-1.9c-2.9-.9-5.2-3.5-5.2-6.9 0-3.1 2.1-6.4 5.9-10.6Z"
            fill="#47A248"
          />
          <path d="M12 4v17.3" stroke="#2F6B30" strokeWidth="0.9" />
        </svg>
      );
    case "redis":
      return (
        <svg {...common}>
          <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3Z" fill="#DC382D" />
          <path d="M12 11l9 4-9 4.5L3 15l9-4Z" fill="#DC382D" opacity="0.72" />
          <circle cx="8.4" cy="7.3" r="1" fill="#FAF9F2" />
          <circle cx="8.4" cy="14.6" r="1" fill="#FAF9F2" />
        </svg>
      );
    case "pinecone":
      return (
        <svg {...common} fill="none">
          <path
            d="M12 2.5 20 8v8l-8 5.5L4 16V8l8-5.5Z"
            stroke="#030164"
            strokeWidth="1.5"
          />
          <path d="M12 6.6 16 9.2v5.1L12 16.9 8 14.3V9.2l4-2.6Z" fill="#030164" />
        </svg>
      );
    case "supabase":
      return (
        <svg {...common}>
          <path
            d="M13.3 2.5 5 13.4h5.6L9.3 21.5l9.7-11.9h-5.5l-.2-7.1Z"
            fill="#3ECF8E"
          />
        </svg>
      );
    case "aws":
      return (
        <svg {...common}>
          <text
            x="12"
            y="13.2"
            textAnchor="middle"
            fontSize="8"
            fontWeight="800"
            fill="#232F3E"
            fontFamily="ui-sans-serif, sans-serif"
          >
            aws
          </text>
          <path
            d="M5 17.4c4.5 2.4 9.5 2.4 14 0M16.9 16.5l2.2 1-1 2.1"
            fill="none"
            stroke="#FF9900"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg {...common}>
          <g fill="#2496ED">
            <rect x="4.6" y="10.8" width="3.2" height="3.2" rx="0.5" />
            <rect x="8.2" y="10.8" width="3.2" height="3.2" rx="0.5" />
            <rect x="11.8" y="10.8" width="3.2" height="3.2" rx="0.5" />
            <rect x="15.4" y="10.8" width="3.2" height="3.2" rx="0.5" />
            <rect x="8.2" y="7.3" width="3.2" height="3.2" rx="0.5" />
            <rect x="11.8" y="7.3" width="3.2" height="3.2" rx="0.5" />
          </g>
          <path
            d="M2.6 15.4c2.5 4 8 4.8 12.3 4.2 4.3-.6 6.2-2.7 6.9-5-1.7.7-3.6.6-5-.2-1.2 1-2.7 1.1-4.2.5-4.3-1.5-7.2-.7-10 .5Z"
            fill="#2496ED"
          />
          <circle cx="17.3" cy="13.2" r="0.9" fill="#FAF9F2" />
        </svg>
      );
    case "kubernetes":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.6" fill="#326CE5" />
          <circle cx="12" cy="12" r="2.2" fill="#FAF9F2" />
          {Array.from({ length: 7 }, (_, i) => {
            const a = ((i * 360) / 7 - 90) * (Math.PI / 180);
            return (
              <line
                key={i}
                x1={12 + Math.cos(a) * 3.7}
                y1={12 + Math.sin(a) * 3.7}
                x2={12 + Math.cos(a) * 7.8}
                y2={12 + Math.sin(a) * 7.8}
                stroke="#FAF9F2"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      );
    case "vercel":
      return (
        <svg {...common}>
          <path d="M12 3.5 22 20.5H2L12 3.5Z" fill="#0B0B1A" />
        </svg>
      );
    case "github":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" fill="#24292F" />
          <path
            d="M12 5.6a6.4 6.4 0 0 0-2 12.5c.3.1.4-.1.4-.3v-1.1c-1.8.4-2.2-.8-2.2-.8-.3-.8-.7-1-.7-1-.6-.4 0-.4 0-.4.7 0 1 .7 1 .7.6 1 1.6.7 2 .6 0-.4.2-.7.4-.9-1.4-.2-2.9-.7-2.9-3.2 0-.7.2-1.3.7-1.7-.1-.2-.3-.9.1-1.8 0 0 .5-.2 1.7.7a6 6 0 0 1 3.1 0c1.3-.9 1.7-.7 1.7-.7.4.9.1 1.6.1 1.8.4.4.7 1 .7 1.7 0 2.5-1.5 3-2.9 3.2.2.2.4.6.4 1.2v1.7c0 .2.1.4.4.3A6.4 6.4 0 0 0 12 5.6Z"
            fill="#FAF9F2"
          />
        </svg>
      );
    default:
      return null;
  }
}
export function TechStack() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<ReturnType<typeof gsap.to> | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  const togglePaused = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    const tw = tweenRef.current;
    if (tw) {
      if (next) tw.pause();
      else tw.play();
    }
  };

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // ── Full motion ──────────────────────────────────────────────
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      if (track) {
        const tw = gsap.to(track, {
          xPercent: -33.3333,
          duration: 52,
          ease: "none",
          repeat: -1,
        });
        tweenRef.current = tw;
        if (pausedRef.current) tw.pause();
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 74%",
        },
      });
      tl.from(q("[data-stack-head]"), {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
      })
        .from(
          q("[data-stack-marquee]"),
          { y: 26, opacity: 0, duration: 0.8 },
          "-=0.5"
        )
        .from(
          q("[data-stack-group]"),
          { y: 38, opacity: 0, duration: 0.8, stagger: 0.08 },
          "-=0.45"
        );

      gsap.fromTo(
        q("[data-stack-bg]"),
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

      return () => {
        tweenRef.current = null;
      };
    });

    // ── Reduced motion: static wrapped list, short fades only ────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(
        q("[data-stack-head], [data-stack-marquee], [data-stack-group]"),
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

    return () => {
      tweenRef.current = null;
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="stack"
      className="grain relative overflow-hidden bg-cream px-6 py-24 text-navy sm:px-8 sm:py-28 lg:py-36"
      aria-labelledby="stack-heading"
    >
      {/* Washed image backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          data-stack-bg
          className="absolute -inset-y-[5%] inset-x-0 bg-cover bg-center opacity-25 will-change-transform"
          style={{ backgroundImage: "url(/images/light-waves.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,249,242,0.94)_0%,rgba(250,249,242,0.9)_55%,rgba(250,249,242,0.97)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_8%,rgba(45,116,149,0.1),transparent_46%)]" />
        <Aurora
          className="bottom-[-15rem] left-[-10rem] h-[44rem] w-[44rem]"
          color="rgba(54, 49, 153, 0.16)"
          depth={0.12}
          delay={-8}
        />
        <Aurora
          className="-top-44 right-[-11rem] h-[38rem] w-[38rem]"
          color="rgba(232, 224, 133, 0.38)"
          depth={-0.08}
          delay={-20}
        />
        <DrawPath
          d="M0 190 H96 L136 150 H300 L340 190 H520 L560 150 H760 L800 190 H1000"
          viewBox="0 0 1000 240"
          scrub
          strokeWidth={1.1}
          className="absolute right-0 bottom-8 hidden h-56 w-[min(60vw,54rem)] text-ocean/25 lg:block"
        />
        <span
          data-parallax="0.12"
          suppressHydrationWarning
          className="absolute -top-10 right-0 hidden font-semibold leading-[0.75] tracking-[-0.08em] text-outline-navy text-[clamp(11rem,24vw,22rem)] opacity-60 select-none will-change-transform lg:block"
        >
          05
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <h2
            id="stack-heading"
            data-stack-head
            className="text-[clamp(2.6rem,6.2vw,5.2rem)] leading-[0.92] font-semibold tracking-[-0.052em]"
          >
            <span className="block">Tools we</span>
            <span className="block">
              <MorphText
                text="build with."
                images={[
                  "/images/svc-web.webp",
                  "/images/project-aiweb.webp",
                  "/images/project-knowledge.webp",
                ]}
                hold={3}
              />
            </span>
          </h2>
          <p
            data-stack-head
            className="max-w-md text-lg leading-relaxed text-navy/60 md:pb-1 sm:text-xl"
          >
            A practical, modern ecosystem — chosen for reliability, speed and
            room to grow.
          </p>
        </div>

        {/* Large-type marquee with pause control */}
        <div data-stack-marquee className="relative">
          <div className="mb-4 hidden justify-end motion-safe:flex">
            <button
              type="button"
              onClick={togglePaused}
              aria-pressed={paused}
              aria-label={paused ? "Play tech marquee" : "Pause tech marquee"}
              className="btn btn-glass-light group px-4 py-2.5 text-sm"
            >
              {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
              {paused ? "Play" : "Pause"}
            </button>
          </div>

          <div className="glass-light relative overflow-hidden rounded-[28px] py-6 motion-reduce:overflow-visible">
            <div
              ref={trackRef}
              data-marquee-track
              className="flex w-max items-center will-change-transform motion-reduce:w-full"
            >
              {[0, 1, 2].map((groupIndex) => (
                <div
                  key={groupIndex}
                  aria-hidden={groupIndex > 0 ? true : undefined}
                  className={`flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap ${
                    groupIndex > 0 ? "motion-reduce:hidden" : ""
                  }`}
                >
                  {marqueeItems.map((item, i) => (
                    <span
                      key={`${groupIndex}-${item.name}-${i}`}
                      className="flex shrink-0 items-center gap-3.5 pr-8 text-2xl font-medium tracking-[-0.025em] whitespace-nowrap text-navy/75 sm:gap-4 sm:pr-10 sm:text-3xl"
                    >
                      <TechLogo id={item.logo} />
                      {item.name}
                      <span
                        aria-hidden
                        className="ml-2 text-2xl font-light text-navy/20 sm:text-3xl"
                      >
                        /
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#fbfaf5] to-transparent motion-reduce:hidden"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#fbfaf5] to-transparent motion-reduce:hidden"
            />
          </div>
        </div>

        {/* Numbered hairline columns */}
        <div className="mt-12 grid grid-cols-1 border-t border-navy/12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {groups.map((group, gi) => (
            <article
              key={group.name}
              data-stack-group
              className="group/col relative flex flex-col border-b border-navy/12 py-8 sm:px-5 lg:border-b-0 lg:border-l lg:border-navy/12 lg:px-6 lg:py-10 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="text-4xl font-semibold tracking-[-0.05em] text-navy/15 sm:text-5xl">
                0{gi + 1}
              </span>

              <h3 className="mt-4 text-[clamp(1.55rem,2.1vw,1.9rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-navy">
                {group.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/50">
                {group.caption}
              </p>

              <ul className="mt-6 border-t border-navy/10">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-3 border-b border-navy/10 py-3.5"
                  >
                    <TechLogo id={item.logo} />
                    <span className="text-[15px] font-medium tracking-[-0.005em] text-navy/75 transition-colors duration-300 group-hover/col:text-navy">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
