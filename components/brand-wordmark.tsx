import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Stylised brand wordmark: `<2bitDEV./>`
 * Entire mark is set in one font (JetBrains Mono ExtraBold).
 * Colour is inherited from the parent.
 */
export function BrandWordmark({
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      role="img"
      aria-label="TwoBitDev"
      className={cn(
        "font-logo inline-block text-[0.94em] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap select-none",
        className
      )}
      {...rest}
    >
      &lt;2bitDEV./&gt;
    </span>
  );
}
