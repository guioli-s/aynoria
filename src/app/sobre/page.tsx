import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/typography/Heading";
import { Text } from "@/components/typography/Text";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Sobre | Aynoria",
  description:
    "Conheça a visão da Aynoria: proximidade, pensamento de produto, engenharia cuidadosa e sensibilidade de UX/UI para criar experiências digitais sob medida.",
  path: "/sobre",
});

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <PageHero
          eyebrow="Sobre"
          title="Proximidade de estúdio, critério de produto."
          description={site.about}
        />
        <Section id="principios" eyebrow="Princípios" title="Pensar antes de construir">
          <div className="split-copy">
            <Heading as="h3">Tecnologia deve servir ao negócio e às pessoas que usam o produto.</Heading>
            <Text>
              O cuidado aparece quando escopo, interface, arquitetura e evolução são discutidos juntos. A Aynoria evita
              soluções genéricas porque cada operação possui restrições, ritmo e oportunidades próprias.
            </Text>
          </div>
        </Section>
        <Section id="criterios" eyebrow="Como trabalhamos" title="Cuidado que pode ser percebido nas decisões">
          <div className="principle-list">
            {site.principles.map((principle, index) => (
              <article key={principle.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <Heading as="h3">{principle.title}</Heading>
                <Text>{principle.description}</Text>
              </article>
            ))}
          </div>
        </Section>
        <Section id="parceria" eyebrow="Parceria" title="Contato direto com quem pensa e constrói">
          <div className="contact-panel">
            <Text>
              Um bom produto nasce de perguntas honestas, decisões explicadas e responsabilidade sobre o que será
              mantido depois do lançamento.
            </Text>
            <ButtonLink href="/contato">Conversar sobre um projeto</ButtonLink>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
