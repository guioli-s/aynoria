import type { ReactNode } from "react";

type ImageFrameProps = {
  children?: ReactNode;
  label?: string;
};

export function ImageFrame({ children, label = "Espaço visual do projeto" }: ImageFrameProps) {
  return (
    <div className="image-frame" aria-label={children ? undefined : label}>
      {children}
    </div>
  );
}

