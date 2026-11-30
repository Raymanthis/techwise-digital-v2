// Cross-page sequence audit (pattern-kit.md §3.3). Usage: node scripts/qa/seq-audit.mjs <baseUrl> <path...>
// Classifies each `main > section` by the pattern kit's classes (design direction §9), then prints every page's
// sequence with surfaces, the pattern × page count per site section, and flags: shared first three patterns within a
// section, patterns on > 60 % of a section's pages (frame patterns PH, FQ, EQ, CB excepted), neighbouring bands with
// the same pattern or surface, pages without a signature.
import { createRequire } from 'node:module'
const require = createRequire(new URL('../../package.json', import.meta.url))
const { chromium } = require('@playwright/test')
const [base, ...paths] = process.argv.slice(2)
const SIGNATURES = new Set(['HH', 'VR', 'FS:band', 'FM', 'XS', 'GT', 'CG:grouped', 'SA', 'DT', 'TT'])
const FRAME = new Set(['PH', 'FQ', 'EQ', 'CB'])
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const rows = []
for (const p of paths) {
  await page.goto(`${base}${p}?preloader=off`, { waitUntil: 'networkidle', timeout: 180000 })
  const seq = await page.$$eval('main > section', (els) =>
    els.map((s) => {
      const has = (q) => Boolean(s.querySelector(q))
      const surface = (s.className.match(/surface-(paper|white|ink|photo)/) || [, s.classList.contains('page-head') ? 'ink' : '?'])[1]
      let code = '??'
      if (s.classList.contains('page-head')) code = 'PH'
      else if (s.hasAttribute('data-hero')) code = 'HH'
      else if (has('.enquiry-card')) code = 'EQ'
      else if (has('.faq-answer')) code = 'FQ'
      else if (has('.cmd-list')) code = 'VR'
      else if (has('.fs-track')) code = 'FS:band'
      else if (has('.fs-card')) code = 'FS:panel'
      else if (has('.fam-members')) code = 'FM'
      else if (has('.scn-list')) code = 'XS:ledger'
      else if (has('.scn-tabs')) code = 'XS:switch'
      else if (has('.cn-list')) code = 'CN:rows'
      else if (has('.cn-box')) code = 'CN:boxed'
      else if (has('.gt-groups')) code = 'GT'
      else if (has('.need-filter') || has('#need-filter-label')) code = 'CG:grouped'
      else if (has('.tiers, .tier-card')) code = 'TT'
      else if (has('.answer-list')) code = 'PR:answer'
      else if (has('.problem-list')) code = 'PR:link'
      else if (has('.sign-list')) code = 'SG:rows'
      else if (has('.sign-row')) code = 'SG:grid'
      else if (has('.step-track')) code = 'DT'
      else if (has('.acc-row')) code = 'SA'
      else if (has('.rel-list')) code = 'RC:list'
      else if (has('.card--ink')) code = 'PB'
      else if (has('.index-row')) code = 'IX'
      else if (has('[data-engagement]')) code = 'CG:options'
      else if (has('.card')) code = 'CG'
      else if (has('ol.grid > li.border-t')) code = 'RG'
      else if (has('.icon-tile') && has('ol')) code = 'SR'
      else if (has('.text-statement')) code = 'ST'
      else if (has('.btn') && has('h2.text-h1')) code = 'CB'
      else if (has('.photo') && has('.btn')) code = 'FS:photo'
      return `${code}/${surface}`
    }),
  )
  rows.push({ p, section: '/' + (p.split('/')[1] || ''), seq })
}
await browser.close()
const base0 = (x) => x.split('/')[0]
const codeOf = (x) => base0(x).split(':')[0]
const flags = []
for (const r of rows) {
  console.log(`${r.p.padEnd(48)} ${r.seq.join(' · ')}`)
  r.seq.forEach((x, i) => {
    if (!i) return
    const [a, sa] = r.seq[i - 1].split('/'), [b, sb] = x.split('/')
    if (codeOf(a) === codeOf(b)) flags.push(`${r.p}: neighbours share pattern ${codeOf(b)} (#${i}–${i + 1})`)
    if (sa === sb || (['ink', 'photo'].includes(sa) && ['ink', 'photo'].includes(sb))) flags.push(`${r.p}: neighbours share/clash surface ${sa}→${sb} (#${i}–${i + 1})`)
  })
  if (!r.seq.some((x) => SIGNATURES.has(base0(x)) || SIGNATURES.has(codeOf(x)))) flags.push(`${r.p}: no signature`)
}
const sections = [...new Set(rows.map((r) => r.section))]
for (const s of sections) {
  const pages = rows.filter((r) => r.section === s)
  console.log(`\n${s} — ${pages.length} pages`)
  const count = new Map()
  pages.forEach((r) => new Set(r.seq.map(base0)).forEach((c) => count.set(c, [...(count.get(c) ?? []), r.p])))
  ;[...count.entries()].sort((a, b) => b[1].length - a[1].length).forEach(([c, ps]) => {
    const share = ps.length / pages.length
    console.log(`  ${c.padEnd(12)} ${String(ps.length).padStart(2)}  ${Math.round(share * 100)}%`)
    if (pages.length >= 3 && share > 0.6 && !FRAME.has(codeOf(c))) flags.push(`${s}: ${c} on ${ps.length}/${pages.length} pages`)
  })
  const firsts = new Map()
  pages.forEach((r) => { const k = r.seq.slice(0, 3).map(base0).join(' · '); firsts.set(k, [...(firsts.get(k) ?? []), r.p]) })
  firsts.forEach((ps, k) => ps.length > 1 && flags.push(`${s}: ${ps.length} pages open ${k}: ${ps.join(', ')}`))
}
console.log(flags.length ? `\nFLAGS (${flags.length})\n- ${flags.join('\n- ')}` : '\nNo flags.')
process.exit(flags.length ? 1 : 0)
