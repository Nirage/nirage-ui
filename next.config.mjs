import withBundleAnalyzer from "@next/bundle-analyzer"
import withPlugins from "next-compose-plugins"
import { env } from "./env.mjs"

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
 * @type {import('next').NextConfig}
 */
const config = withPlugins([[withBundleAnalyzer({ enabled: env.ANALYZE })]], {
  reactStrictMode: true,
  basePath,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  experimental: { instrumentationHook: true },
  rewrites() {
    return [
      { source: "/healthz", destination: "/api/health" },
      { source: "/api/healthz", destination: "/api/health" },
      { source: "/health", destination: "/api/health" },
      { source: "/ping", destination: "/api/health" },
    ]
  },
  output: "export",
})

export default config
