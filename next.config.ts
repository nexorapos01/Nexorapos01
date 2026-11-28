import type { NextConfig } from 'next'

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
const owner = process.env.GITHUB_REPOSITORY?.split('/')[0]
const isUserOrOrgSite = Boolean(repo && owner && repo.toLowerCase() === `${owner}.github.io`.toLowerCase())
const basePath = process.env.GITHUB_ACTIONS === 'true' && repo && !isUserOrOrgSite ? `/${repo}` : ''

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
