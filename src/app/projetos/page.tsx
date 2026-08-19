import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { projects } from "@/content/projects";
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
          description="Publicamos estudos de caso quando existe contexto suficiente para explicar o problema, as decisões de produto, a experiência e a engenharia por trás da entrega."
        />
        <Section id="selecionados" eyebrow="Selecionados" title="Projetos com contexto e intenção">
          <ProjectShowcase projects={projects} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
