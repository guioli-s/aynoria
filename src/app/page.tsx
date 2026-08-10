import { site } from "@/content/site";
import { Container } from "@/components/layout/Container";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <section className="hero">
          <Container className="hero__inner">
            <p className="eyebrow">Estudio de tecnologia e produtos digitais</p>
            <h1>{site.hero.title}</h1>
            <p className="hero__copy">{site.hero.description}</p>
            <div className="hero__actions">
              <ButtonLink href="#contato">Iniciar um projeto</ButtonLink>
              <ButtonLink href="#projetos" variant="secondary">
                Ver projetos
              </ButtonLink>
            </div>
          </Container>
        </section>

        <Section id="manifesto" eyebrow="Manifesto" title={site.manifesto.title}>
          <p className="section-copy">{site.manifesto.body}</p>
        </Section>

        <Section id="projetos" eyebrow="Projetos selecionados" title="Trabalho com raciocinio visivel">
          <div className="editorial-list">
            {site.projects.map((project, index) => (
              <article className="project-row" key={project.title}>
                <span className="project-row__number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="project-row__meta">
                    {project.category} / {project.year}
                  </p>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.summary}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="servicos" eyebrow="Capacidades" title="Da ideia ao produto em funcionamento">
          <div className="capabilities">
            {site.capabilities.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="processo" eyebrow="Processo" title="Estrategia antes do codigo">
          <ol className="process-list">
            {site.process.map((step) => (
              <li key={step.title}>
                <span>{step.title}</span>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="sobre" eyebrow="Sobre" title="Proximidade de estudio, criterio de produto">
          <p className="section-copy">{site.about}</p>
        </Section>

        <Section id="contato" eyebrow="Contato" title="Vamos estruturar o proximo passo">
          <div className="contact-panel">
            <p>{site.contact.message}</p>
            <ButtonLink href={`mailto:${site.contact.email}`}>Falar com a Aynoria</ButtonLink>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

