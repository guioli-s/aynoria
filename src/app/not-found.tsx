import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/layout/Container";
import { Heading } from "@/components/typography/Heading";
import { Text } from "@/components/typography/Text";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Página não encontrada | Aynoria",
  description: "A página que você procurou não está disponível.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="status-page" id="conteudo">
        <Container className="status-page__content">
          <p className="eyebrow">Erro 404</p>
          <Heading as="h1">Este caminho não leva a uma página.</Heading>
          <Text>
            O endereço pode ter mudado ou deixado de existir. Você pode voltar ao início ou conhecer os projetos publicados.
          </Text>
          <div className="status-page__actions">
            <ButtonLink href="/">Voltar ao início</ButtonLink>
            <ButtonLink href="/projetos" variant="secondary">
              Ver projetos
            </ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
