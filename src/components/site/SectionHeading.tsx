import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-7">
        <p
          className={cn(
            "text-[10px] uppercase tracking-[0.22em]",
            dark ? "text-paper/60" : "text-ink/60",
          )}
        >
          {eyebrow}
        </p>
        <h2
          className={cn(
            "mt-4 font-serif text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.95] tracking-[-0.02em]",
            dark ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
      </div>

      {(intro || action) && (
        <div className="md:col-span-4 md:col-start-9">
          {intro && (
            <p
              className={cn(
                "text-[15px] leading-7",
                dark ? "text-paper/60" : "text-ink/60",
              )}
            >
              {intro}
            </p>
          )}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  );
}
