import type { HTMLAttributes, ReactNode } from "react";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
};

export function Heading({ as: Component = "h2", className = "", children, ...props }: HeadingProps) {
  return (
    <Component className={`heading ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}

