"use client";

import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/layout/Container";

type ErrorPageProps = {
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <>
      <Header />
      <main className="status-page" id="conteudo">
        <Container className="status-page__content">
          <p className="eyebrow">Algo saiu do esperado</p>
          <h1 className="heading">Não foi possível abrir esta página.</h1>
          <p className="text">
            Você pode tentar novamente. Se o problema continuar, volte ao início e retome a navegação por lá.
          </p>
          <div className="status-page__actions">
            <button className="button button--primary" type="button" onClick={reset}>
              Tentar novamente
            </button>
            <Link className="button button--secondary" href="/">
              Voltar ao início
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
