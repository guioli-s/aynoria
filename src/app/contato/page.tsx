import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Text } from "@/components/typography/Text";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contato | Aynoria",
  description:
    "Converse com a Aynoria sobre criação de sites, sistemas personalizados, plataformas digitais, MVPs, UX/UI, integrações e automações.",
  path: "/contato",
});

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <PageHero
          eyebrow="Contato"
          title="Vamos entender o contexto antes de definir a solução."
          description={site.contact.message}
        />
        <Section id="conversa" eyebrow="Primeiro passo" title="Uma conversa clara sobre possibilidades">
          <div className="contact-panel">
            <Text>
              Traga a ideia, o processo ou o produto que precisa evoluir. A resposta inicial deve ajudar a esclarecer
              caminhos, riscos e próximos passos.
            </Text>
            <ButtonLink href={`mailto:${site.contact.email}`}>Falar com a Aynoria</ButtonLink>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

