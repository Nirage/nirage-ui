# Nirage English

A simple landing page for a collection of English-learning apps. Choose an app from the home page to open it on its own subdomain:

- [Wordle](https://wordle.nirage.co.uk) — a quick five-letter word game.
- [Sentence](https://sentence.nirage.co.uk) — English practice through sentences.
- [Vocabulary](https://vocabulary.nirage.co.uk) — explore and grow your vocabulary.

The landing page uses a warm paper background, muted sage accents, and editorial serif headings. Its visual direction takes inspiration from the [Wordle repository](https://github.com/Nirage/wordle).

## Development

The project uses Next.js 16, React 19, TypeScript, and Tailwind CSS 4 with Turbopack. Use Node.js 22 and npm:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## Checks

```bash
npm run lint
npm run build
npx playwright install
npm run e2e:headless
```

GitHub Actions runs project checks and Playwright tests. The landing-page test verifies that all three app links point to their expected subdomains.

## Deployment

For Cloudflare Pages, use `npm run build` as the build command and `out` as the output directory, with Node.js 22.

The site is statically exported to `out/` and deployed to GitHub Pages by [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) on pushes to `main`. You can also start a deployment manually from the GitHub Actions tab.

In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow uses the base path reported by GitHub Pages so the export works at a repository URL or at a custom domain configured in the Pages settings.
