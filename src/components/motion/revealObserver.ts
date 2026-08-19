import { motionConfig } from "./config";

const callbacks = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callbacks.get(entry.target)?.();
            callbacks.delete(entry.target);
            observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: motionConfig.revealThreshold,
        rootMargin: motionConfig.revealRootMargin,
      },
    );
  }

  return observer;
}

export function observeReveal(element: Element, callback: () => void) {
  callbacks.set(element, callback);
  getObserver().observe(element);

  return () => {
    callbacks.delete(element);
    observer?.unobserve(element);
  };
}
