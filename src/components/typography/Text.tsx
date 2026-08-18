import type { HTMLAttributes } from "react";

type TextProps = HTMLAttributes<HTMLParagraphElement> & {
  tone?: "default" | "muted";
};

export function Text({ className = "", tone = "default", ...props }: TextProps) {
  return <p className={`text text--${tone} ${className}`.trim()} {...props} />;
}

