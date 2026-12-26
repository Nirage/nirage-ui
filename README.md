# Nirage English

A simple landing page for a collection of English-learning apps. Choose an app from the home page to open it on its own subdomain:

- [Wordle](https://wordle.nirage.co.uk) — a quick five-letter word game.
- [Sentence](https://sentence.nirage.co.uk) — English practice through sentences.
- [Vocabulary](https://vocabulary.nirage.co.uk) — explore and grow your vocabulary.

The landing page uses a warm paper background, muted sage accents, and editorial serif headings. Its visual direction takes inspiration from the [Wordle repository](https://github.com/Nirage/wordle).

## Development

The project uses Next.js, TypeScript, and Tailwind CSS. Use Node.js `20.11.1` (see `.github/nodejs.version`) and Yarn:

```bash
yarn install --frozen-lockfile
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## Checks

```bash
yarn lint
yarn prettier
yarn test
yarn e2e:headless
```

GitHub Actions runs project checks and Playwright tests. The landing-page test verifies that all three app links point to their expected subdomains.

## Deployment

The site is statically exported to `out/` and deployed to GitHub Pages by [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) on pushes to `main`. You can also start a deployment manually from the GitHub Actions tab.

In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow uses the base path reported by GitHub Pages so the export works at a repository URL or at a custom domain configured in the Pages settings.
