# Validação final

Data da revisão local: 19 de agosto de 2026.

## Qualidade técnica

- lint: aprovado;
- typecheck: aprovado;
- testes unitários e de integração: 10 aprovados em 4 arquivos;
- build de produção: aprovado, 14 páginas estáticas ou dinâmicas geradas;
- E2E: 13 aprovados e 1 cenário desktop ignorado por ser exclusivo do menu mobile;
- bundle inicial: 113 kB na Home e no projeto, sem biblioteca externa de animação.

## Lighthouse local

| Perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 95 | 100 | 100 | 100 | 2,2 s | 0 | 210 ms |
| Desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms |

Os relatórios usam o build de produção servido localmente. Core Web Vitals de campo devem ser acompanhados depois do lançamento, quando houver tráfego real.

## Revisão visual e funcional

- breakpoints 360, 390, 430, 768, 1024, 1280, 1440 e 1920 px sem overflow horizontal;
- uma heading principal por página e ordem semântica preservada;
- tipografia, espaçamento, navegação e áreas interativas revisados em desktop e mobile;
- todas as revelações entram durante a rolagem;
- parallax ativo no desktop, reduzido no tablet e removido no mobile;
- reduced motion mantém conteúdo visível e remove transformações;
- 404 possui uma única diretiva `noindex`, conteúdo útil e composição responsiva;
- manifesto e headers defensivos confirmados na resposta HTTP;
- sitemap, robots, canonical, Open Graph e metadata por rota validados.

## Dependências externas para lançamento

- domínio HTTPS e origem canônica definitivos;
- deploy de produção e redirecionamentos;
- propriedade e token do Google Search Console;
- escolha consciente de analytics, caso exista uma pergunta de produto a medir;
- revisão em Safari sobre hardware Apple;
- métricas de campo e monitoramento após tráfego real.
