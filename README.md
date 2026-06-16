# php-ci-docs

Documentation site for **[php-ci](https://github.com/himanshuramavat/php-ci)** — a
reusable Docker image for PHP CI/CD pipelines (PHP 8.1–8.4, Composer 2, PHPUnit and
TYPO3 testing tools).

Built with [Docusaurus v3](https://docusaurus.io/) (TypeScript, classic preset),
local search, Mermaid diagrams and a sitemap. Deployed to GitHub Pages.

- **GitHub Pages URL:** https://himanshuramavat.github.io/php-ci-docs/
- **Image (Docker Hub):** https://hub.docker.com/r/himanshuramavat/php-ci
- **Image (GHCR):** https://github.com/himanshuramavat/php-ci/pkgs/container/php-ci

## Prerequisites

- **Node.js ≥ 18** (LTS recommended) and **npm**.
- Git, and a GitHub repository with **Pages** enabled (source: *GitHub Actions*).

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server with hot reload (http://localhost:3000)
npm start
```

Most edits hot-reload instantly. Changes to `docusaurus.config.ts` require a
restart.

## Build

```bash
# Generate the static site into ./build
npm run build
```

## Local preview of the production build

```bash
# Serve the built ./build directory locally
npm run serve
```

This serves exactly what gets deployed, including the configured `baseUrl`.

## Type checking

```bash
npm run typecheck
```

## Deployment

### Automatic (recommended) — via GitHub Actions

Every push to `main` triggers `.github/workflows/deploy.yml`, which:

1. Installs dependencies with `npm ci`.
2. Builds the site with `npm run build`.
3. Uploads the `build/` output and deploys it with `actions/deploy-pages`.

**One-time setup:** in the repository, go to **Settings → Pages → Build and
deployment → Source** and select **GitHub Actions**.

### Manual — via `npm run deploy`

The classic Docusaurus deploy command pushes the built site to the `gh-pages`
branch (configured via `deploymentBranch` in `docusaurus.config.ts`):

```bash
# Using HTTPS
GIT_USER=<your-github-username> npm run deploy

# Using SSH
USE_SSH=true npm run deploy
```

If you use the manual `gh-pages` flow, set **Settings → Pages → Source** to
**Deploy from a branch → `gh-pages` / root**. Pick *either* the Actions flow *or*
the branch flow — not both.

## Project structure

```text
php-ci-docs/
├── blog/                  # Blog posts + authors/tags
├── docs/                  # Documentation (see sidebars.ts)
├── src/
│   ├── components/        # Homepage feature cards
│   ├── css/custom.css     # Theme
│   └── pages/index.tsx    # Homepage
├── static/                # Static assets (images, etc.)
├── .github/workflows/     # GitHub Pages deploy workflow
├── docusaurus.config.ts
├── sidebars.ts
└── package.json
```

## License

Documentation and site code are released under the **MIT License**, matching the
php-ci project.
