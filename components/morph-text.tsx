"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/use-iso-layout-effect";
import { cn } from "@/lib/utils";

type MorphTextProps = {
  text: string;
  images: string[];
  className?: string;
  /** Seconds each image stays before morphing into the next. */
  hold?: number;
  /** Slowly drift the image inside the letterforms (motion-safe only). */
  drift?: boolean;
};

/**
 * Large display text whose fill is a stack of images.
 * Motion allowed: images crossfade + drift inside the glyphs on a loop.
 * Reduced motion: a single static image-filled layer.
 *
 * The first layer is real, readable text; duplicates are aria-hidden.
 */
export function MorphText({
  text,
  images,
  className,
  hold = 2.8,
  drift = true,
}: MorphTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const layers = Array.from(
      root.querySelectorAll<HTMLElement>("[data-morph-layer]")
    );
    if (layers.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      layers.forEach((layer, i) => {
        gsap.set(layer, {
          opacity: i === 0 ? 1 : 0,
          backgroundPosition: "50% 50%",
        });
      });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      layers.forEach((layer, i) => {
        gsap.set(layer, { opacity: i === 0 ? 1 : 0 });
      });

      if (layers.length > 1) {
        const tl = gsap.timeline({ repeat: -1 });
        layers.forEach((layer, i) => {
          const next = layers[(i + 1) % layers.length];
          const at = i * hold;
          tl.to(layer, { opacity: 0, duration: 1.1, ease: "power2.inOut" }, at)
            .to(
              next,
              { opacity: 1, duration: 1.1, ease: "power2.inOut" },
              at
            );
        });
      }

      if (drift) {
        layers.forEach((layer, i) => {
          gsap.fromTo(
            layer,
            {
              backgroundPosition: `${18 + i * 22}% ${24 + i * 14}%`,
              backgroundSize: "cover",
            },
            {
              backgroundPosition: `${78 - i * 12}% ${72 - i * 12}%`,
              backgroundSize: "cover",
              duration: 9 + i * 1.7,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            }
          );
        });
      }
    });

    return () => mm.revert();
  }, [drift, hold]);

  return (
    <span
      ref={rootRef}
      className={cn("relative inline-block align-baseline", className)}
      data-morph-text
    >
      {images.map((src, i) => (
        <span
          key={`${src}-${i}`}
          data-morph-layer
          aria-hidden={i > 0 ? true : undefined}
          className={cn(
            "bg-clip-text text-transparent [-webkit-text-fill-color:transparent]",
            i > 0 && "absolute inset-0"
          )}
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "50% 50%",
            opacity: i === 0 ? 1 : 0,
          }}
        >
          {text}
        </span>
      ))}
    </span>
  );
}
