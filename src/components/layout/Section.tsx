import type { ReactNode } from "react";
import { Container } from "./Container";
import { Eyebrow } from "@/components/typography/Eyebrow";
import { Heading } from "@/components/typography/Heading";
import { Reveal } from "@/components/motion/Reveal";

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
        <Reveal className="section__header">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading>{title}</Heading>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
