import type { CSSProperties, HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function Reveal({ className = "", delay = 0, style, ...props }: RevealProps) {
  return (
    <div
      className={`reveal ${className}`.trim()}
      data-motion-state="idle"
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
      {...props}
    />
  );
}
