"use client";

import { useEffect, useRef } from "react";
import { motionConfig, type ParallaxDepth } from "./config";
import { useMotionMode } from "./useMotionMode";
import { subscribeToViewport } from "./viewportController";

export function useParallax(depth: ParallaxDepth) {
  const layerRef = useRef<HTMLDivElement>(null);
  const motionMode = useMotionMode();

  useEffect(() => {
    const layer = layerRef.current;

    if (!layer || motionMode === "none") {
      layer?.style.setProperty("--parallax-y", "0px");
      return;
    }

    const baseDistance = motionConfig.parallaxDistance[depth];
    const distance = motionMode === "reduced" ? baseDistance * motionConfig.tabletScale : baseDistance;

    return subscribeToViewport(() => {
      const rect = layer.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const progress = (viewportCenter - elementCenter) / window.innerHeight;
      const offset = Math.max(-distance, Math.min(distance, progress * distance));

      layer.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
    });
  }, [depth, motionMode]);

  return layerRef;
}
