import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { ContactActions } from "@/components/contact/ContactActions";
import { Heading } from "@/components/typography/Heading";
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
          <div className="contact-layout">
            <div>
              <Text className="contact-layout__intro">
                Traga a ideia, o processo ou o produto que precisa evoluir. A resposta inicial deve ajudar a esclarecer
                caminhos, riscos e próximos passos.
              </Text>
              <Text>{site.contact.availability}</Text>
            </div>
            <address className="contact-details">
              <span>E-mail</span>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </address>
          </div>
          <ContactActions email={site.contact.email} githubUrl={site.social[0].href} />
        </Section>
        <Section id="preparar" eyebrow="Para começar" title="O contexto importa mais que uma lista de funcionalidades">
          <div className="split-copy">
            <Heading as="h3">Algumas informações tornam a primeira conversa mais útil.</Heading>
            <ul className="contact-prompts">
              <li>O que precisa mudar e por quê.</li>
              <li>Quem utilizará o produto ou serviço.</li>
              <li>Quais restrições de prazo, operação ou tecnologia já existem.</li>
              <li>Como saberemos que a solução gerou valor.</li>
            </ul>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
