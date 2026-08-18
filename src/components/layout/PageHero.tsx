import { Container } from "./Container";
import { Eyebrow } from "@/components/typography/Eyebrow";
import { Heading } from "@/components/typography/Heading";
import { Text } from "@/components/typography/Text";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading as="h1">{title}</Heading>
        <Text className="page-hero__copy" tone="muted">
          {description}
        </Text>
      </Container>
    </section>
  );
}

