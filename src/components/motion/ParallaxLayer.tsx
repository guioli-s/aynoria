"use client";

import type { HTMLAttributes } from "react";
import { useParallax } from "./useParallax";
import type { ParallaxDepth } from "./config";

type ParallaxLayerProps = HTMLAttributes<HTMLDivElement> & {
  depth?: ParallaxDepth;
};

export function ParallaxLayer({ className = "", depth = "subtle", ...props }: ParallaxLayerProps) {
  const layerRef = useParallax(depth);

  return (
    <div
      ref={layerRef}
      className={`parallax-layer parallax-layer--${depth} ${className}`.trim()}
      {...props}
    />
  );
}
