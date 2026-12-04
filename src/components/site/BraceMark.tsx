import { cn } from "@/lib/utils";

type BraceMarkProps = {
  className?: string;
  direction?: "left" | "right";
  strokeWidth?: number;
};

/**
 * The brace from the logo, drawn as a single stroke.
 * Used at every scale: nav, section rules, intro, 404.
 */
export function BraceMark({
  className,
  direction = "left",
  strokeWidth = 1.6,
}: BraceMarkProps) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      aria-hidden="true"
      className={cn("block", className)}
    >
      <path
        d="M17 2.5c-5.1 0-6.4 3.3-6.4 6.9v3.8c0 2.7-1.4 3.8-4.2 3.8v1c2.8 0 4.2 1.1 4.2 3.8v3.8c0 3.6 1.3 6.9 6.4 6.9"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        transform={
          direction === "right" ? "scale(-1 1) translate(-24 0)" : undefined
        }
      />
    </svg>
  );
}
