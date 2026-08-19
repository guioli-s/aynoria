"use client";

import { useState } from "react";

type ContactActionsProps = {
  email: string;
  githubUrl: string;
};

export function ContactActions({ email, githubUrl }: ContactActionsProps) {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("E-mail copiado.");
    } catch {
      setStatus("Não foi possível copiar. O endereço continua disponível ao lado.");
    }
  }

  return (
    <div className="contact-actions">
      <a className="button button--primary" href={`mailto:${email}`}>
        Escrever e-mail
      </a>
      <button className="button button--secondary" type="button" onClick={copyEmail}>
        Copiar e-mail
      </button>
      <a className="text-link" href={githubUrl} rel="noreferrer" target="_blank">
        Ver GitHub <span className="sr-only">(abre em uma nova aba)</span>
      </a>
      <p className="contact-actions__status" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
