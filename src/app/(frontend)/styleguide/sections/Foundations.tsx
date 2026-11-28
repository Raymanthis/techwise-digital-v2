import {
  ArrowUpRight, BarChart3, Bot, BookOpen, Briefcase, Building2, Calendar, Check, ChevronRight, Cloud, Code2, Cog, Database, FileText, GraduationCap, Headphones,
  LayoutGrid, Lock, Mail, MapPin, MessageSquare, MonitorSmartphone, Network, PenTool, Phone, Search, Server, ShieldCheck, Sparkles, Users, Workflow, Wrench,
} from 'lucide-react'

import { Logo, LogoMark } from '@/components/brand/Logo'
import contrast from '@/styles/contrast.json'
import tokens from '@/styles/tokens.json'

import credits from '../../../../../public/images/styleguide/credits.json'
import { img } from '../data'
import { SgSection, Spec } from '../Section'
import { ContrastTable } from '../Toolbar'

export function LogoSection() {
  return (
    <SgSection id="logo" n="01 · Brand" title="Logo and wordmark." lead={<>A new mark for TechWise. An ink square holds a <b className="text-ink-900 font-semibold">W drawn as one stroke</b>; its last upstroke is accent, so the W finishes as a rising tick. Read small, it is the reference’s dark chip holding a lime glyph — the same chip every button carries.</>}>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="surface-white grid place-items-center h-64"><Logo size={44} /></div>
        <div className="surface-ink grid place-items-center h-64"><Logo size={44} tone="dark" /></div>
        <div className="grid place-items-center h-64" style={{ background: 'var(--accent)' }}><Logo size={44} /></div>
        <div className="surface-white grid place-items-center h-64"><Logo variant="stacked" size={48} /></div>
        <div className="surface-ink grid place-items-center h-64"><Logo variant="stacked" size={48} tone="dark" /></div>
        <div className="surface-white flex items-end justify-center gap-6 h-64 pb-16">
          {[96, 56, 32, 20].map((s) => (
            <span key={s} className="grid justify-items-center gap-2">
              <LogoMark size={s} />
              <span className="caps-micro muted">{s}px</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-3 text-[15px]">
        <Spec label="Construction"><p>40-unit grid. Stroke 3.6, square ends, miter joins. Corner radius 2.</p></Spec>
        <Spec label="Wordmark"><p>Funnel Display: “TechWise” 620, “Digital” 420 in the muted tone. Tracking −0.025em.</p></Spec>
        <Spec label="Clear space and minimum"><p>Half the mark on every side. Mark never below 20 px; the wordmark never below 120 px wide.</p></Spec>
      </div>
    </SgSection>
  )
}

const ROLE: Record<string, string> = {
  'ink-950': 'Utility bar, footer base',
  'ink-900': 'Dark bands, text, chips',
  'ink-800': 'Dark fields, panels',
  'ink-700': 'Chips and toggles on dark',
  'ink-600': 'Scrollbar thumb, borders on dark',
  'ink-500': 'Muted text on light',
  'paper-50': 'Raised paper',
  'paper-100': 'Page (default surface)',
  'paper-200': 'Shaded paper, tracks',
  line: 'Hairlines on light',
  'line-strong': 'Field borders',
  'on-dark': 'Text on dark',
  'on-dark-muted': 'Muted text on dark',
  'line-dark': 'Hairlines on dark',
  accent: 'Fills only: buttons, open toggles, tiles',
  'accent-deep': 'Accent hover',
  'accent-ink': 'Accent as text on light',
  'on-accent': 'Text on accent',
}

export function ColourSection() {
  const keys = Object.keys(tokens.palettes.volt).filter((k) => k !== 'label' && k !== 'note')
  return (
    <SgSection id="colour" n="02 · Colour" title="Colour, by role." tone="white" lead={<>The reference’s logic: olive-black bands, warm paper, and lime as a <b className="text-ink-900 font-semibold">fill on about 3% of any screen</b> — never body text on a light surface. Switch palettes with the panel bottom-right; every pair below is gated at build time.</>}>
      <div className="grid gap-x-4 gap-y-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {keys.map((k) => (
          <div key={k}>
            <div className="h-24 rounded-xs" style={{ background: `var(--${k})`, boxShadow: 'inset 0 0 0 1px var(--line)' }} />
            <p className="mt-2 text-[14px] font-medium">{k}</p>
            <p className="text-[12px] muted leading-snug">{ROLE[k]}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="caps-micro muted mb-4">Proportion on a page</p>
          <div className="flex h-12 rounded-xs overflow-hidden" aria-hidden>
            <span style={{ flex: 46, background: 'var(--paper-100)', boxShadow: 'inset 0 0 0 1px var(--line)' }} />
            <span style={{ flex: 24, background: 'var(--ink-900)' }} />
            <span style={{ flex: 20, background: 'var(--color-white)', boxShadow: 'inset 0 0 0 1px var(--line)' }} />
            <span style={{ flex: 7, background: 'var(--ink-950)' }} />
            <span style={{ flex: 3, background: 'var(--accent)' }} />
          </div>
          <p className="mt-3 text-[14px] muted">Paper 46 · ink 24 · white 20 · ink-950 7 · accent 3</p>
          <p className="caps-micro muted mt-10 mb-4">Status</p>
          <div className="flex gap-3">
            <span className="tag" style={{ background: 'var(--color-alert-tint)', color: 'var(--color-alert)' }}>Error</span>
            <span className="tag" style={{ background: 'var(--color-ok-tint)', color: 'var(--color-ok)' }}>Sent</span>
          </div>
        </div>
        <div className="lg:col-span-7 overflow-x-auto scroll-thin">
          <ContrastTable rows={contrast} />
        </div>
      </div>
    </SgSection>
  )
}

const SCALE: [string, string, string][] = [
  ['display', '84 / 44', 'Microsoft technology that fits.'],
  ['h1', '64 / 38', 'Business Central, implemented properly.'],
  ['h2', '46 / 30', 'Two steps from spreadsheet to system.'],
  ['h3', '32 / 24', 'Microsoft 365 Support'],
  ['statement', '36 / 24', 'We have spent ten years helping Manchester businesses get more from Microsoft — without the jargon.'],
  ['h4', '22 / 19', 'What’s included'],
  ['lead', '19 / 17', 'Stop rekeying orders between systems. We connect the tools you already pay for, so the numbers match and the team gets its afternoons back.'],
  ['body', '16', 'Body copy is set in Funnel Sans at 16 px with a 1.6 line height. Sentences stay short and lead with the outcome, then the product: “stop rekeying orders between systems” before “Power Automate”.'],
  ['small', '14', 'Captions, hints and metadata. Prices and dates use tabular figures: £495 · 14 Jan 2027.'],
]

export function TypeSection() {
  return (
    <SgSection id="type" n="03 · Type" title="Funnel, tight and plain." lead={<>Headlines in <b className="text-ink-900 font-semibold">Funnel Display</b> at ~500 with −0.03em tracking, sentence case. Every label, nav item and button in tiny tracked capitals. Body in <b className="text-ink-900 font-semibold">Funnel Sans</b>. Try Mona Sans for headings with the switch.</>}>
      <div className="border-t hairline">
        {SCALE.map(([k, size, sample]) => (
          <div key={k} className="grid gap-4 md:grid-cols-12 py-7 border-b hairline items-baseline">
            <div className="md:col-span-2">
              <p className="text-[14px] font-medium">{k}</p>
              <p className="text-[12px] muted tabular-nums">{size} px</p>
            </div>
            <p className={`md:col-span-10 ${['display', 'h1', 'h2', 'h3', 'h4', 'statement'].includes(k) ? 'font-display' : ''} text-${k}`}>{sample}</p>
          </div>
        ))}
        <div className="grid gap-4 md:grid-cols-12 py-7 border-b hairline items-baseline">
          <div className="md:col-span-2">
            <p className="text-[14px] font-medium">label · micro</p>
            <p className="text-[12px] muted">12 / 11 px, +0.14em</p>
          </div>
          <div className="md:col-span-10 flex flex-wrap gap-x-10 gap-y-3 items-center">
            <span className="caps">Book a call</span>
            <span className="caps-micro">Next course · 14 Jan</span>
            <span className="eyebrow caps-micro">Our services</span>
          </div>
        </div>
      </div>
    </SgSection>
  )
}

export function LayoutSection() {
  return (
    <SgSection id="layout" n="04 · Layout" title="Grid and rhythm." tone="white" lead="1320 px container, 12 columns, 24 px gutters; side margins 20 px at 390. Sections breathe 72–128 px. Surfaces follow the reference: photo → paper → ink → paper → white, and two ink bands never touch. No drop shadows anywhere: depth is surface change and hairlines. Corners are 2 px.">
      <div className="grid grid-cols-12 gap-6 h-40" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="grid place-items-end pb-2" style={{ background: 'color-mix(in srgb, var(--accent) 22%, transparent)', boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--accent-ink) 30%, transparent)' }}>
            <span className="caps-micro muted mx-auto">{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-6 gap-2 h-20" aria-hidden>
        {[['Photo', 'var(--ink-800)'], ['Paper', 'var(--paper-100)'], ['Ink', 'var(--ink-900)'], ['Paper', 'var(--paper-100)'], ['White', 'var(--color-white)'], ['Ink 950', 'var(--ink-950)']].map(([l, c], i) => (
          <div key={i} className="grid place-items-center caps-micro" style={{ background: c, color: i === 0 || i === 2 || i === 5 ? 'var(--on-dark)' : 'var(--ink-900)', boxShadow: 'inset 0 0 0 1px var(--line)' }}>{l}</div>
        ))}
      </div>
    </SgSection>
  )
}

const ICONS = [
  ['Services', Wrench], ['Platforms', LayoutGrid], ['Industries', Building2], ['Training', GraduationCap], ['Cloud', Cloud], ['Server', Server], ['Data', Database], ['Code', Code2],
  ['AI', Sparkles], ['Assistant', Bot], ['Automation', Workflow], ['Network', Network], ['Security', ShieldCheck], ['Lock', Lock], ['Reports', BarChart3], ['Apps', MonitorSmartphone],
  ['Design', PenTool], ['Product', Briefcase], ['Support', Headphones], ['Settings', Cog], ['People', Users], ['Docs', FileText], ['Learn', BookOpen], ['Calendar', Calendar],
  ['Message', MessageSquare], ['Phone', Phone], ['Mail', Mail], ['Map', MapPin], ['Search', Search], ['Check', Check], ['Next', ChevronRight], ['External', ArrowUpRight],
] as const

export function IconSection() {
  return (
    <SgSection id="icons" n="05 · Icons" title="One pack: Lucide." lead="Lucide only (PRD §8), 1.75–2 px strokes, 16–20 px in UI. No Microsoft logos; platforms get an icon from the pack. In lists and cards an icon sits in the 28 px accent tile.">
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-px bg-[var(--line)] border hairline">
        {ICONS.map(([name, I]) => (
          <div key={name} className="surface-paper grid justify-items-center gap-2 py-6">
            <I size={20} strokeWidth={1.75} aria-hidden />
            <span className="text-[11px] muted">{name}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        {[Cloud, Workflow, BarChart3, ShieldCheck].map((I, i) => (
          <span key={i} className="icon-tile"><I aria-hidden /></span>
        ))}
        {[Sparkles, Database].map((I, i) => (
          <span key={i} className="icon-tile icon-tile--lg"><I aria-hidden /></span>
        ))}
        <span className="surface-ink p-3 inline-flex gap-3">
          {[Server, Lock].map((I, i) => (
            <span key={i} className="icon-tile"><I aria-hidden /></span>
          ))}
        </span>
      </div>
    </SgSection>
  )
}

export function ImagerySection() {
  return (
    <SgSection id="imagery" n="06 · Imagery" title="Olive grade." tone="white" lead={<>One treatment (PRD §8): natural colour, saturation 0.88, contrast 1.04, a 10% ink multiply veil. Heroes add the reference’s scrim. Square corners, no frames, no brand logos or Microsoft UI. Every photo carries credit, licence and source.</>}>
      <div className="grid gap-4 md:grid-cols-2">
        <figure>
          <div className="photo photo--raw aspect-[3/2]"><img src={img('team-meeting')} alt="A team mapping a process on sticky notes on a glass wall" /></div>
          <figcaption className="caps-micro muted mt-3">Original</figcaption>
        </figure>
        <figure>
          <div className="photo aspect-[3/2]"><img src={img('team-meeting')} alt="" /></div>
          <figcaption className="caps-micro muted mt-3">Olive grade</figcaption>
        </figure>
      </div>
      <div className="mt-4 grid gap-4 grid-cols-2 md:grid-cols-4">
        {['engineer', 'training', 'dashboard', 'manchester', 'portrait-1', 'portrait-2', 'portrait-3', 'portrait-4'].map((s) => (
          <div key={s} className={`photo ${s.startsWith('portrait') ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}><img src={img(s)} alt="" /></div>
        ))}
      </div>
      <details className="mt-8 group">
        <summary className="action-link cursor-pointer list-none"><span>Credits ({credits.length} images)</span></summary>
        <ul className="mt-4 grid gap-1 text-[13px] muted md:columns-2">
          {credits.map((c: { slot: string; author: string; source: string; licence: string; pageUrl: string }) => (
            <li key={c.slot}>
              <b className="text-ink-900 font-medium">{c.slot}</b> — {c.author}, {c.source} ({c.licence}) · <a className="prose-link" href={c.pageUrl}>source</a>
            </li>
          ))}
        </ul>
      </details>
    </SgSection>
  )
}
