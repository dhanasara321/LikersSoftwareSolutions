import { BraceMark } from "./BraceMark";

/**
 * Static stand-in for the WebGL frame. Used before the lazy 3D chunk
 * arrives, on devices without WebGL, and with reduced motion.
 */
export function BraceFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="relative flex h-[82%] w-[82%] items-center justify-center border border-ink/10">
        <div className="absolute inset-5 border border-ink/[0.06]" />

        <BraceMark
          className="h-[58%] w-auto text-ink"
          strokeWidth={1.1}
        />

        <div className="mx-2 flex h-[18%] w-[18%] items-center justify-center border border-signal/60 md:mx-4">
          <span className="h-1.5 w-1.5 bg-signal" />
        </div>

        <BraceMark
          direction="right"
          className="h-[58%] w-auto text-ink"
          strokeWidth={1.1}
        />

        <span className="absolute left-4 top-3 text-[9px] uppercase tracking-[0.2em] text-ink/60">
          The frame
        </span>
        <span className="absolute bottom-3 right-4 text-[9px] uppercase tracking-[0.2em] text-ink/60">
          01 / 08
        </span>
      </div>
    </div>
  );
}
