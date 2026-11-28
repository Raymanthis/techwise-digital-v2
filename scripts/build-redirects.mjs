// Builds src/redirects.json from the audit's redirects.csv, plus two fixed rules.
// Run with: pnpm redirects   (CONTENT_AUDIT_DIR overrides the input folder)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const auditDir = process.env.CONTENT_AUDIT_DIR
  ? path.resolve(root, process.env.CONTENT_AUDIT_DIR)
  : path.join(root, '_local', 'content-audit')
const csvPath = path.join(auditDir, 'redirects.csv')
const outPath = path.join(root, 'src', 'redirects.json')

/** Quote-aware CSV reader returning an array of objects keyed by the header row. */
function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (ch === '"') quoted = false
      else field += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') {
      row.push(field)
      field = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(field)
      field = ''
      if (row.some((cell) => cell.length > 0)) rows.push(row)
      row = []
    } else field += ch
  }
  row.push(field)
  if (row.some((cell) => cell.length > 0)) rows.push(row)
  const [header, ...body] = rows
  return body.map((cells) => Object.fromEntries(header.map((name, i) => [name.trim(), (cells[i] ?? '').trim()])))
}

if (!fs.existsSync(csvPath)) {
  console.error(`build-redirects: ${csvPath} not found`)
  process.exit(1)
}

const fixed = [
  { from: '/team', to: '/about#team' },
  { from: '/index.html', to: '/' },
]

const byFrom = new Map()
for (const row of parseCsv(fs.readFileSync(csvPath, 'utf8'))) {
  const line = `${csvPath}: ${JSON.stringify(row)}`
  if (Number(row.status) !== 301) continue // 200 rows are "stay as they are", not redirects
  if (!row.from?.startsWith('/') || !row.to?.startsWith('/')) {
    console.error(`build-redirects: from and to must start with "/" (${line})`)
    process.exit(1)
  }
  if (row.from === row.to) continue
  byFrom.set(row.from, row.to)
}
for (const rule of fixed) byFrom.set(rule.from, rule.to)

const redirects = [...byFrom.entries()]
  .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  .map(([from, to]) => ({ from, to, status: 301 }))

fs.writeFileSync(outPath, `${JSON.stringify(redirects, null, 2)}\n`)
console.log(`build-redirects: wrote ${redirects.length} redirects to ${path.relative(root, outPath)}`)
