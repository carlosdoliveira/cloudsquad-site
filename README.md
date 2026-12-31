# CloudSquad — Novo Portal (Astro + Azure Static Web Apps)

Novo site do **CloudSquad** (`www.cloudsquad.com.br`), construído com **Astro 5** (saída estática), deploy automático no **Azure Static Web Apps (Free)** via **GitHub Actions** e todo o acervo de **79 artigos migrados do Ghost** preservando as URLs originais.

## Identidade Visual Oficial

Aplicada em `src/styles/global.css` com base no `Media Kit / Identidade Visual cloudsquad.txt`:

- Laranja claro: `#ffa852`
- Laranja principal / links: `#ff8409`
- Âmbar escuro: `#b25c06`
- Textos: `#3f3f3f` (primário), `#595959` (secundário), `#7f7f7f` (muted/visitado)
- Tipografia: `Segoe UI` (Semibold para títulos, Semilight/Light para texto base)

## Estrutura

```text
├── .github/workflows/azure-static-web-apps.yml   # CI/CD Azure SWA Free
├── public/
│   ├── images/                                   # 153 imagens referenciadas (117 MB)
│   └── staticwebapp.config.json                  # Regras de cache, 404 e headers
├── scripts/
│   └── convert_ghost_to_astro.py                 # Conversor do dump SQL do Ghost
└── src/
    ├── components/Logo.astro                     # Logo vetorial oficial
    ├── content/
    │   ├── posts/                                # 79 artigos publicados (Markdown)
    │   └── podcast/                              # Episódios do podcast (Markdown + embed Spotify)
    ├── layouts/BaseLayout.astro
    ├── pages/
    │   ├── index.astro                           # Home (podcast + artigos + CTA Nas.io)
    │   ├── [slug].astro                          # Rotas originais dos artigos (SEO)
    │   ├── artigos/index.astro                   # Acervo com busca e filtro por tag
    │   ├── podcast/index.astro                   # Episódios com embed Spotify + link GitHub
    │   ├── sobre.astro
    │   └── 404.astro
    └── styles/global.css
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Como publicar um novo episódio de podcast

Crie um arquivo `.md` em `src/content/podcast/` (ex.: `ep-002-landing-zones.md`):

```markdown
---
episodeNumber: 2
title: "Título do episódio"
description: "Resumo curto do episódio."
pubDate: 2027-01-06
duration: "18:30"
spotifyEmbedUrl: "https://open.spotify.com/embed/episode/..."
githubUrl: "https://github.com/carlosdoliveira/..."
tags:
  - "Azure"
  - "Terraform"
---

Notas do episódio em Markdown...
```

Fez `git push origin main` → o GitHub Actions publica automaticamente no Azure Static Web Apps.

## Deploy no Azure Static Web Apps (Free)

1. Crie um repositório **público** no GitHub Free e faça push deste projeto.
2. No Azure Portal, crie um recurso **Static Web App** (plano **Free**).
3. Conecte ao repositório GitHub (`main`, `app_location: "/"`, `output_location: "dist"`).
4. Configure o domínio customizado `www.cloudsquad.com.br` (e apex `cloudsquad.com.br` se desejar).
5. **Lembrete:** substitua `https://nas.io` nos botões de CTA pelo link real da sua comunidade assim que ela estiver no ar.
