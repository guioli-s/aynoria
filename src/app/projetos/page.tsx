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
  title: "Projetos | Aynoria",
  description:
    "Projetos selecionados da Aynoria apresentados com contexto, decisões de produto, UX/UI, arquitetura e aprendizados quando houver conteúdo suficiente.",
  path: "/projetos",
});

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <PageHero
          eyebrow="Projetos"
          title="Cada projeto precisa mostrar raciocínio, não apenas uma tela bonita."
          description="Os estudos de caso serão publicados quando houver conteúdo real para explicar contexto, problema, decisões, arquitetura, resultado e próximos passos."
        />
        <Section id="selecionados" eyebrow="Selecionados" title="Base preparada para estudos de caso">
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
      </main>
      <Footer />
    </>
  );
}

