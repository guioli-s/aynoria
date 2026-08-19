import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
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
  title: "Serviços | Aynoria",
  description:
    "Sites profissionais, sistemas sob medida, MVPs, produtos digitais, UX/UI, integrações e automações construídos com estratégia e cuidado.",
  path: "/servicos",
});

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <PageHero
          eyebrow="Serviços"
          title="Sites, sistemas e produtos digitais construídos com cuidado."
          description="A Aynoria estrutura soluções digitais a partir do contexto: o que precisa ser resolvido, quem vai utilizar e quais decisões técnicas sustentam a evolução."
        />
        <Section id="capacidades" eyebrow="Capacidades" title="O serviço certo nasce do problema certo">
          <div className="service-list">
            {site.capabilities.map((service) => (
              <article key={service.title}>
                <Heading as="h3">{service.title}</Heading>
                <Text>{service.description}</Text>
              </article>
            ))}
          </div>
        </Section>
        <section className="section section--quiet">
          <Container className="split-copy">
            <Heading>UX/UI faz parte da engenharia.</Heading>
            <Text>
              Interfaces claras reduzem esforço, evitam ruído operacional e ajudam o produto a ser usado de verdade. A
              estética existe para organizar, orientar e reforçar confiança.
            </Text>
          </Container>
        </section>
        <Section id="processo" eyebrow="Processo" title="Da descoberta à evolução">
          <ol className="process-list">
            {site.process.map((step) => (
              <li key={step.title}>
                <span>{step.title}</span>
                <Text>{step.description}</Text>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="proximo-passo" eyebrow="Próximo passo" title="Primeiro, precisamos entender o problema">
          <div className="contact-panel">
            <Text>
              A conversa inicial ajuda a identificar contexto, restrições e o formato de trabalho mais responsável para
              o projeto.
            </Text>
            <ButtonLink href="/contato">Iniciar um projeto</ButtonLink>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
