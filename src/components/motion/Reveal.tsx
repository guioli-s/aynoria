"use client";

import type { CSSProperties, HTMLAttributes } from "react";
import { useEffect, useRef, useState } from "react";
import { observeReveal } from "./revealObserver";
import { useMotionMode } from "./useMotionMode";

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function Reveal({ className = "", delay = 0, style, ...props }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const motionMode = useMotionMode();
  const [motionState, setMotionState] = useState<"idle" | "pending" | "visible">("idle");

  useEffect(() => {
    const element = elementRef.current;

    if (!element || motionMode === "none") {
      setMotionState("visible");
      return;
    }

    const rect = element.getBoundingClientRect();
    const isInitiallyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

    if (isInitiallyVisible) {
      setMotionState("visible");
      return;
    }

    setMotionState("pending");
    return observeReveal(element, () => setMotionState("visible"));
  }, [motionMode]);

  return (
    <div
      ref={elementRef}
      className={`reveal ${className}`.trim()}
      data-motion-state={motionState}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
      {...props}
    />
  );
}
