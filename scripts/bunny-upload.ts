/**
 * Mirrors the CMS uploads to the Bunny edge storage zone:
 *
 *   media/*  →  <zone>/media/*   (the original and every generated size; served at ${BUNNY_CDN_URL}/media/…)
 *
 *   pnpm bunny:upload             upload what is new or changed
 *   pnpm bunny:upload --dry-run   list what would be uploaded, upload nothing
 *
 * Idempotent: each remote folder is listed once and a file whose SHA-256 already matches the stored object's
 * checksum is skipped. Uploads send Bunny's `Checksum` header, so the zone rejects a corrupted transfer.
 * Reads BUNNY_STORAGE_ZONE, BUNNY_STORAGE_PASSWORD and BUNNY_STORAGE_HOST from the environment or `.env`, falling
 * back to the same names prefixed PROD_ (so a local `.env` can hold the production zone beside a dev one).
 * Never prints the password. Node 22+ (`--experimental-strip-types`), no dependencies.
 */
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

type Mapping = { local: string; remote: string; recursive: boolean }
type RemoteObject = { ObjectName: string; Length: number; Checksum?: string | null; IsDirectory: boolean }
type Job = { file: string; key: string; size: number }

const MAPPINGS: Mapping[] = [
  { local: 'media', remote: 'media', recursive: false },
]
const CONCURRENCY = 8
const SKIP = new Set(['.gitkeep', '.DS_Store'])
const TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt',
  '.pdf': 'application/pdf',
}

const root = process.cwd()
const dryRun = process.argv.includes('--dry-run')

if (existsSync(path.join(root, '.env'))) process.loadEnvFile(path.join(root, '.env'))

const env = (name: string) => (process.env[name] ?? '').trim() || (process.env[`PROD_${name}`] ?? '').trim()

const zone = env('BUNNY_STORAGE_ZONE')
const password = env('BUNNY_STORAGE_PASSWORD')
const host =
  env('BUNNY_STORAGE_HOST')
    .trim()
    .replace(/^[a-z][a-z0-9+.-]*:\/\//i, '')
    .split('/')[0] || 'storage.bunnycdn.com'

if (!zone || !password) {
  console.error('BUNNY_STORAGE_ZONE and BUNNY_STORAGE_PASSWORD must be set (in the environment or .env, or as PROD_BUNNY_STORAGE_ZONE / PROD_BUNNY_STORAGE_PASSWORD).')
  process.exit(1)
}

const encodeKey = (key: string) => key.split('/').map(encodeURIComponent).join('/')
const objectURL = (key: string) => `https://${host}/${encodeURIComponent(zone)}/${encodeKey(key)}`

async function walk(dir: string, recursive = true): Promise<string[]> {
  if (!existsSync(dir)) return []
  const entries = await readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) return recursive ? walk(full) : []
      return entry.isFile() && !SKIP.has(entry.name) ? [full] : []
    }),
  )
  return nested.flat()
}

/** Every stored object under `folder/` (recursively), keyed by its path relative to the zone. */
async function listRemote(folder: string, into = new Map<string, RemoteObject>()): Promise<Map<string, RemoteObject>> {
  const response = await fetch(`${objectURL(folder)}/`, {
    headers: { AccessKey: password, Accept: 'application/json' },
  })
  if (response.status === 404) return into
  if (!response.ok) throw new Error(`Listing ${folder}/ failed (${response.status})`)
  const objects = (await response.json()) as RemoteObject[]
  for (const object of objects) {
    const key = `${folder}/${object.ObjectName}`
    if (object.IsDirectory) await listRemote(key, into)
    else into.set(key, object)
  }
  return into
}

const sha256 = (buffer: Buffer) => createHash('sha256').update(buffer).digest('hex').toUpperCase()

async function upload(job: Job): Promise<void> {
  const body = await readFile(job.file)
  const response = await fetch(objectURL(job.key), {
    method: 'PUT',
    headers: {
      AccessKey: password,
      Checksum: sha256(body),
      'Content-Type': TYPES[path.extname(job.file).toLowerCase()] ?? 'application/octet-stream',
    },
    body: new Uint8Array(body),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
}

async function pool<T>(items: T[], size: number, run: (item: T) => Promise<void>): Promise<void> {
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await run(items[next++])
    }),
  )
}

const megabytes = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`

async function main(): Promise<void> {
  const started = Date.now()
  const jobs: Job[] = []
  let skipped = 0
  let skippedBytes = 0

  for (const mapping of MAPPINGS) {
    const localDir = path.join(root, mapping.local)
    const [files, remote] = await Promise.all([walk(localDir, mapping.recursive), listRemote(mapping.remote)])
    for (const file of files) {
      const key = `${mapping.remote}/${path.relative(localDir, file).split(path.sep).join('/')}`
      const { size } = await stat(file)
      const stored = remote.get(key)
      if (stored && stored.Length === size && stored.Checksum?.toUpperCase() === sha256(await readFile(file))) {
        skipped += 1
        skippedBytes += size
        continue
      }
      jobs.push({ file, key, size })
    }
    console.log(`${mapping.local}: ${files.length} files, ${remote.size} already in ${zone}/${mapping.remote}/`)
  }

  if (dryRun) {
    for (const job of jobs) console.log(`would upload ${job.key} (${megabytes(job.size)})`)
    console.log(`Dry run: ${jobs.length} to upload, ${skipped} unchanged.`)
    return
  }

  let uploaded = 0
  let uploadedBytes = 0
  const failures: string[] = []
  await pool(jobs, CONCURRENCY, async (job) => {
    try {
      await upload(job)
      uploaded += 1
      uploadedBytes += job.size
      if (uploaded % 25 === 0 || uploaded === jobs.length) console.log(`  uploaded ${uploaded}/${jobs.length}`)
    } catch (error) {
      failures.push(`${job.key}: ${(error as Error).message}`)
    }
  })

  const seconds = ((Date.now() - started) / 1000).toFixed(1)
  console.log(
    `Done in ${seconds}s: ${uploaded} uploaded (${megabytes(uploadedBytes)}), ${skipped} unchanged (${megabytes(skippedBytes)}), ${failures.length} failed.`,
  )
  if (failures.length) {
    for (const failure of failures) console.error(`  failed ${failure}`)
    process.exit(1)
  }
}

main().catch((error: unknown) => {
  console.error((error as Error).message)
  process.exit(1)
})
