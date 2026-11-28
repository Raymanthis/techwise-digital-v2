import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))

/** The repository root (this file lives in `src/seed`). */
export const repoRoot = path.resolve(here, '..', '..')

/** Where the Phase 1 audit inputs live. Override with CONTENT_AUDIT_DIR. */
export function auditDir(): string {
  const raw = process.env.CONTENT_AUDIT_DIR?.trim()
  if (!raw) return path.join(repoRoot, '_local', 'content-audit')
  return path.isAbsolute(raw) ? raw : path.resolve(repoRoot, raw)
}

export const stockImageDir = path.join(repoRoot, 'public', 'images', 'styleguide')

/** A path for provenance notes: relative to the repo when inside it, otherwise absolute. */
export function displayPath(file: string): string {
  const rel = path.relative(repoRoot, file)
  return rel.startsWith('..') || path.isAbsolute(rel) ? file : rel.split(path.sep).join('/')
}
