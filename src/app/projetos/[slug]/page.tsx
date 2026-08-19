import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/typography/Heading";
import { Text } from "@/components/typography/Text";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { Reveal } from "@/components/motion/Reveal";
import { getPublishedProject, publishedProjects } from "@/content/projects";
import { absoluteUrl, createMetadata } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProject(slug);

  if (!project) {
    return {};
  }

  return createMetadata({
    title: `${project.title} | Projetos Aynoria`,
    description: project.summary,
    path: `/projetos/${project.slug}`,
    image: `/projetos/${project.slug}/opengraph-image`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getPublishedProject(slug);

  if (!project) {
    notFound();
  }

  const projectIndex = publishedProjects.findIndex((item) => item.slug === project.slug);
  const nextProject = publishedProjects[(projectIndex + 1) % publishedProjects.length];
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: absoluteUrl(`/projetos/${project.slug}`),
    image: absoluteUrl(project.cover.src),
    creator: {
      "@type": "Organization",
      name: "Aynoria",
      url: absoluteUrl("/"),
    },
  };

  return (
    <>
      <Header />
      <main id="conteudo">
        <article>
          <header className="case-hero">
            <Container>
              <Link className="case-hero__back" href="/projetos">
                Projetos / {project.category}
              </Link>
              <Heading as="h1">{project.title}</Heading>
              <Text className="case-hero__summary">{project.summary}</Text>
              <dl className="case-facts">
                <div>
                  <dt>Ano</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Atuação</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Tecnologias</dt>
                  <dd>{project.technologies.join(", ")}</dd>
                </div>
              </dl>
              <div className="case-hero__image">
                <ParallaxLayer className="case-hero__media" depth="medium">
                  <Image
                    alt={project.cover.alt}
                    fill
                    priority
                    sizes="(max-width: 1200px) 100vw, 1160px"
                    src={project.cover.src}
                  />
                </ParallaxLayer>
              </div>
            </Container>
          </header>

          <Section id="contexto" eyebrow="Contexto" title="Uma marca que precisava explicar como pensa">
            <Text className="case-reading">{project.caseStudy.context}</Text>
          </Section>

          <Section id="desafio" eyebrow="Desafio" title="Criar confiança sem recorrer ao genérico">
            <Text className="case-reading">{project.caseStudy.challenge}</Text>
          </Section>

          <Section id="decisoes" eyebrow="Processo" title="Decisões que organizam a experiência">
            <div className="case-decisions">
              {project.caseStudy.approach.map((decision, index) => (
                <section key={decision.title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <Heading as="h3">{decision.title}</Heading>
                  <Text>{decision.description}</Text>
                </section>
              ))}
            </div>
          </Section>

          <Section id="engenharia" eyebrow="Engenharia" title="Uma base técnica que acompanha a intenção">
            <Text className="case-reading">{project.caseStudy.technical}</Text>
          </Section>

          <section className="case-gallery" aria-labelledby="galeria-title">
            <Container>
              <Heading as="h2" id="galeria-title">
                Estrutura vista de perto
              </Heading>
              <div className="case-gallery__grid">
                {project.caseStudy.gallery.map((image, index) => (
                  <Reveal delay={index * 80} key={image.src}>
                    <figure>
                      <Image
                        alt={image.alt}
                        height={image.height}
                        sizes="(max-width: 760px) 100vw, 50vw"
                        src={image.src}
                        width={image.width}
                      />
                    </figure>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>

          <Section id="resultado" eyebrow="Resultado" title="Uma presença preparada para evoluir">
            <ul className="case-outcomes">
              {project.caseStudy.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </Section>

          <section className="case-next" aria-labelledby="case-next-title">
            <Container>
              {publishedProjects.length > 1 && nextProject.slug !== project.slug ? (
                <Link href={`/projetos/${nextProject.slug}`}>
                  <span>Próximo projeto</span>
                  <Heading as="h2" id="case-next-title">
                    {nextProject.title}
                  </Heading>
                </Link>
              ) : (
                <div>
                  <Heading as="h2" id="case-next-title">
                    Um projeto também começa por uma boa conversa.
                  </Heading>
                  <ButtonLink href="/contato">Iniciar um projeto</ButtonLink>
                </div>
              )}
            </Container>
          </section>
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
    </>
  );
}
