# Pré-lançamento

Este checklist distingue o que o repositório garante do que depende da infraestrutura de produção.

## Garantido pelo código

- HTML semântico, uma heading principal por página e navegação por landmarks;
- metadata exclusiva, canonical, Open Graph e Twitter Cards;
- `robots.txt`, sitemap, manifesto e dados estruturados aplicáveis;
- imagens locais com dimensões conhecidas e alternativas adequadas;
- fallback 404, limites de erro e headers HTTP defensivos;
- reduced motion, foco visível, skip link e áreas interativas adequadas;
- testes unitários, integração, E2E e pipeline de CI.

## Obrigatório antes de publicar

- definir `NEXT_PUBLIC_SITE_URL` com o domínio HTTPS definitivo;
- configurar `GOOGLE_SITE_VERIFICATION` após criar a propriedade no Search Console;
- validar domínio, redirecionamento para a origem canônica e certificado TLS;
- revisar endereço de e-mail, GitHub e qualquer novo link externo;
- executar Lighthouse em produção para mobile e desktop;
- enviar o sitemap no Search Console e solicitar indexação das páginas principais;
- testar os formulários e contatos no dispositivo real que será usado na publicação;
- confirmar que a plataforma de deploy preserva os headers configurados.

## Decisões pendentes

Analytics não é carregado por padrão. A ferramenta deve ser escolhida com uma finalidade mensurável, política de privacidade compatível e impacto de performance conhecido. Dados de clientes, resultados e depoimentos só devem entrar quando forem reais e autorizados.
