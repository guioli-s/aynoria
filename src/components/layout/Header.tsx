import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#conteudo">
        Ir para o conteudo
      </a>
      <Container className="site-header__inner">
        <Link className="brand" href="/">
          Aynoria
        </Link>
        <nav aria-label="Navegacao principal">
          {site.navigation.map((item) => (
            <Link href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}

