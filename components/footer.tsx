"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";
import { BrandWordmark } from "@/components/brand-wordmark";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

const exploreLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Tech stack", href: "#stack" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "Full-stack web", href: "#services" },
  { label: "AI & machine learning", href: "#services" },
  { label: "AI agents & automation", href: "#services" },
  { label: "API & backend", href: "#services" },
  { label: "SaaS & product", href: "#services" },
  { label: "UI/UX & frontend", href: "#services" },
];

const projectLinks = [
  { label: "AI Tutor", href: "#work" },
  { label: "Knowledge Engine", href: "#work" },
  { label: "CoWatch", href: "#work" },
  { label: "AI Web", href: "#work" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/", Icon: LinkedInIcon },
  { label: "X", href: "https://x.com/", Icon: XIcon },
];

const linkClass =
  "group inline-flex items-center gap-2 text-[15px] text-yellow/60 transition-colors duration-300 hover:text-yellow";

const headingClass = "mb-4 text-base font-semibold text-yellow";

function Underlined({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative">
      {children}
      <span
        aria-hidden
        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-yellow/70 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-x-100"
      />
    </span>
  );
}

export function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(q("[data-footer-col]"), {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
        },
      });
      gsap.from(q("[data-footer-divider]"), {
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root,
          start: "top 62%",
        },
      });
      gsap.from(q("[data-footer-bottom]"), {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 55%",
        },
      });
      gsap.fromTo(
        q("[data-footer-bg]"),
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(
        q("[data-footer-col], [data-footer-divider], [data-footer-bottom]"),
        {
          opacity: 0,
          duration: 0.15,
          stagger: 0.02,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 88%",
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const backToTop = () => {
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer
      ref={rootRef}
      className="on-dark grain-dark relative overflow-hidden bg-[#02014d] px-6 pt-16 pb-8 text-yellow sm:px-8 lg:pt-20"
    >
      {/* Background image + atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          data-footer-bg
          className="absolute -inset-y-[7%] inset-x-0 bg-cover bg-center opacity-25 will-change-transform"
          style={{ backgroundImage: "url(/images/hero-bg.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,1,77,0.84)_0%,rgba(2,1,77,0.92)_58%,rgba(2,1,77,0.97)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(54,49,153,0.48),transparent_42%),radial-gradient(ellipse_at_88%_88%,rgba(45,116,149,0.22),transparent_44%)]" />
        <Aurora
          className="top-[-16rem] left-[-10rem] h-[42rem] w-[42rem]"
          color="rgba(54, 49, 153, 0.42)"
          depth={0.12}
          delay={-6}
        />
        <Aurora
          className="right-[-12rem] bottom-[-18rem] h-[44rem] w-[44rem]"
          color="rgba(232, 224, 133, 0.14)"
          depth={-0.1}
          delay={-15}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-yellow/10 pb-12 md:grid-cols-4 md:gap-8 lg:grid-cols-[1.55fr_0.75fr_1.05fr_0.85fr_1fr]">
          {/* Brand */}
          <div data-footer-col className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link
              href="/"
              className="group inline-flex items-center"
              aria-label="TwoBitDev home"
            >
              <BrandWordmark className="text-2xl text-yellow transition-colors duration-300 group-hover:text-cream" />
            </Link>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-yellow/55">
              A small digital product studio turning ideas into thoughtful
              software, intelligent applications and experiences that make a
              difference.
            </p>
          </div>

          {/* Explore */}
          <div data-footer-col>
            <p className={headingClass}>Explore</p>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    <Underlined>{link.label}</Underlined>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div data-footer-col>
            <p className={headingClass}>Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    <Underlined>{link.label}</Underlined>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div data-footer-col>
            <p className={headingClass}>Projects</p>
            <ul className="space-y-3">
              {projectLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    <Underlined>{link.label}</Underlined>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div data-footer-col>
            <p className={headingClass}>Get in touch</p>
            <ul className="space-y-3">
              <li>
                <a href="mailto:hello@twobitdev.com" className={linkClass}>
                  <Mail size={15} aria-hidden />
                  <Underlined>hello@twobitdev.com</Underlined>
                </a>
              </li>
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <social.Icon size={15} />
                    <Underlined>
                      {social.label}
                      <span className="sr-only"> (opens in new tab)</span>
                    </Underlined>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="btn btn-glass-dark group mt-6 px-4 py-2.5 text-sm"
            >
              Let&apos;s talk
              <ArrowUpRight
                size={15}
                aria-hidden
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Divider — two overlapping orbits for two minds, drawn on scroll */}
        <div
          data-footer-divider
          className="relative mt-10 flex items-center gap-5 sm:mt-12"
        >
          <svg
            aria-hidden
            viewBox="0 0 46 26"
            fill="none"
            className="h-6 w-11 shrink-0 text-yellow/50"
          >
            <circle cx="16" cy="13" r="10" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="30" cy="13" r="10" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <DrawPath
            d="M0 4 H 1200"
            viewBox="0 0 1200 8"
            trigger="scroll"
            start="top 92%"
            duration={1.8}
            strokeWidth={1.2}
            className="h-2 min-w-0 flex-1 text-yellow/25"
          />
        </div>

        <div
          data-footer-bottom
          className="mt-6 flex flex-col gap-6 sm:mt-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-md text-[clamp(1.15rem,2.5vw,1.65rem)] leading-snug font-medium tracking-[-0.02em] text-yellow/90">
            Built with curiosity.{" "}
            <span className="block text-yellow/45">
              Engineered with purpose.
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <p className="text-sm text-yellow/40">
              &copy; 2026 <BrandWordmark className="text-[1.08em] text-yellow/60" /> All rights
              reserved.
            </p>
            <button
              type="button"
              onClick={backToTop}
              className="btn btn-glass-dark group px-4 py-2.5 text-sm"
            >
              Back to top
              <ArrowUp
                size={15}
                aria-hidden
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
