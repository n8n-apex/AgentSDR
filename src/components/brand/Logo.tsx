import { cn } from "@/utils/cn";
import { brandDisplayClass } from "./font";
import type { MascotCycle } from "./mascotFrames";

/** Shared APEX logo for app chrome and authentication screens. */

/** The icon tile's corner radius. */
export const ICON_RADIUS = "14%";

/** How a logo's mascot moves: a walk cycle, looping or only while its `.group` is hovered. */
export type Walk = { walk?: MascotCycle; walkOn?: "always" | "hover" };

/** APEX app icon. Legacy walk props remain compatible with existing callers. */
export function AppIcon({ className }: { className?: string; small?: boolean } & Walk) {
  return (
    <img
      src="/apex-logo.png"
      alt=""
      aria-hidden="true"
      width={256}
      height={256}
      className={cn("inline-block shrink-0 object-contain", className)}
      style={{ borderRadius: ICON_RADIUS }}
    />
  );
}

/** The APEX logo wherever the standalone brand symbol is used. */
export function AgentMark({ className }: { className?: string }) {
  return <img src="/apex-logo.png" alt="" aria-hidden="true" width={256} height={256} className={cn("object-contain", className)} style={{ borderRadius: ICON_RADIUS }} />;
}

/**
 * Tile and name together. The name takes the surrounding text colour, so
 * it follows the theme; pass a colour in `className` on fixed backgrounds.
 */
export function Logo({
  className,
  iconClassName = "size-7",
  textClassName = "text-[19px]",
  walk,
  walkOn,
}: {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
} & Walk) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <AppIcon small className={iconClassName} walk={walk} walkOn={walkOn} />
      <span className={cn(brandDisplayClass, "leading-none tracking-[-0.025em]", textClassName)}>APEX Outbound AI</span>
    </span>
  );
}
