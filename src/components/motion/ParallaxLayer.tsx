import type { HTMLAttributes } from "react";
import type { ParallaxDepth } from "./config";

type ParallaxLayerProps = HTMLAttributes<HTMLDivElement> & {
  depth?: ParallaxDepth;
};

export function ParallaxLayer({ className = "", depth = "subtle", ...props }: ParallaxLayerProps) {
  return (
    <div
      className={`parallax-layer parallax-layer--${depth} ${className}`.trim()}
      data-parallax-depth={depth}
      {...props}
    />
  );
}
