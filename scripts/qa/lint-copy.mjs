// pnpm lint:copy
// Scans the copy in src/seed/data (string literals in .ts files, every line of .md files) for the PRD's banned
// words and a short list of US spellings. Prints file:line and exits 1 when it finds any.
// Add `lint-copy:ignore` anywhere on a line to skip that line.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const dataDir = path.join(root, 'src', 'seed', 'data')

const BANNED = [
  /\bcutting[- ]edge\b/i,
  /\brevolutioni[sz]\w*/i,
  /\bleverag\w*/i,
  /\bsynerg\w*/i,
  /\bworld[- ]class\b/i,
  /\bseamless\w*/i,
  /\bunlock\w*/i,
  /\bgame[- ]changer\w*/i,
  /\bnext[- ]gen\w*/i,
]

const US = [
  [/\b(?:organi|optimi|analy|customi|standardi|prioriti|summari|recogni|reali|minimi|maximi|authori|categori|centrali|finali|personali|utili|moderni|digiti|synchroni|emphasi|speciali|visuali|normali|locali|mobili|capitali)z(?:e|es|ed|ing|ation|ations|er|ers)\b/i, 'use the -ise spelling'],
  [/\b(?:color|colors|colored|coloring)\b/i, 'colour'],
  [/\bcenter(?:s|ed)?\b/i, 'centre'],
  [/\b(?:behavior|favorite|honor|neighbor|flavor|humor|labor)s?\b/i, 'use the -our spelling'],
  [/\b(?:enrollment|fulfill|catalog|gray|defense|offense)s?\b/i, 'use the UK spelling'],
  [/\blicenses?\b/i, 'licence (noun)'],
  [/\bprograms?\b/i, 'programme, unless it is the Microsoft AI Cloud Partner Program'],
]

const PROGRAM_NAME = /Microsoft AI Cloud Partner Program/g

function walk(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (/\.(ts|md)$/.test(entry.name)) out.push(full)
  }
  return out
}

/** The string literals on one line of TypeScript (single, double or backtick quotes). */
function literals(line) {
  const found = []
  const pattern = /'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g
  for (let m = pattern.exec(line); m; m = pattern.exec(line)) found.push(m[1] ?? m[2] ?? m[3] ?? '')
  return found
}

const findings = []
for (const file of walk(dataDir)) {
  const isMd = file.endsWith('.md')
  const lines = fs.readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, index) => {
    if (line.includes('lint-copy:ignore')) return
    const texts = isMd ? [line] : literals(line)
    for (const raw of texts) {
      const text = raw.replace(PROGRAM_NAME, '')
      for (const re of BANNED) {
        const m = re.exec(text)
        if (m) findings.push(`${path.relative(root, file)}:${index + 1}  banned word "${m[0]}"`)
      }
      for (const [re, hint] of US) {
        const m = re.exec(text)
        if (m) findings.push(`${path.relative(root, file)}:${index + 1}  US spelling "${m[0]}" (${hint})`)
      }
    }
  })
}

if (findings.length) {
  console.error(findings.join('\n'))
  console.error(`\nlint:copy found ${findings.length} problem(s).`)
  process.exit(1)
}
console.log('lint:copy: no banned words or US spellings in src/seed/data')
