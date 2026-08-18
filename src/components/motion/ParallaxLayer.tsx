"use client";

import type { HTMLAttributes } from "react";
import { useEffect, useRef } from "react";

type ParallaxLayerProps = HTMLAttributes<HTMLDivElement> & {
  depth?: "subtle" | "medium";
};

export function ParallaxLayer({ className = "", depth = "subtle", ...props }: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileViewport = window.matchMedia("(max-width: 760px)");

    if (!layer || reduceMotion.matches || mobileViewport.matches) {
      return;
    }

    let frame = 0;
    const distance = depth === "medium" ? 42 : 24;

    const update = () => {
      frame = 0;
      const rect = layer.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const progress = (viewportCenter - elementCenter) / window.innerHeight;
      const offset = Math.max(-distance, Math.min(distance, progress * distance));

      layer.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
    };

    const requestUpdate = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [depth]);

  return (
    <div
      ref={layerRef}
      className={`parallax-layer parallax-layer--${depth} ${className}`.trim()}
      {...props}
    />
  );
}
