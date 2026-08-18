import { site } from "@/content/site";
import { Container } from "@/components/layout/Container";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/typography/Eyebrow";
import { Heading } from "@/components/typography/Heading";
import { Text } from "@/components/typography/Text";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { Reveal } from "@/components/motion/Reveal";
import { absoluteUrl } from "@/lib/seo";

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: absoluteUrl("/"),
    description:
      "Estúdio independente de tecnologia e produtos digitais especializado em sites, sistemas web, plataformas, MVPs, integrações, automações e UX/UI.",
    areaServed: "BR",
    serviceType: [
      "Criação de sites profissionais",
      "Desenvolvimento de sistemas personalizados",
      "Desenvolvimento de produtos digitais",
      "UX/UI",
      "Integrações e automações",
    ],
  };

  return (
    <>
      <Header />
      <main id="conteudo">
        <section className="hero">
          <div className="hero__visual" aria-hidden="true">
            <ParallaxLayer className="hero__plane hero__plane--one" />
            <ParallaxLayer className="hero__plane hero__plane--two" depth="medium" />
          </div>
          <Container className="hero__inner">
            <Reveal>
              <Eyebrow>Estúdio de tecnologia e produtos digitais</Eyebrow>
              <Heading as="h1" className="hero__title">
                <span>Ideias ganham forma </span>
                <span>quando tecnologia </span>
                <span>encontra direção.</span>
              </Heading>
              <Text className="hero__copy" tone="muted">
                {site.hero.description}
              </Text>
              <div className="hero__actions" aria-label="Ações principais">
                <ButtonLink href="#contato">Iniciar um projeto</ButtonLink>
                <ButtonLink href="#projetos" variant="secondary">
                  Ver projetos
                </ButtonLink>
              </div>
            </Reveal>
          </Container>
        </section>

        <Section id="manifesto" eyebrow="Manifesto" title={site.manifesto.title}>
          <Text className="section-copy" tone="muted">
            {site.manifesto.body}
          </Text>
        </Section>

        <Section id="projetos" eyebrow="Projetos selecionados" title="Trabalho com raciocínio visível">
          <div className="editorial-list">
            {site.projects.map((project, index) => (
              <article className="project-row" key={project.title}>
                <span className="project-row__number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="project-row__meta">
                    {project.category} / {project.year}
                  </p>
                  <Heading as="h3">{project.title}</Heading>
                </div>
                <Text>{project.summary}</Text>
              </article>
            ))}
          </div>
        </Section>

        <Section id="servicos" eyebrow="Capacidades" title="Da ideia ao produto em funcionamento">
          <div className="capabilities">
            {site.capabilities.map((item) => (
              <article key={item.title}>
                <Heading as="h3">{item.title}</Heading>
                <Text>{item.description}</Text>
              </article>
            ))}
          </div>
        </Section>

        <Section id="processo" eyebrow="Processo" title="Estrategia antes do codigo">
          <ol className="process-list">
            {site.process.map((step) => (
              <li key={step.title}>
                <span>{step.title}</span>
                <Text>{step.description}</Text>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="sobre" eyebrow="Sobre" title="Proximidade de estúdio, critério de produto">
          <Text className="section-copy" tone="muted">
            {site.about}
          </Text>
        </Section>

        <Section id="contato" eyebrow="Contato" title="Vamos estruturar o próximo passo">
          <div className="contact-panel">
            <Text>{site.contact.message}</Text>
            <ButtonLink href={`mailto:${site.contact.email}`}>Falar com a Aynoria</ButtonLink>
          </div>
        </Section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
    </>
  );
}
