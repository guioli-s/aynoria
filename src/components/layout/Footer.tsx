import { Container } from "./Container";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div>
          <p className="site-footer__brand">Aynoria</p>
          <p>Sites, sistemas e produtos digitais com identidade, estratégia e engenharia.</p>
        </div>
        <nav className="site-footer__links" aria-label="Links complementares">
          <a href={`mailto:${site.contact.email}`}>E-mail</a>
          {site.social.map((item) => (
            <a href={item.href} key={item.label} rel="noreferrer" target="_blank">
              {item.label}<span className="sr-only"> (abre em uma nova aba)</span>
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
