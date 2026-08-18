"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Container className="site-header__inner">
        <Link className="brand" href="/">
          Aynoria
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-label={isOpen ? "Fechar navegação" : "Abrir navegação"}
          aria-controls="main-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
        <nav className={isOpen ? "is-open" : ""} id="main-navigation" aria-label="Navegação principal">
          {site.navigation.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
