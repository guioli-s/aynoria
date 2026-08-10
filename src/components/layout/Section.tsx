import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section className="section" id={id}>
      <Container>
        <div className="section__header">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {children}
      </Container>
    </section>
  );
}

