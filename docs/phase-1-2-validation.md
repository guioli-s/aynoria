# Validacao das fases 1 e 2

## Escopo

Esta etapa revisa a fundacao visual e avanca a estrutura global do site sem adicionar dependencias novas.

## Decisoes

- SEO passou a fazer parte da arquitetura com metadata centralizada, canonical, Open Graph, Twitter metadata, `robots.txt` e `sitemap.xml`.
- A navegacao principal deixou de depender apenas de ancoras da Home e ganhou rotas indexaveis: `/servicos`, `/projetos`, `/sobre` e `/contato`.
- A Home manteve apenas um `h1`, com quebras visuais controladas por `span` sem remover o texto semantico.
- O menu mobile foi implementado com botao acessivel, `aria-expanded`, `aria-controls` e estado ativo por rota.
- O parallax inicial usa `transform`, `requestAnimationFrame`, listeners passivos e cleanup. Ele e reduzido no mobile e desativado quando `prefers-reduced-motion: reduce` estiver ativo.

## Checklist executado

- SEO tecnico: metadata, canonical, robots e sitemap verificados localmente.
- Hierarquia de headings: um `h1` por pagina e sequencia `h2`/`h3` coerente.
- Metadata: titulos e descriptions especificos nas paginas principais.
- Responsividade: breakpoints 360, 390, 430, 768, 1024, 1280, 1440 e 1920 verificados.
- Tipografia: hero refinado apos QA visual para caber melhor na primeira dobra.
- Espacamento: containers, secoes e page heroes revisados.
- Acessibilidade: skip link, landmarks, foco visivel, menu mobile e reduced motion.
- Performance: sem bibliotecas novas; motion baseado em `transform` e `opacity`.
- Consistencia visual: paleta off-white, preto profundo, cinzas quentes e dourado discreto preservada.
- Parallax: movimento confirmado no desktop e camada removida no mobile.

## Comandos

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## Observacoes

- Paginas de projeto individuais ainda nao foram criadas porque nao ha conteudo real suficiente para estudos de caso completos.
- Lighthouse e Core Web Vitals devem entrar em uma etapa dedicada quando houver ferramenta/configuracao de auditoria disponivel no projeto.

