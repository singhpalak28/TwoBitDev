import { cn } from "@/lib/utils";

type AuroraProps = {
  /** Positioning + size classes (the wrapper is absolutely positioned). */
  className?: string;
  /** CSS colour used at the centre of the soft radial field. */
  color?: string;
  /** Scroll parallax strength. Negative values drift the other way. */
  depth?: number;
  /** Stagger the idle drift so fields never breathe in sync. */
  delay?: number;
  opacity?: number;
};

/**
 * A soft, slowly drifting colour field. The outer wrapper receives the
 * scroll parallax (`[data-parallax]`); the inner `.aurora` layer keeps its
 * own idle CSS drift, so the two transforms never fight.
 */
export function Aurora({
  className,
  color = "rgba(232, 224, 133, 0.32)",
  depth = 0.12,
  delay = 0,
  opacity = 1,
}: AuroraProps) {
  return (
    <div
      aria-hidden
      data-parallax={depth}
      suppressHydrationWarning
      className={cn(
        "pointer-events-none absolute will-change-transform",
        className
      )}
    >
      <div
        className="aurora h-full w-full"
        style={{
          background: `radial-gradient(circle at center, ${color}, transparent 68%)`,
          animationDelay: `${delay}s`,
          opacity,
        }}
      />
    </div>
  );
}
