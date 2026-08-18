import type { HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLDivElement>;

export function Reveal({ className = "", ...props }: RevealProps) {
  return <div className={`reveal ${className}`.trim()} {...props} />;
}

