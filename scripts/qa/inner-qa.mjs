// Inner-page QA for the lanes (pattern kit, design direction §8–§9). Usage:
//   [LINKS_UNDER=/platforms] node scripts/qa/inner-qa.mjs <baseUrl> <path...>
// Per path at 1440×900 and 390×844 (reduced motion, consent preset, ?preloader=off): status 200, one <h1>, no horizontal
// overflow, axe 0 serious/critical, footer ends "Powered by Raymanthis" linked, no stand-in text, no photo fallback,
// first section heading above the fold (1440), surface rhythm (no two neighbouring bands on one surface, no two dark
// bands touching), at most one card-grid section (a grouped directory's per-group grids count once; the ink case-study pair is not a grid), every internal link resolves (1440), no console errors.
import { createRequire } from 'node:module'
const require = createRequire(new URL('../../package.json', import.meta.url))
const { chromium } = require('@playwright/test')
const { AxeBuilder } = require('@axe-core/playwright')
const [base, ...paths] = process.argv.slice(2)
const CONSENT = JSON.stringify({ necessary: true, analytics: false, media: false, marketing: false, at: '2026-11-28T12:00:00.000Z' })
const out = []
let fails = 0
const check = (n, ok, d = '') => { if (!ok) fails++; out.push(`${ok ? 'PASS' : 'FAIL'}  ${n}${d ? ` — ${d}` : ''}`) }
const browser = await chromium.launch()
const checked = new Map()
for (const p of paths) {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
    await ctx.addInitScript((c) => localStorage.setItem('tw-consent', c), CONSENT)
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    const res = await page.goto(`${base}${p}${p.includes('?') ? '&' : '?'}preloader=off`, { waitUntil: 'networkidle', timeout: 180000 })
    await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.setAttribute('data-shown', '')))
    await page.waitForTimeout(500)
    const n = `${p} ${w}`
    check(`${n}: 200`, res.status() === 200, String(res.status()))
    const h1 = await page.locator('h1').count()
    check(`${n}: one <h1>`, h1 === 1, String(h1))
    const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
    check(`${n}: no horizontal overflow`, ov.sw <= ov.cw, `${ov.sw}/${ov.cw}`)
    const text = (await page.locator('body').innerText()).toLowerCase()
    const bad = ['sample', 'placeholder', 'lorem', 'example.com', 'to be supplied', '{', '[…]'].filter((x) => text.includes(x))
    check(`${n}: no stand-in text`, !bad.length, bad.join(', '))
    check(`${n}: no photo fallback`, (await page.locator('[data-photo-fallback]').count()) === 0)
    const last = await page.evaluate(() => { const q = [...document.querySelectorAll('footer p')].pop(); return { t: q?.textContent?.trim(), h: q?.querySelector('a')?.href } })
    check(`${n}: footer credit`, /Powered by Raymanthis$/.test(last.t ?? '') && /raymanthis/.test(last.h ?? ''), last.t)
    const bands = await page.evaluate(() => [...document.querySelectorAll('main > section')].map((s) => { const m = s.className.match(/surface-(paper|white|ink|photo)/); return m ? m[1] : s.classList.contains('page-head') ? 'ink' : '?' }))
    const dark = (s) => s === 'ink' || s === 'photo'
    const clash = bands.map((s, i) => (i && (s === bands[i - 1] || (dark(s) && dark(bands[i - 1]))) ? `${i}:${bands[i - 1]}→${s}` : null)).filter(Boolean)
    check(`${n}: surface rhythm`, !clash.length, `${bands.join(' ')}${clash.length ? ` | clash ${clash.join(', ')}` : ''}`)
    const grids = await page.evaluate(() => [...document.querySelectorAll('main ul, main ol, main div')].filter((el) => [...el.children].filter((c) => c.matches('.card, li:has(> .card), li:has(> article.card), div:has(> article.card)')).length >= 2).filter((el) => !el.querySelector(':scope > .card--ink, :scope > * > .card--ink')).filter((el) => !el.parentElement?.closest('[data-card-grid]') && (el.setAttribute('data-card-grid', ''), true)).map((el) => { let s = el.closest('section'); while (s?.parentElement?.closest('section')) s = s.parentElement.closest('section'); return s }).filter((sec, i, all) => all.indexOf(sec) === i).length)
    check(`${n}: at most one card grid`, grids <= 1, String(grids))
    if (w === 1440) {
      const fold = await page.evaluate(() => { const h = document.querySelector('main > section:nth-of-type(2) h2'); const r = h?.getBoundingClientRect(); return r ? Math.round(r.bottom) : null })
      check(`${n}: first section heading above the fold`, fold !== null && fold <= 900, String(fold))
      const only = process.env.LINKS_UNDER // e.g. LINKS_UNDER=/platforms checks only links into that section
      const links = (await page.evaluate(() => [...new Set([...document.querySelectorAll('main a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0]).filter(Boolean))])).filter((l) => !only || l.startsWith(only))
      const broken = []
      for (const l of links) {
        if (!checked.has(l)) { const r = await page.request.get(base + l, { maxRedirects: 3 }).catch(() => null); checked.set(l, r ? r.status() : 0) }
        if (checked.get(l) >= 400 || checked.get(l) === 0) broken.push(`${l} ${checked.get(l)}`)
      }
      check(`${n}: internal links resolve`, !broken.length, broken.join(', '))
    }
    const axe = await new AxeBuilder({ page }).exclude('iframe').analyze()
    const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    check(`${n}: axe 0 serious/critical`, !serious.length, serious.map((v) => `${v.id}(${v.nodes.length})`).join(', '))
    check(`${n}: no console errors`, !errors.length, errors.slice(0, 2).join(' | '))
    await ctx.close()
  }
}
await browser.close()
console.log(out.join('\n'))
console.log(fails ? `\n${fails} FAILED` : '\nALL PASS')
process.exit(fails ? 1 : 0)
