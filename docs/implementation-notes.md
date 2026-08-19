# Decisoes de implementacao

## Escopo do PR

O repositório partiu vazio e evoluiu até uma presença digital completa:

- projeto Next.js com App Router;
- TypeScript estrito e conteúdo local tipado;
- Tailwind CSS v4;
- rotas editoriais, projeto publicado e imagens responsivas;
- SEO por rota, sitemap, robots, dados estruturados e imagens sociais;
- motion e parallax progressivos, sem biblioteca de animação;
- acessibilidade, estados de erro e headers defensivos;
- testes unitários, integração, E2E e CI;
- runbooks de pré e pós-lançamento.

## Relacao com os documentos

`POSITIONING.md` orienta produto, mensagem e tom. `ROADMAP.md` orienta stack, arquitetura, sequenciamento e criterios tecnicos.

## Limites conhecidos

- existe um único estudo de caso porque não há material real autorizado para outros;
- bio, clientes, depoimentos e métricas não foram inventados;
- domínio, HTTPS, deploy, Search Console e analytics dependem de configuração externa;
- Core Web Vitals de campo exigem tráfego real;
- a validação visual automatizada usa Chromium; Safari deve ser revisado em hardware Apple antes do lançamento público.
