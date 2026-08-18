import type { ReactNode } from "react";
import { Container } from "./Container";
import { Eyebrow } from "@/components/typography/Eyebrow";
import { Heading } from "@/components/typography/Heading";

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
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading>{title}</Heading>
        </div>
        {children}
      </Container>
    </section>
  );
}
