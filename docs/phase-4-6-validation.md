# Validação das fases 4, 5 e 6

## Escopo

Esta etapa implementa a vitrine de projetos, a primeira página de estudo de caso e o sistema progressivo de parallax e motion.

## Decisões de produto

- O primeiro estudo de caso documenta a própria presença digital da Aynoria, evitando inventar clientes, métricas ou resultados.
- Projetos sem narrativa suficiente aparecem como "em preparação" e não geram páginas vazias ou URLs indexáveis.
- A apresentação prioriza contexto, decisões de produto, UX/UI e engenharia, conforme o posicionamento da marca.
- Os recursos visuais são composições editoriais próprias, com dimensões conhecidas e textos alternativos quando comunicam conteúdo.

## Fase 4 — Projetos selecionados

- Modelo tipado e conteúdo centralizado em `src/content/projects.ts`.
- Componente editorial reutilizado na Home e em `/projetos`.
- Imagem responsiva com `next/image`, dimensões conhecidas, `sizes`, carregamento prioritário apenas no primeiro projeto e estado mobile próprio.
- Interação completa por link, teclado e foco; hover funciona somente como refinamento.
- Estado "em preparação" é visualmente distinto e não é interativo.

## Fase 5 — Página de projeto

- Rota estática `/projetos/[slug]` com `generateStaticParams` somente para projetos publicados.
- Metadata, canonical, Open Graph dinâmico, Twitter card, JSON-LD e entrada de sitemap específicos.
- Estrutura com contexto, desafio, decisões, engenharia, galeria, resultados verificáveis e CTA.
- Navegação preparada para próximo case; enquanto existe apenas um, oferece retorno à listagem e CTA de contato.
- Galeria com imagens responsivas, dimensões conhecidas e alt específico.

## Fase 6 — Parallax e motion system

- Configurações de amplitude, limiar e comportamento centralizadas.
- Um único listener passivo de scroll e resize atende todas as camadas e executa atualizações em `requestAnimationFrame`.
- Um único `IntersectionObserver` atende todas as revelações e deixa de observar cada elemento após a entrada.
- Desktop usa movimento completo; tablet usa 45% da amplitude; mobile e `prefers-reduced-motion` recebem composição estática.
- Conteúdo é renderizado visível no HTML inicial e continua acessível sem JavaScript.
- Parallax usa apenas transform; revelações usam transform e opacity; nenhum efeito altera layout.

## Checklist obrigatório

- SEO técnico, headings, metadata e sitemap revisados.
- Responsividade, tipografia, espaçamento e consistência visual revisados em 360, 390, 430, 768, 1024, 1280, 1440 e 1920 px.
- Navegação por teclado, foco visível, alt text, landmarks e reduced motion revisados.
- Parallax desktop, redução em tablet, fallback mobile e cleanup revisados.
- Lint, typecheck e build executados ao fim de cada fase.
- Console, links internos e ausência de overflow horizontal verificados.

## Limites conhecidos

- Existe um único estudo de caso publicado porque não há dados reais suficientes para outros cases.
- Métricas reais de campo para Core Web Vitals dependem de tráfego em produção; a validação local cobre bundle, estabilidade de layout e comportamento em runtime.

## Resultado final

- Breakpoints validados: 360, 390, 430, 768, 1024, 1280, 1440 e 1920 px.
- Nenhum overflow horizontal, imagem quebrada ou erro de console.
- Um `h1` por página, metadata completa e JSON-LD presentes na Home e no case.
- Parallax alterou a posição no desktop e ficou estático com reduced motion.
- Métricas locais do runtime após navegação: 2 layouts, cerca de 25 ms de script e 100 ms de tarefas acumuladas no cenário de QA.
- Bundle inicial: 114 kB na Home e no case, sem biblioteca de animação adicional.
