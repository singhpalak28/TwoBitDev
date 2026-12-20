"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, Mail, Send } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MorphText } from "@/components/morph-text";
import { Aurora } from "@/components/aurora";
import { DrawPath } from "@/components/path-draw";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

const socials = [
  { label: "GitHub", href: "https://github.com/", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/", Icon: LinkedInIcon },
  { label: "X", href: "https://x.com/", Icon: XIcon },
];

const morphImages = [
  "/images/project-knowledge.webp",
  "/images/svc-web.webp",
  "/images/project-tutor.webp",
];

const fieldClass = "field px-4 py-3.5 text-base";

const labelClass = "mb-2 block text-[15px] font-semibold text-navy/80";

export function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("there");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    setFirstName(name.split(/\s+/)[0] || "there");
    setSubmitted(true);
  };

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
          start: "top 72%",
        },
      });

      tl.from(q("[data-contact-line]"), {
        yPercent: 112,
        rotate: 1.2,
        duration: 1,
        stagger: 0.1,
      })
        .from(
          q("[data-contact-fade]"),
          { y: 22, opacity: 0, duration: 0.75, stagger: 0.09 },
          "-=0.62"
        )
        .from(
          q("[data-contact-form]"),
          { y: 38, opacity: 0, duration: 0.9 },
          "-=0.68"
        )
        .from(
          q("[data-contact-social]"),
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            clearProps: "opacity,transform",
          },
          "-=0.55"
        );

      gsap.fromTo(
        q("[data-contact-bg]"),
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

    // ── Reduced motion: short fades only ─────────────────────────
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(
        q(
          "[data-contact-line], [data-contact-fade], [data-contact-form], [data-contact-social]"
        ),
        {
          opacity: 0,
          duration: 0.15,
          stagger: 0.02,
          ease: "none",
          clearProps: "opacity,transform",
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
      id="contact"
      className="grain relative overflow-hidden bg-yellow text-navy"
      aria-labelledby="contact-heading"
    >
      {/* Washed image backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          data-contact-bg
          className="absolute -inset-y-[5%] inset-x-0 bg-cover bg-center opacity-45 will-change-transform"
          style={{ backgroundImage: "url(/images/light-waves.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(232,224,133,0.94)_0%,rgba(232,224,133,0.88)_48%,rgba(232,224,133,0.91)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(250,249,242,0.32),transparent_44%)]" />
        <Aurora
          className="-top-48 left-[-12rem] h-[44rem] w-[44rem]"
          color="rgba(250, 249, 242, 0.55)"
          depth={0.12}
          delay={-4}
        />
        <Aurora
          className="right-[-12rem] bottom-[-16rem] h-[44rem] w-[44rem]"
          color="rgba(45, 116, 149, 0.2)"
          depth={-0.1}
          delay={-14}
        />
        <span
          data-parallax="0.12"
          suppressHydrationWarning
          className="absolute -top-10 right-0 hidden font-semibold leading-[0.75] tracking-[-0.08em] text-outline-navy text-[clamp(11rem,24vw,22rem)] opacity-70 select-none will-change-transform lg:block"
        >
          07
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-14 px-6 py-24 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-36 xl:gap-24">
        {/* Left: invitation */}
        <div className="lg:pt-4">
          <h2
            id="contact-heading"
            className="text-[clamp(2.8rem,6.8vw,5.8rem)] leading-[0.9] font-semibold tracking-[-0.052em]"
          >
            <span className="block overflow-hidden pb-[0.05em]">
              <span data-contact-line className="block">
                Have an idea?
              </span>
            </span>
            <span className="mt-1 block overflow-hidden pb-[0.08em]">
              <span data-contact-line className="relative inline-block">
                <MorphText
                  text="Let's build it."
                  images={morphImages}
                  hold={2.9}
                />
              </span>
            </span>
          </h2>
          <DrawPath
            d="M4 8 C 90 2, 230 2, 340 7 C 368 8, 386 9, 398 7"
            viewBox="0 0 400 14"
            start="top 78%"
            duration={1.5}
            delay={0.25}
            strokeWidth={2.2}
            className="mt-5 block h-3 w-[min(21rem,68%)] text-navy/35"
          />

          <p
            data-contact-fade
            className="mt-8 max-w-md text-lg leading-relaxed text-navy/70 sm:text-xl"
          >
            Tell us what you&apos;re dreaming up. A new product, an AI feature
            or a tricky technical problem — we&apos;d love to hear about it.
          </p>

          <a
            data-contact-fade
            href="mailto:hello@twobitdev.com"
            className="group mt-10 inline-flex items-center gap-3.5 text-xl font-semibold tracking-[-0.025em] text-navy sm:text-3xl"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-navy/10 bg-white/45 text-indigo shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_18px_-12px_rgba(3,1,100,0.5)] backdrop-blur-xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]">
              <Mail size={20} aria-hidden />
            </span>
            <span className="relative">
              hello@twobitdev.com
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-30 bg-navy transition-transform duration-300 group-hover:scale-x-100"
              />
            </span>
            <ArrowUpRight
              size={20}
              aria-hidden
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>

          <div
            data-contact-fade
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            {socials.map((social) => {
              const Icon = social.Icon;
              return (
                <a
                  key={social.label}
                  data-contact-social
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in new tab)`}
                  className="btn btn-glass-light group gap-2 px-4 py-2.5 text-sm"
                >
                  <Icon size={15} aria-hidden />
                  {social.label}
                  <ArrowUpRight
                    size={13}
                    aria-hidden
                    className="opacity-50 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </a>
              );
            })}
          </div>

          <p
            data-contact-fade
            className="mt-10 flex items-center gap-2.5 text-base text-navy/60"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-indigo" />
            Open for new projects — remote-first, worldwide.
          </p>
        </div>

        {/* Right: editorial form directly on the canvas */}
        <div data-contact-form className="relative lg:pt-4">
          <div aria-live="polite">
            {submitted ? (
              <div
                role="status"
                className="flex min-h-[24rem] flex-col items-start justify-center py-8"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-navy text-yellow shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_14px_30px_-16px_rgba(3,1,100,0.8)]">
                  <CheckCircle2 size={26} aria-hidden />
                </span>
                <h3 className="mt-6 text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[0.95] font-semibold tracking-[-0.042em] text-navy">
                  Thanks, {firstName}.
                  <span className="mt-1 block text-indigo">
                    Message received.
                  </span>
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-navy/65">
                  We&apos;ll review your idea and get back to you soon. In a
                  hurry? Email us directly at{" "}
                  <a
                    href="mailto:hello@twobitdev.com"
                    className="font-medium text-navy underline decoration-navy/35 underline-offset-4 transition-colors hover:decoration-navy"
                  >
                    hello@twobitdev.com
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn btn-glass-light group mt-8 px-5 py-3 text-base"
                >
                  Send another message
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-9">
                <p className="text-2xl font-semibold tracking-[-0.03em] text-navy sm:text-[28px]">
                  Tell us about your project
                </p>

                <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-type" className={labelClass}>
                    What can we help with?
                  </label>
                  <div className="relative">
                    <select
                      id="contact-type"
                      name="projectType"
                      defaultValue="web"
                      className={`${fieldClass} appearance-none pr-10 [&>option]:bg-cream [&>option]:text-navy`}
                    >
                      <option value="web">Full-stack web application</option>
                      <option value="ai">AI &amp; machine learning solution</option>
                      <option value="agents">AI agents &amp; automation</option>
                      <option value="backend">API &amp; backend engineering</option>
                      <option value="saas">SaaS &amp; product development</option>
                      <option value="uiux">UI/UX &amp; frontend engineering</option>
                      <option value="other">Something else</option>
                    </select>
                    <ChevronDown
                      size={17}
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 text-navy/55"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Tell us about your idea
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="What are you building, and what would make it a success?"
                    className={`${fieldClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary group w-full px-7 py-4 text-base sm:w-auto sm:min-w-[15rem]"
                >
                  Send message
                  <Send
                    size={17}
                    aria-hidden
                    className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </button>

                <p className="text-sm text-navy/50">
                  Typical reply within 1–2 business days.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
