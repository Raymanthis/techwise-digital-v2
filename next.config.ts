import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

// Production media comes from the Bunny pull zone (`/media/**`); dev keeps serving uploads from disk.
const mediaCDN =
  process.env.NODE_ENV === 'production' ? (process.env.BUNNY_CDN_URL ?? '').trim().replace(/\/+$/, '') : ''
// Staging stays out of search engines (the Bunny edge sends the same header).
const staging = (process.env.SITE_MODE ?? '').trim().toLowerCase() === 'staging'

const nextConfig: NextConfig = {
  // The leak test starts extra servers with their own build folders so they never touch the owner's .next.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Self-contained server build for the Docker image.
  output: 'standalone',
  images: {
    localPatterns: [{ pathname: '/api/media/file/**' }],
    remotePatterns: mediaCDN ? [new URL('/media/**', mediaCDN)] : [],
  },
  headers: async () =>
    staging ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] : [],
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
