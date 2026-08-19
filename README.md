# Aynoria

Presença digital da Aynoria, um estúdio independente de tecnologia e produtos digitais.

## Principios

- clareza antes de efeito;
- estrategia antes do codigo;
- identidade visual propria;
- movimento como melhoria progressiva;
- acessibilidade e performance desde a fundacao.

## Scripts

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
pnpm check
```

## Ambiente

Copie as variáveis de `.env.example` para o ambiente de deploy. `NEXT_PUBLIC_SITE_URL` deve receber a origem HTTPS canônica. `GOOGLE_SITE_VERIFICATION` é opcional até a propriedade do Search Console existir.

## Estado atual

As quinze fases do roadmap estão implementadas no repositório. O site possui rotas editoriais, estudo de caso real, SEO técnico, motion progressivo, estados de erro, testes automatizados e CI. Domínio, deploy, Search Console, analytics e métricas de campo continuam dependentes do ambiente de produção.

## Validacao por pagina

Antes de considerar uma pagina concluida, revisar:

- SEO tecnico;
- hierarquia de headings;
- metadata;
- responsividade;
- tipografia;
- espacamento;
- acessibilidade;
- performance;
- consistencia visual;
- comportamento do parallax.

Os procedimentos de lançamento e acompanhamento estão em `docs/pre-launch.md` e `docs/post-launch.md`.
