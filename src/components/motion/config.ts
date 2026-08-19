export const motionConfig = {
  parallaxDistance: {
    subtle: 24,
    medium: 42,
  },
  tabletScale: 0.45,
  revealThreshold: 0.16,
  revealRootMargin: "0px 0px -8% 0px",
} as const;

export type MotionMode = "full" | "reduced" | "none";
export type ParallaxDepth = keyof typeof motionConfig.parallaxDistance;
