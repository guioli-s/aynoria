"use client";

import Link from "next/link";

type GlobalErrorProps = {
  reset: () => void;
};

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="pt-BR">
      <body>
        <main className="status-page" id="conteudo">
          <div className="container status-page__content">
            <p className="eyebrow">Falha temporária</p>
            <h1 className="heading">A experiência foi interrompida.</h1>
            <p className="text">Tente carregar o site novamente ou retorne ao início.</p>
            <div className="status-page__actions">
              <button className="button button--primary" type="button" onClick={reset}>
                Tentar novamente
              </button>
              <Link className="button button--secondary" href="/">
                Voltar ao início
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
