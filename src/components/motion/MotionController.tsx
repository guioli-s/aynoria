"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motionConfig, type ParallaxDepth } from "./config";
import { observeReveal } from "./revealObserver";
import { useMotionMode } from "./useMotionMode";
import { subscribeToViewport } from "./viewportController";

export function MotionController() {
  const motionMode = useMotionMode();
  const pathname = usePathname();

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (motionMode === "none") {
      reveals.forEach((element) => {
        element.dataset.motionState = "visible";
      });
      return;
    }

    const cleanups = reveals.map((element) => {
      const rect = element.getBoundingClientRect();
      const isInitiallyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

      if (isInitiallyVisible) {
        element.dataset.motionState = "visible";
        return undefined;
      }

      element.dataset.motionState = "pending";
      return observeReveal(element, () => {
        element.dataset.motionState = "visible";
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup?.());
  }, [motionMode, pathname]);

  useEffect(() => {
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax-depth]"));

    if (motionMode === "none") {
      layers.forEach((layer) => layer.style.setProperty("--parallax-y", "0px"));
      return;
    }

    return subscribeToViewport(() => {
      layers.forEach((layer) => {
        const depth = layer.dataset.parallaxDepth as ParallaxDepth;
        const baseDistance = motionConfig.parallaxDistance[depth];
        const distance = motionMode === "reduced" ? baseDistance * motionConfig.tabletScale : baseDistance;
        const rect = layer.getBoundingClientRect();
        const progress = (window.innerHeight / 2 - (rect.top + rect.height / 2)) / window.innerHeight;
        const offset = Math.max(-distance, Math.min(distance, progress * distance));

        layer.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
      });
    });
  }, [motionMode, pathname]);

  return null;
}
