"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/use-iso-layout-effect";
import { BrandWordmark } from "@/components/brand-wordmark";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const hasIconMounted = useRef(false);
  const wasOpen = useRef(false);

  const rawId = useId();
  const clipId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const clipMobile = `nav-notch-mobile-${clipId}`;
  const clipTablet = `nav-notch-tablet-${clipId}`;
  const clipLaptop = `nav-notch-laptop-${clipId}`;
  const clipDesktop = `nav-notch-desktop-${clipId}`;

  // Scroll state tightens the glass material past 8px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Entrance reveal — GSAP, tiered for reduced motion
  useEffect(() => {
    const frame = frameRef.current;
    const header = headerRef.current;
    if (!frame || !header) return;

    const logo = header.querySelectorAll("[data-nav-logo]");
    const items = header.querySelectorAll("[data-nav-item]");
    const cta = header.querySelectorAll("[data-nav-cta]");

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        delay: 0.04,
        defaults: { ease: "power3.out" },
      });
      tl.from(frame, {
        y: -22,
        opacity: 0,
        duration: 0.62,
        ease: "back.out(1.5)",
        clearProps: "opacity,transform",
      })
        .from(
          logo,
          {
            opacity: 0,
            y: -8,
            scale: 0.94,
            duration: 0.5,
            stagger: 0.04,
            ease: "back.out(1.8)",
            clearProps: "opacity,transform",
          },
          "-=0.38"
        )
        .from(
          items,
          {
            opacity: 0,
            y: -8,
            duration: 0.45,
            stagger: 0.055,
            clearProps: "opacity,transform",
          },
          "-=0.42"
        )
        .from(
          cta,
          {
            opacity: 0,
            y: -6,
            scale: 0.94,
            duration: 0.45,
            ease: "back.out(1.8)",
            clearProps: "opacity,transform",
          },
          "-=0.36"
        );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from([frame, ...logo, ...items, ...cta], {
        opacity: 0,
        duration: 0.15,
        stagger: 0.02,
        ease: "none",
        clearProps: "opacity,transform",
      });
    });

    return () => mm.revert();
  }, []);

  // Mobile dropdown open/close — GSAP, tiered for reduced motion
  useEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      wasOpen.current = true;
      gsap.killTweensOf([panel, backdrop]);
      gsap.set([panel, backdrop], { visibility: "visible" });
      if (reduce) {
        gsap.set(panel, { y: 0, scale: 1 });
        gsap.fromTo(
          [panel, backdrop],
          { opacity: 0 },
          { opacity: 1, duration: 0.15, ease: "none" }
        );
      } else {
        gsap.fromTo(
          backdrop,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: "power2.out" }
        );
        gsap.fromTo(
          panel,
          { opacity: 0, y: -12, scale: 0.965 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.44,
            ease: "back.out(1.5)",
          }
        );
      }
    } else if (wasOpen.current) {
      wasOpen.current = false;
      gsap.killTweensOf([panel, backdrop]);
      if (reduce) {
        gsap.to([panel, backdrop], {
          opacity: 0,
          duration: 0.12,
          ease: "none",
          onComplete: () =>
            gsap.set([panel, backdrop], { visibility: "hidden" }),
        });
      } else {
        gsap.to(panel, {
          opacity: 0,
          y: -8,
          scale: 0.975,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => gsap.set(panel, { visibility: "hidden" }),
        });
        gsap.to(backdrop, {
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => gsap.set(backdrop, { visibility: "hidden" }),
        });
      }
    }
  }, [open]);

  // Hamburger icon spring flip on toggle
  useEffect(() => {
    if (!hasIconMounted.current) {
      hasIconMounted.current = true;
      return;
    }
    const icon = iconRef.current;
    if (!icon) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(icon);

    if (reduce) {
      gsap.fromTo(
        icon,
        { opacity: 0 },
        { opacity: 1, duration: 0.12, ease: "none", clearProps: "opacity" }
      );
      return;
    }

    gsap.fromTo(
      icon,
      { rotate: open ? -90 : 90, scale: 0.5, opacity: 0 },
      {
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 0.42,
        ease: "back.out(2.4)",
        clearProps: "transform,opacity",
      }
    );
  }, [open]);

  // Close on Escape / resize to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    scrollToSection(href.replace("#", ""));
  };

  return (
    <div
      data-scrolled={scrolled || undefined}
      className="on-dark pointer-events-none fixed inset-x-0 top-0 isolate z-50"
    >
      {/* Notched silhouette clip paths (normalized to bounding box) */}
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipMobile} clipPathUnits="objectBoundingBox">
            <path d="M0,0 H1 V0.22 H0.965 Q0.95,0.22 0.95,0.32 V0.78 Q0.95,1 0.937,1 H0.063 Q0.05,1 0.05,0.78 V0.32 Q0.05,0.22 0.035,0.22 H0 Z" />
          </clipPath>
          <clipPath id={clipTablet} clipPathUnits="objectBoundingBox">
            <path d="M0,0 H1 V0.22 H0.895 Q0.88,0.22 0.88,0.32 V0.78 Q0.88,1 0.867,1 H0.133 Q0.12,1 0.12,0.78 V0.32 Q0.12,0.22 0.105,0.22 H0 Z" />
          </clipPath>
          <clipPath id={clipLaptop} clipPathUnits="objectBoundingBox">
            <path d="M0,0 H1 V0.22 H0.885 Q0.87,0.22 0.87,0.32 V0.78 Q0.87,1 0.857,1 H0.143 Q0.13,1 0.13,0.78 V0.32 Q0.13,0.22 0.115,0.22 H0 Z" />
          </clipPath>
          <clipPath id={clipDesktop} clipPathUnits="objectBoundingBox">
            <path d="M0,0 H1 V0.22 H0.818 Q0.8,0.22 0.8,0.32 V0.78 Q0.8,1 0.788,1 H0.212 Q0.2,1 0.2,0.78 V0.32 Q0.2,0.22 0.182,0.22 H0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        ref={frameRef}
        className="relative z-50 mx-auto h-[3.25rem] w-full sm:h-[3.5rem]"
      >
        {/* Clipped glass material + soft silhouette shadow */}
        <div aria-hidden="true" className="notch-shadow absolute inset-0">
          <div
            className="notch-bg absolute inset-0 md:hidden"
            style={{ clipPath: `url(#${clipMobile})` }}
          />
          <div
            className="notch-bg absolute inset-0 hidden md:block lg:hidden"
            style={{ clipPath: `url(#${clipTablet})` }}
          />
          <div
            className="notch-bg absolute inset-0 hidden lg:block xl:hidden"
            style={{ clipPath: `url(#${clipLaptop})` }}
          />
          <div
            className="notch-bg absolute inset-0 hidden xl:block"
            style={{ clipPath: `url(#${clipDesktop})` }}
          />
        </div>

        <header
          ref={headerRef}
          className="pointer-events-auto absolute inset-x-0 top-0 mx-auto flex h-full w-[90%] flex-col md:w-[76%] lg:w-[74%] xl:w-[60%]"
        >
          <div aria-hidden="true" className="h-2 w-full sm:h-2.5" />
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 pb-0.5 sm:px-4 sm:pb-1">
            {/* Left: desktop links / mobile menu trigger */}
            <div className="flex items-center justify-start">
              <nav
                aria-label="Primary"
                className="hidden items-center gap-0.5 md:flex"
              >
                {links.map((l) => (
                  <button
                    key={l.href}
                    data-nav-item
                    type="button"
                    onClick={() => handleNav(l.href)}
                    className="nav-pill inline-flex h-8 items-center rounded-full px-3 text-[13px] font-medium whitespace-nowrap text-cream/70 hover:bg-yellow/10 hover:text-yellow xl:px-3.5"
                  >
                    {l.label}
                  </button>
                ))}
              </nav>

              <button
                type="button"
                data-nav-logo
                className="nav-pill inline-flex h-8 w-8 items-center justify-center rounded-full border border-yellow/30 bg-yellow/[0.06] text-yellow shadow-[inset_0_1px_0_rgba(232,224,133,0.16)] hover:bg-yellow/15 md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((v) => !v)}
              >
                <span ref={iconRef} className="flex items-center justify-center">
                  {open ? (
                    <X size={16} aria-hidden />
                  ) : (
                    <Menu size={16} aria-hidden />
                  )}
                </span>
              </button>
            </div>

            {/* Center: brand wordmark */}
            <Link
              href="/"
              aria-label="TwoBitDev home"
              onClick={() => setOpen(false)}
              className="group flex items-center justify-center justify-self-center rounded-full px-1 py-1"
            >
              <BrandWordmark
                data-nav-logo
                className="text-[17px] text-yellow transition-colors duration-300 group-hover:text-cream sm:text-lg"
              />
            </Link>

            {/* Right: desktop CTA */}
            <div className="hidden items-center justify-end md:flex">
              <button
                data-nav-cta
                type="button"
                onClick={() => handleNav("#contact")}
                className="nav-pill group inline-flex h-8 items-center gap-1.5 rounded-full border border-yellow bg-yellow px-3.5 text-[13px] font-bold whitespace-nowrap text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_18px_-8px_rgba(232,224,133,0.9)] hover:border-[#f2eaa1] hover:bg-[#f2eaa1]"
              >
                Let&apos;s talk
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="text-navy/80 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile blurred backdrop */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "notch-backdrop fixed inset-0 z-40 bg-ink/25 backdrop-blur-[3px] md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
          "invisible opacity-0"
        )}
      />

      {/* Mobile floating glass dropdown */}
      <div className="pointer-events-none fixed top-[3.6rem] left-1/2 z-50 w-[min(22rem,calc(100vw-1.5rem))] -translate-x-1/2 sm:top-[3.85rem] md:hidden">
        <nav
          ref={panelRef}
          id="mobile-nav"
          aria-label="Mobile primary"
          aria-hidden={!open}
          inert={!open}
          className={cn(
            "notch-panel invisible origin-top overflow-hidden rounded-[1.7rem] p-2.5 opacity-0",
            open ? "pointer-events-auto" : "pointer-events-none"
          )}
        >
          <div className="flex items-center justify-center px-1 pt-1.5 pb-2.5">
            <BrandWordmark className="text-xl text-yellow" />
          </div>

          <div
            aria-hidden="true"
            className="mx-1 mb-2 h-px bg-gradient-to-r from-transparent via-yellow/30 to-transparent"
          />

          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.href}
                type="button"
                tabIndex={open ? 0 : -1}
                onClick={() => handleNav(l.href)}
                className="press group flex items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-medium text-cream/80 hover:bg-yellow/10 hover:text-yellow active:bg-yellow/15"
              >
                {l.label}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="text-yellow/40 transition-[color,transform] duration-300 group-hover:text-yellow motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </button>
            ))}

            <button
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => handleNav("#contact")}
              className="nav-pill group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-yellow bg-yellow text-[15px] font-bold text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_18px_-8px_rgba(232,224,133,0.9)] hover:border-[#f2eaa1] hover:bg-[#f2eaa1]"
            >
              Let&apos;s talk
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-navy/80 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
