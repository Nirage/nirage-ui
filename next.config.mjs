import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js"

const isGitHubPages = process.env.GITHUB_PAGES === "true"
const repository = process.env.GITHUB_REPOSITORY
if (isGitHubPages && !repository) {
  throw new Error("GITHUB_REPOSITORY is required for a GitHub Pages build")
}
const [owner, repositoryName] = (repository ?? "").split("/")
const basePath =
  process.env.PAGES_BASE_PATH ??
  (isGitHubPages && repositoryName.toLowerCase() !== `${owner.toLowerCase()}.github.io` ? `/${repositoryName}` : "")

/**
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
export default function config(phase) {
  return {
    reactStrictMode: true,
    basePath,
    logging: {
      fetches: {
        fullUrl: true,
      },
    },
    output: "export",
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
    ...(phase === PHASE_DEVELOPMENT_SERVER && {
      rewrites() {
        return [
          { source: "/healthz", destination: "/api/health" },
          { source: "/api/healthz", destination: "/api/health" },
          { source: "/health", destination: "/api/health" },
          { source: "/ping", destination: "/api/health" },
        ]
      },
    }),
  }
}
