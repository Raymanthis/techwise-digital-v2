/**
 * Bunny Storage + CDN adapter for Payload's cloud-storage plugin.
 *
 * Every upload (the original and each generated size) lives at `<zone>/media/<filename>` and is served from
 * `${BUNNY_CDN_URL}/media/<filename>`. The prefix is `media/`, for the Media collection (the only upload collection;
 * site photos and PDFs are files in `public/`). The key is the bare filename after the prefix: Payload keeps filenames unique, the CDN URL
 * derives from the filename alone, and `scripts/bunny-upload.ts` mirrors the local stores to the same keys, so existing
 * rows need no migration.
 *
 * Server only. Never log the storage password.
 */
import { readFile } from 'fs/promises'

import type { Adapter } from '@payloadcms/plugin-cloud-storage/types'

export interface BunnyConfig {
  zone: string
  password: string
  host: string
  cdnURL: string
}

export type BunnyPrefix = 'media/'

const DEFAULT_HOST = 'storage.bunnycdn.com'
const NOT_CONFIGURED = 'Bunny storage is not configured (BUNNY_STORAGE_ZONE / BUNNY_STORAGE_PASSWORD)'

const trim = (value: string | undefined): string => (value ?? '').trim()

/**
 * Reads and normalises the env. The host loses any protocol and path (default storage.bunnycdn.com); the CDN
 * URL loses its trailing slash. Missing values become '' (never throws here).
 */
export function bunnyConfig(env: NodeJS.ProcessEnv = process.env): BunnyConfig {
  const rawHost = trim(env.BUNNY_STORAGE_HOST).replace(/^[a-z][a-z0-9+.-]*:\/\//i, '')
  return {
    zone: trim(env.BUNNY_STORAGE_ZONE),
    password: trim(env.BUNNY_STORAGE_PASSWORD),
    host: rawHost.split('/')[0] || DEFAULT_HOST,
    cdnURL: trim(env.BUNNY_CDN_URL).replace(/\/+$/, ''),
  }
}

/** Public URL of a stored file. Filenames have no slashes; the name is encoded as one path segment. */
export function bunnyFileURL(cdnURL: string, prefix: BunnyPrefix, filename: string): string {
  return `${cdnURL.replace(/\/+$/, '')}/${prefix}${encodeURIComponent(filename)}`
}

/** The storage API URL of an object key such as `media/x.jpg` (each segment encoded). */
export function bunnyObjectURL(config: Pick<BunnyConfig, 'host' | 'zone'>, key: string): string {
  const path = key.split('/').map(encodeURIComponent).join('/')
  return `https://${config.host}/${encodeURIComponent(config.zone)}/${path}`
}

const assertConfigured = (config: BunnyConfig): void => {
  if (!config.zone || !config.password) throw new Error(NOT_CONFIGURED)
}

/**
 * The cloud-storage adapter for one collection. `cdnURL` builds the public URLs; the storage credentials are only
 * needed when a file is uploaded or deleted (in the admin), so a missing password fails there with a clear message.
 */
export const bunnyAdapter =
  (prefix: BunnyPrefix, config: BunnyConfig = bunnyConfig()): Adapter =>
  () => ({
    name: 'bunny',
    handleUpload: async ({ file }) => {
      assertConfigured(config)
      const key = `${prefix}${file.filename}`
      const body =
        file.buffer && file.buffer.length > 0
          ? file.buffer
          : file.tempFilePath
            ? await readFile(file.tempFilePath)
            : file.buffer

      const response = await fetch(bunnyObjectURL(config, key), {
        method: 'PUT',
        headers: {
          AccessKey: config.password,
          'Content-Type': file.mimeType || 'application/octet-stream',
        },
        body: new Uint8Array(body),
      })
      if (!response.ok) throw new Error(`Bunny upload failed (${response.status}) for ${key}`)
    },
    handleDelete: async ({ filename }) => {
      assertConfigured(config)
      const key = `${prefix}${filename}`
      const response = await fetch(bunnyObjectURL(config, key), {
        method: 'DELETE',
        headers: { AccessKey: config.password },
      })
      if (response.status !== 404 && !response.ok) {
        throw new Error(`Bunny delete failed (${response.status}) for ${key}`)
      }
    },
    generateURL: ({ filename }) => bunnyFileURL(config.cdnURL, prefix, filename),
    // Only used if Payload's own file route is asked for a file (doc URLs point straight at the CDN).
    staticHandler: async (_req, { params: { filename } }) => {
      const upstream = await fetch(bunnyFileURL(config.cdnURL, prefix, filename))
      const headers = new Headers()
      const contentType = upstream.headers.get('content-type')
      if (contentType) headers.set('Content-Type', contentType)
      const contentLength = upstream.headers.get('content-length')
      if (contentLength) headers.set('Content-Length', contentLength)
      headers.set('Cache-Control', 'public, max-age=2592000')
      return new Response(upstream.body, { status: upstream.status, headers })
    },
  })
