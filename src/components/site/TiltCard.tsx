import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
};

/**
 * Gentle pointer-driven 3D tilt. Disabled for touch pointers and when
 * reduced motion is requested, so it never fights scrolling.
 */
export function TiltCard({ children, className, maxTilt = 4 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useRef(false);

  useEffect(() => {
    finePointer.current = window.matchMedia("(pointer: fine)").matches;
  }, []);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || !finePointer.current) return;

    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.transform = `perspective(1200px) rotateX(${
      -y * maxTilt
    }deg) rotateY(${x * maxTilt}deg) translateY(-3px)`;
  };

  const handleLeave = () => {
    const element = ref.current;
    if (element) element.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      className={cn(
        "transition-transform duration-300 ease-out [transform-style:preserve-3d]",
        className,
      )}
    >
      {children}
    </div>
  );
}
