"use client";

import { useSyncExternalStore } from "react";
import type { MotionMode } from "./config";

const subscribers = new Set<() => void>();
let queries: MediaQueryList[] = [];
let currentMode: MotionMode = "none";

function readMode(): MotionMode {
  if (typeof window === "undefined") {
    return "none";
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "none";
  }

  if (window.matchMedia("(max-width: 760px)").matches) {
    return "none";
  }

  if (window.matchMedia("(max-width: 1120px)").matches) {
    return "reduced";
  }

  return "full";
}

function updateMode() {
  const nextMode = readMode();

  if (nextMode !== currentMode) {
    currentMode = nextMode;
    subscribers.forEach((subscriber) => subscriber());
  }
}

function subscribe(subscriber: () => void) {
  subscribers.add(subscriber);

  if (subscribers.size === 1) {
    queries = [
      window.matchMedia("(prefers-reduced-motion: reduce)"),
      window.matchMedia("(max-width: 760px)"),
      window.matchMedia("(max-width: 1120px)"),
    ];
    currentMode = readMode();
    queries.forEach((query) => query.addEventListener("change", updateMode));
  }

  return () => {
    subscribers.delete(subscriber);

    if (subscribers.size === 0) {
      queries.forEach((query) => query.removeEventListener("change", updateMode));
      queries = [];
    }
  };
}

export function useMotionMode() {
  return useSyncExternalStore(subscribe, () => currentMode, () => "none");
}
