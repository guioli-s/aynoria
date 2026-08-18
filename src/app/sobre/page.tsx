import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/typography/Heading";
import { Text } from "@/components/typography/Text";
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
      </main>
      <Footer />
    </>
  );
}
