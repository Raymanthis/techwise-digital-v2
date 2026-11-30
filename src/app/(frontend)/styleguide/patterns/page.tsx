import { Award, Clock, Gauge, LifeBuoy, Search, ShieldCheck, Star, Wrench } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Band } from '@/components/page/Band'
import { Breadcrumb } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { ArticleCard, CaseStudyCard, TestimonialCard } from '@/components/patterns/Cards'
import { CommandRows } from '@/components/patterns/CommandRows'
import { ComplianceNotes } from '@/components/patterns/ComplianceNotes'
import { DeliveryTrack } from '@/components/patterns/DeliveryTrack'
import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { FamilyChip, FamilyMap } from '@/components/patterns/FamilyMap'
import { FaqList } from '@/components/patterns/FaqList'
import { FirstStep } from '@/components/patterns/FirstStep'
import { GroupTiles } from '@/components/patterns/GroupTiles'
import { IndexColumns } from '@/components/patterns/IndexColumns'
import { OptionCards } from '@/components/patterns/OptionCards'
import { AnswerList, ProblemList } from '@/components/patterns/ProblemList'
import { RelatedList } from '@/components/patterns/RelatedList'
import { RuledGrid } from '@/components/patterns/RuledGrid'
import { Scenarios } from '@/components/patterns/Scenarios'
import { SectionHead } from '@/components/patterns/SectionHead'
import { ServiceGrid } from '@/components/patterns/ServiceGrid'
import { SignList } from '@/components/patterns/SignList'
import { StatementBand } from '@/components/patterns/StatementBand'
import { StepsRow } from '@/components/patterns/StepsRow'
import { StickySplit, stickySplitGrid } from '@/components/patterns/StickySplit'
import { TiersTable } from '@/components/patterns/TiersTable'
import { ActionLink, ButtonLink } from '@/components/ui/Button'
import { AccordionWithMedia, Rail } from '@/components/ui/interactive'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { Picture } from '@/components/ui/Picture'
import { CtaBandBlock } from '@/blocks/render/CtaBand'
import { FamilyCardsBlock } from '@/blocks/render/FamilyCards'
import { ProblemRowsBlock } from '@/blocks/render/ProblemRows'
import { ProofStripBlock } from '@/blocks/render/ProofStrip'
import { UpcomingSessionsBlock } from '@/blocks/render/UpcomingSessions'
import { getIndustryBySlug, getPlatformBySlug, getServiceBySlug, listArticles, listCaseStudies, listTestimonials } from '@/lib/cms'
import { caseCard } from '@/lib/view/case-study'
import { fill, label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { dayMonthYear } from '@/lib/view/format'
import { toImage } from '@/lib/view/image'
import { OPTIONS, optionLabel } from '@/lib/view/options'
import { siteCopy, siteFacts, siteHowWeWork, siteIndustries, sitePage, sitePlatforms, siteServices } from '@/lib/view/site'
import { tierRows } from '@/lib/view/tiers'
import type { Course, Faq, Industry, Platform, Service, SupportTier } from '@/payload-types'

import { PatternBar } from './PatternBar'

export const metadata: Metadata = {
  title: 'Pattern kit',
  robots: { index: false, follow: false },
}

const docs = <T extends { id: number }>(values: (number | T)[] | null | undefined): T[] => (values ?? []).filter((v): v is T => typeof v === 'object' && v !== null)
const parentId = (p: Platform) => (typeof p.parent === 'object' && p.parent ? p.parent.id : (p.parent ?? null))

/** One preview: the label strip, then the pattern in its own band. */
function P({ bar, children }: { bar: Parameters<typeof PatternBar>[0]; children: ReactNode }) {
  return (
    <>
      <PatternBar {...bar} />
      {children}
    </>
  )
}

/**
 * Every pattern of the kit × its variants, drawn by the shared components with content from the CMS (design
 * direction §9). Internal: not indexed, not linked from the site. Home's photo hero (HH) is shown in a frame, because
 * a photo hero on this page would lay the header over it.
 */
export default async function PatternKitPage() {
  const [copy, facts, services, platforms, industries, hww, home, sdi, m365s, powerBi, m365, pp, finance, healthcare, studies, testimonials, articles] = await Promise.all([
    siteCopy(),
    siteFacts(),
    siteServices(),
    sitePlatforms(),
    siteIndustries(),
    siteHowWeWork(),
    sitePage('/'),
    getServiceBySlug('software-development-integrations'),
    getServiceBySlug('microsoft-365-support'),
    getPlatformBySlug('power-bi'),
    getPlatformBySlug('microsoft-365'),
    getPlatformBySlug('power-platform'),
    getIndustryBySlug('finance-banking'),
    getIndustryBySlug('healthcare'),
    listCaseStudies({ limit: 4 }),
    listTestimonials({ limit: 4 }),
    listArticles({ limit: 3 }),
  ])
  if (!sdi || !m365s || !powerBi || !m365 || !pp || !finance || !healthcare) return null

  const sp = copy.servicePage ?? {}
  const pl = copy.platformPage ?? {}
  const ip = copy.industryPage ?? {}
  const hubs = copy.hubs ?? {}
  const layout = home?.layout ?? []
  const homeBlock = <T extends (typeof layout)[number]['blockType']>(type: T) => layout.find((b) => b.blockType === type) as Extract<(typeof layout)[number], { blockType: T }> | undefined

  // Platform content (PI-COPY): uses, what we do, where to start.
  const verb = (v: string) => optionLabel(OPTIONS.platformVerb, v) ?? v
  const commands = (p: Platform) =>
    (p.whatWeDo ?? []).flatMap((w, i) => {
      const svc = typeof w.service === 'object' && w.service ? (w.service as Service) : null
      return svc ? [{ key: w.id ?? String(i), verb: verb(w.verb), line: w.line, href: `/services/${svc.slug}`, target: svc.title }] : []
    })
  const start = (p: Platform) => ({
    eyebrow: label(pl.startEyebrow),
    title: p.whereToStart?.title ?? '',
    body: p.whereToStart?.body,
    cta: p.whereToStart?.ctaLabel ? { label: p.whereToStart.ctaLabel, href: '#enquire' } : null,
  })
  const hwwSteps = (hww.steps ?? []).map((s) => s.title).filter(Boolean)
  const children = platforms.filter((x) => parentId(x) === pp.id)
  const ppParent = typeof powerBi.parent === 'object' && powerBi.parent ? (powerBi.parent as Platform) : null

  // Industry content.
  const scenarios = (i: Industry) => (i.scenarios ?? []).map((s, n) => ({ key: s.id ?? String(n), title: s.title, body: s.body }))
  const challenges = (finance.challenges ?? []).map((c, n) => ({ key: c.id ?? String(n), title: c.title, line: c.body }))
  const rules = (i: Industry) => (i.compliance ?? []).map((c, n) => ({ key: c.id ?? String(n), label: c.label, body: c.body }))
  const financeServices = docs<Service>(finance.services)
  const financePlatforms = docs<Platform>(finance.platforms)

  // Service content.
  const signs = (sdi.isThisYou ?? []).map((s, i) => ({ key: s.id ?? String(i), text: s.text }))
  const deliverables = (sdi.deliverables ?? []).map((d, i) => ({ key: d.id ?? String(i), title: d.title, line: d.line }))
  const steps = (sdi.deliverySteps ?? []).map((s, i) => ({ key: s.id ?? String(i), title: s.title, body: s.body }))
  const tiers = docs<SupportTier>(m365s.supportTiers).sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const tierTable = tiers.length && sp.tierRows ? tierRows(tiers, sp.tierRows) : null

  const groupsOf = <T extends { group?: string | null }>(rows: T[], options: { value: string; label: string }[]) =>
    options.map((o) => ({ ...o, rows: rows.filter((r) => r.group === o.value) })).filter((g) => g.rows.length)
  const familyGroups = OPTIONS.platformFamily.map((f) => ({ ...f, rows: platforms.filter((x) => x.family === f.value) })).filter((f) => f.rows.length)
  const industryGroups = groupsOf(industries, OPTIONS.industryGroup)
  const serviceGroups = groupsOf(services, OPTIONS.serviceGroup)
  const pItem = (x: Platform) => ({ key: x.id, href: `/platforms/${x.slug}`, icon: x.icon, title: x.title, line: x.navSummary })

  const study = studies[0]
  const card = study ? caseCard(study, copy) : null
  const quote = testimonials[0]
  const bookCall = label(sp.bookCall) && label(sp.bookCallHref) ? { label: sp.bookCall!, href: sp.bookCallHref! } : null
  const form = copy.enquiryForm ? enquiryCopy(copy.enquiryForm) : null
  const courses = docs<Course>(pp.courses)
  const related = [
    ...courses.map((c) => ({ key: `c${c.id}`, kind: label(pl.courseTag) ?? '', title: c.title, href: `/training/${c.slug}`, meta: [optionLabel(OPTIONS.courseLevel, c.level), c.durationLabel].filter(Boolean).join(' · ') })),
    ...articles.slice(0, 2).map((a) => ({ key: `a${a.id}`, kind: label(pl.articleTag) ?? '', title: a.title, href: `/insights/${a.slug}`, meta: [a.publishedAt ? dayMonthYear(a.publishedAt) : null, a.readingTime ? fill(copy.labels?.readTime, { n: a.readingTime }) : null].filter(Boolean).join(' · ') })),
  ]
  const ctaBlock = homeBlock('ctaBand')
  const hubJump = serviceGroups.map((g) => ({ label: g.label, href: `#cg-${g.value}`, count: fill(hubs.countServices, { n: g.rows.length }) }))

  const INDEX = ['PH', 'HH', 'ST', 'PR', 'SG', 'RG', 'VR', 'FS', 'FM', 'XS', 'CN', 'IX', 'GT', 'CG', 'SA', 'SR', 'DT', 'PB', 'RC', 'TT', 'FQ', 'EQ', 'CB']

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb current="Pattern kit" path="/styleguide/patterns" />}
        eyebrow="TechWise · Style guide v1"
        title="Pattern kit."
        lead="Every section pattern the inner pages and hubs are built from, each variant drawn by its shared component with real content from the CMS. Codes and rules: design direction §9."
        actions={[{ label: 'Style guide', href: '/styleguide', variant: 'ghost' }]}
      />
      <nav aria-label="Patterns" className="surface-ink-950 sticky top-14 z-30 border-b hairline">
        <div className="wrap flex gap-5 overflow-x-auto scroll-none h-11 items-center caps-micro whitespace-nowrap">
          {INDEX.map((c) => (
            <a key={c} href={`#pk-${c.toLowerCase()}`} className="text-on-dark-muted hover:text-on-dark">
              {c}
            </a>
          ))}
        </div>
      </nav>

      {/* PH — page opener */}
      <P bar={{ id: 'pk-ph', code: 'PH', name: 'Page opener', variant: 'media', role: 'frame', job: 'Every inner page opens on ink: breadcrumb, eyebrow, title, outcome, Book a call; the record’s photo bleeds off the right.' }}>
        <PageHeader
          titleAs="h2"
          id="ph-media"
          breadcrumb={<Breadcrumb section="/services" current={sdi.title} path={`/services/${sdi.slug}`} />}
          eyebrow={optionLabel(OPTIONS.serviceGroup, sdi.group)}
          icon={<LucideIcon icon={sdi.icon} />}
          title={sdi.title}
          lead={sdi.outcome}
          actions={bookCall ? [bookCall] : []}
          media={toImage(sdi.image, 'hero')}
        />
      </P>
      <P bar={{ code: 'PH', name: 'Page opener', variant: 'editorial + family chip', role: 'frame', job: 'No photo (platforms have none): the title large on the left, outcome and button on the right; a child product shows “Part of …”.' }}>
        <PageHeader
          titleAs="h2"
          id="ph-editorial"
          breadcrumb={<Breadcrumb section="/platforms" current={powerBi.title} path={`/platforms/${powerBi.slug}`} />}
          eyebrow={optionLabel(OPTIONS.platformFamily, powerBi.family)}
          icon={<LucideIcon icon={powerBi.icon} />}
          title={powerBi.title}
          lead={powerBi.outcome}
          actions={bookCall ? [bookCall] : []}
          aside={ppParent && fill(pl.partOf, { parent: ppParent.title }) ? <FamilyChip text={fill(pl.partOf, { parent: ppParent.title })!} href={`/platforms/${ppParent.slug}`} icon={ppParent.icon} /> : undefined}
        />
      </P>
      <P bar={{ code: 'PH', name: 'Page opener', variant: 'hub (jump list)', role: 'frame', isNew: true, job: 'A hub’s opener: the lead, then its groups as a ruled jump list with counts.' }}>
        <PageHeader
          titleAs="h2"
          id="ph-hub"
          breadcrumb={<Breadcrumb current="Services" path="/services" />}
          title="Services"
          lead={homeBlock('familyCards')?.heading ?? null}
          jump={hubJump}
          jumpLabel={label(hubs.jumpLabel)}
        />
      </P>

      {/* HH — Home only */}
      <P bar={{ id: 'pk-hh', code: 'HH', name: 'Photo hero', variant: 'corner card (Home only, framed)', role: 'signature', job: 'Home’s first screen: full-bleed graded photo, display headline, two buttons, next-course card. Not used on inner pages.' }}>
        <div className="surface-paper">
          <div className="wrap py-10">
            <iframe src="/?preloader=off" title="Home first screen" className="pk-frame" loading="lazy" />
          </div>
        </div>
      </P>

      {/* ST — statement */}
      {homeBlock('proofStrip') && (
        <P bar={{ id: 'pk-st', code: 'ST', name: 'Statement', variant: 'centred + proof', role: 'workhorse', job: 'Who TechWise is in one paragraph, with the fact-sheet proof items.' }}>
          <ProofStripBlock block={{ ...homeBlock('proofStrip')!, id: 'st-centred' }} />
        </P>
      )}
      <P bar={{ code: 'ST', name: 'Statement', variant: 'split', role: 'workhorse', isNew: true, job: 'A hub’s or record page’s opening statement: label left, statement right, an action under it.' }}>
        <StatementBand
          layout="split"
          surface="white"
          id="st-split"
          heading={optionLabel(OPTIONS.industryGroup, finance.group)}
          statement={finance.summary}
          items={[]}
          action={<ActionLink href={`/industries/${finance.slug}`}>{fill(hubs.exploreSector, { title: finance.title })}</ActionLink>}
        />
      </P>

      {/* PR — problem rows */}
      <P bar={{ id: 'pk-pr', code: 'PR', name: 'Problem rows', variant: 'link (fixed by services)', role: 'workhorse', job: 'The visitor’s problem in their words, the fix’s name and icon, the prompt; the row is the link.' }}>
        <ProblemRowsBlock block={{ blockType: 'problemRows', id: 'pr-link', heading: pl.problemsHeading, source: 'services', limit: 4 }} />
      </P>
      <P bar={{ code: 'PR', name: 'Problem rows', variant: 'answer', role: 'workhorse', isNew: true, job: 'A platform’s “What it’s for”: each use as a business problem at h3, its plain answer beside it.' }}>
        <Band surface="white" id="pr-answer" headingId="pr-answer-title">
          <SectionHead heading={label(pl.usesHeading) ?? ''} id="pr-answer-title" className="mb-10 lg:mb-14" />
          <AnswerList items={(m365.uses ?? []).map((u, i) => ({ key: u.id ?? i, problem: u.problem, answer: u.line }))} />
        </Band>
      </P>

      {/* SG — signs */}
      <P bar={{ id: 'pk-sg', code: 'SG', name: 'Sign rows', variant: 'rows (sticky split)', role: 'workhorse', job: '“Is this you?” — statements a visitor recognises, ticked, beside a heading that stays in view.' }}>
        <Band surface="paper" id="sg-rows" headingId="sg-rows-title" className={stickySplitGrid}>
          <StickySplit heading={sp.signsHeading ?? ''} headingId="sg-rows-title">
            <SignList items={signs} />
          </StickySplit>
        </Band>
      </P>
      <P bar={{ code: 'SG', name: 'Sign rows', variant: 'grid', role: 'workhorse', job: 'Four short signs in two columns under the heading — a lighter, wider form.' }}>
        <Band surface="white" id="sg-grid" headingId="sg-grid-title">
          <SectionHead heading={sp.signsHeading ?? ''} id="sg-grid-title" className="mb-10" />
          <SignList items={(powerBi.uses ?? []).map((u, i) => ({ key: u.id ?? String(i), text: u.problem }))} variant="grid" />
        </Band>
      </P>

      {/* RG — ruled grid */}
      <P bar={{ id: 'pk-rg', code: 'RG', name: 'Ruled grid', variant: 'index', role: 'workhorse', job: 'Deliverables: index, title, one sentence; four across only when every row fills.' }}>
        <Band surface="paper" id="rg-index" headingId="rg-index-title">
          <SectionHead heading={sp.includedHeading ?? ''} id="rg-index-title" className="mb-12" />
          <RuledGrid items={deliverables} />
        </Band>
      </P>
      <P bar={{ code: 'RG', name: 'Ruled grid', variant: 'pairs', role: 'workhorse', isNew: true, job: 'A sector’s challenges: two across, titles at h3, room for the longer paragraph.' }}>
        <Band surface="white" id="rg-pairs" headingId="rg-pairs-title">
          <SectionHead heading={fill(ip.challengesHeading, { industry: finance.title }) ?? ''} id="rg-pairs-title" className="mb-12" />
          <RuledGrid items={challenges} variant="pairs" />
        </Band>
      </P>
      <P bar={{ code: 'RG', name: 'Ruled grid', variant: 'icons', role: 'workhorse', isNew: true, job: 'Services that fit a sector: each service’s icon, name and line; its platforms as tag links underneath.' }}>
        <Band surface="paper" id="rg-icons" headingId="rg-icons-title">
          <SectionHead heading={ip.servicesHeading ?? ''} id="rg-icons-title" className="mb-12" />
          <RuledGrid
            variant="icons"
            items={financeServices.slice(0, 6).map((s) => ({ key: String(s.id), title: s.title, line: s.navSummary, href: `/services/${s.slug}`, icon: <LucideIcon icon={s.icon} /> }))}
            links={{ label: label(ip.platformsHeading), items: financePlatforms.map((x) => ({ key: String(x.id), label: x.title, href: `/platforms/${x.slug}` })) }}
          />
        </Band>
      </P>

      {/* VR — command rows */}
      <P bar={{ id: 'pk-vr', code: 'VR', name: 'Command rows', variant: 'ink', role: 'signature', isNew: true, job: '“What we do with it”: each verb as a typed command, what it means, and the service that does it.' }}>
        <Band surface="ink" id="vr-ink" headingId="vr-ink-title">
          <SectionHead heading={fill(pl.whatWeDoHeading, { platform: m365.title }) ?? ''} id="vr-ink-title" className="mb-12" />
          <CommandRows items={commands(m365)} />
        </Band>
      </P>
      <P bar={{ code: 'VR', name: 'Command rows', variant: 'paper', role: 'signature', isNew: true, job: 'The same rows on a light band, for pages whose ink slot is taken.' }}>
        <Band surface="paper" id="vr-paper" headingId="vr-paper-title">
          <SectionHead heading={fill(pl.whatWeDoHeading, { platform: powerBi.title }) ?? ''} id="vr-paper-title" className="mb-12" />
          <CommandRows items={commands(powerBi)} />
        </Band>
      </P>

      {/* FS — first step */}
      <P bar={{ id: 'pk-fs', code: 'FS', name: 'First step', variant: 'panel', role: 'workhorse', isNew: true, job: '“Where to start”: one fixed, concrete first step with its button; the accent 01 is “you start here”.' }}>
        <Band surface="white" id="fs-panel">
          <FirstStep data={start(m365)} headingId="fs-panel-title" />
        </Band>
      </P>
      <P bar={{ code: 'FS', name: 'First step', variant: 'band', role: 'signature', isNew: true, job: 'The first step at h1 on ink, beside How we work’s three steps with step one lit.' }}>
        <Band surface="ink" id="fs-band">
          <FirstStep variant="band" data={{ ...start(pp), track: { thenLabel: label(pl.startNext), steps: hwwSteps } }} headingId="fs-band-title" />
        </Band>
      </P>
      <P bar={{ code: 'FS', name: 'First step', variant: 'photo', role: 'workhorse', isNew: true, job: 'Beside a graded photo, for a hub’s “Not sure where to start?” or a page with an image.' }}>
        <Band surface="paper" id="fs-photo">
          <FirstStep variant="photo" data={{ ...start(powerBi), image: toImage(sdi.image, 'hero') }} headingId="fs-photo-title" />
        </Band>
      </P>

      {/* FM — product family */}
      <P bar={{ id: 'pk-fm', code: 'FM', name: 'Product family', variant: 'map', role: 'signature', isNew: true, job: 'Power Platform and its products on one spine, with the products it also covers.' }}>
        <Band surface="paper" id="fm-map" headingId="fm-map-title">
          <SectionHead heading={fill(pl.familyHeading, { platform: pp.title }) ?? ''} id="fm-map-title" className="mb-12" />
          <FamilyMap
            parent={{ key: pp.id, href: `/platforms/${pp.slug}`, icon: pp.icon, title: pp.title, line: pp.outcome, family: optionLabel(OPTIONS.platformFamily, pp.family) }}
            members={children.map((c) => ({ key: c.id, href: `/platforms/${c.slug}`, icon: c.icon, title: c.title, line: c.outcome }))}
            alsoCovers={pp.alsoCovers ?? []}
            labels={{ alsoCovers: label(pl.alsoCovers) }}
          />
        </Band>
      </P>
      <P bar={{ code: 'FM', name: 'Product family', variant: 'map on ink, with link (hub)', role: 'signature', isNew: true, job: 'The Platforms hub’s feature: the same map on ink with a link to the parent.' }}>
        <Band surface="ink" id="fm-ink" headingId="fm-ink-title">
          <SectionHead heading={fill(pl.familyHeading, { platform: pp.title }) ?? ''} id="fm-ink-title" className="mb-12" />
          <FamilyMap
            parent={{ key: pp.id, href: `/platforms/${pp.slug}`, icon: pp.icon, title: pp.title, line: pp.outcome, family: optionLabel(OPTIONS.platformFamily, pp.family) }}
            members={children.map((c) => ({ key: c.id, href: `/platforms/${c.slug}`, icon: c.icon, title: c.title, line: c.outcome }))}
            alsoCovers={pp.alsoCovers ?? []}
            labels={{ alsoCovers: label(pl.alsoCovers), link: fill(copy.labels?.exploreService, { title: pp.title }) }}
            link
          />
        </Band>
      </P>

      {/* XS — example scenarios */}
      <P bar={{ id: 'pk-xs', code: 'XS', name: 'Example scenarios', variant: 'ledger', role: 'signature', isNew: true, job: 'How the tools meet a sector’s pressure, each labelled “Example scenario”, never client work.' }}>
        <Band surface="ink" id="xs-ledger" headingId="xs-ledger-title">
          <SectionHead heading={ip.scenariosHeading ?? ''} intro={ip.scenariosNote} id="xs-ledger-title" className="mb-12" />
          <Scenarios items={scenarios(finance)} label={label(ip.scenarioLabel)} />
        </Band>
      </P>
      <P bar={{ code: 'XS', name: 'Example scenarios', variant: 'switch', role: 'signature', isNew: true, job: 'Titles as a vertical list that switches the story in the card (keyboard ↑ ↓).' }}>
        <Band surface="paper" id="xs-switch" headingId="xs-switch-title">
          <SectionHead heading={ip.scenariosHeading ?? ''} intro={ip.scenariosNote} id="xs-switch-title" className="mb-12" />
          <Scenarios items={scenarios(healthcare)} label={label(ip.scenarioLabel)} variant="switch" name={ip.scenariosHeading ?? undefined} />
        </Band>
      </P>
      <P bar={{ code: 'XS', name: 'Example scenarios', variant: 'ledger with links (hub spotlight)', role: 'signature', isNew: true, job: 'The Industries hub: one scenario from each of three sectors, each leading to its sector.' }}>
        <Band surface="ink" id="xs-spot" headingId="xs-spot-title">
          <SectionHead heading={ip.scenariosHeading ?? ''} id="xs-spot-title" className="mb-12" />
          <Scenarios
            label={label(ip.scenarioLabel)}
            items={industryGroups.flatMap((g) => {
              const i = g.rows.find((r) => r.scenarios?.length)
              const s = i?.scenarios?.[0]
              const l = i ? fill(hubs.exploreSector, { title: i.title }) : undefined
              return i && s ? [{ key: String(i.id), title: s.title, body: s.body, link: l ? { label: l, href: `/industries/${i.slug}` } : null }] : []
            })}
          />
        </Band>
      </P>

      {/* CN — rules */}
      <P bar={{ id: 'pk-cn', code: 'CN', name: 'Rules worth knowing', variant: 'rows', role: 'workhorse', isNew: true, job: 'Compliance in plain terms beside a sticky heading; the note says they are not legal advice.' }}>
        <Band surface="white" id="cn-rows" headingId="cn-rows-title" className={stickySplitGrid}>
          <StickySplit heading={ip.complianceHeading ?? ''} headingId="cn-rows-title">
            <ComplianceNotes items={rules(finance)} note={ip.complianceNote} />
          </StickySplit>
        </Band>
      </P>
      <P bar={{ code: 'CN', name: 'Rules worth knowing', variant: 'boxed', role: 'workhorse', isNew: true, job: 'The rules in a white panel, two columns, the note across its foot.' }}>
        <Band surface="paper" id="cn-boxed" headingId="cn-boxed-title">
          <SectionHead heading={ip.complianceHeading ?? ''} id="cn-boxed-title" className="mb-12" />
          <ComplianceNotes items={rules(healthcare)} note={ip.complianceNote} variant="boxed" />
        </Band>
      </P>

      {/* IX — index columns */}
      <P bar={{ id: 'pk-ix', code: 'IX', name: 'Index columns', variant: 'columns (paper, with children)', role: 'workhorse', job: 'Ruled rows per group: icon tile, name, line; children hang on an elbow.' }}>
        <Band surface="paper" id="ix-paper" headingId="ix-paper-title">
          <SectionHead heading={homeBlock('platformRow')?.heading ?? ''} id="ix-paper-title" className="mb-12" />
          <IndexColumns
            groups={familyGroups.map((f) => {
              const ids = new Set(f.rows.map((x) => x.id))
              return { key: f.value, label: f.label, items: f.rows.filter((x) => !parentId(x) || !ids.has(parentId(x)!)).map((x) => ({ ...pItem(x), children: f.rows.filter((c) => parentId(c) === x.id).map(pItem) })) }
            })}
          />
        </Band>
      </P>
      <P bar={{ code: 'IX', name: 'Index columns', variant: 'columns (ink)', role: 'workhorse', job: 'The same columns on ink — Home’s sectors.' }}>
        <Band surface="ink" id="ix-ink" headingId="ix-ink-title">
          <SectionHead heading={homeBlock('industryRail')?.heading ?? ''} id="ix-ink-title" className="mb-12" />
          <IndexColumns groups={industryGroups.map((g) => ({ key: g.value, label: g.label, items: g.rows.map((i) => ({ key: i.id, href: `/industries/${i.slug}`, icon: i.icon, title: i.title })) }))} />
        </Band>
      </P>
      <P bar={{ code: 'IX', name: 'Index columns', variant: 'lists (paired)', role: 'workhorse', job: 'Two named lists side by side — a sector’s platforms and services.' }}>
        <Band surface="white" id="ix-lists" headingId="ix-p-title">
          <IndexColumns
            variant="lists"
            groups={[
              { key: 'p', label: ip.platformsHeading ?? '', headingId: 'ix-p-title', items: financePlatforms.map(pItem) },
              { key: 's', label: ip.servicesHeading ?? '', headingId: 'ix-s-title', items: financeServices.map((s) => ({ key: s.id, href: `/services/${s.slug}`, icon: s.icon, title: s.title, line: s.navSummary })) },
            ]}
          />
        </Band>
      </P>

      {/* GT — group tiles */}
      <P bar={{ id: 'pk-gt', code: 'GT', name: 'Group tiles', variant: 'photo', role: 'signature', isNew: true, job: 'The Industries hub: one row per group, its one photo in the first cell, tiles that fill every row.' }}>
        <Band surface="paper" id="gt-photo">
          <GroupTiles
            variant="photo"
            groups={industryGroups.map((g) => ({
              key: g.value,
              id: `gt-${g.value}`,
              label: g.label,
              count: fill(hubs.countIndustries, { n: g.rows.length }),
              image: g.rows.map((i) => toImage(i.image, 'card')).find(Boolean) ?? null,
              tiles: g.rows.map((i) => ({ key: i.id, href: `/industries/${i.slug}`, icon: i.icon, title: i.title, line: i.summary })),
            }))}
          />
        </Band>
      </P>
      <P bar={{ code: 'GT', name: 'Group tiles', variant: 'plain', role: 'signature', isNew: true, job: 'Without photos — the Platforms hub’s families as tiles.' }}>
        <Band surface="white" id="gt-plain">
          <GroupTiles groups={familyGroups.map((f) => ({ key: f.value, id: `gt-${f.value}`, label: f.label, count: fill(hubs.countPlatforms, { n: f.rows.length }), tiles: f.rows.map(pItem) }))} />
        </Band>
      </P>

      {/* CG — card grid */}
      {homeBlock('familyCards') && (
        <P bar={{ id: 'pk-cg', code: 'CG', name: 'Card grid', variant: 'family (Home)', role: 'workhorse', job: 'Four family cards with three links each. One card grid per page.' }}>
          <FamilyCardsBlock block={{ ...homeBlock('familyCards')!, id: 'cg-family' }} />
        </P>
      )}
      <P bar={{ id: 'cg-grouped', code: 'CG', name: 'Card grid', variant: 'grouped + need filter', role: 'signature', isNew: true, job: 'The Services hub: filter by need, cards per group; the grid fills every row (a wide first card with its photo when needed).' }}>
        <Band surface="paper" id="cg-grouped-band" headingId="cg-grouped-title">
          <SectionHead heading={homeBlock('familyCards')?.heading ?? ''} size="statement" id="cg-grouped-title" className="mb-12" />
          <ServiceGrid
            groups={serviceGroups.map((g) => ({
              key: g.value,
              id: `cg-${g.value}`,
              label: g.label,
              services: g.rows.map((s) => ({ slug: s.slug, title: s.title, line: s.navSummary, outcome: s.outcome, icon: s.icon, image: toImage(s.image, 'card'), needs: s.needs ?? [] })),
            }))}
            needs={OPTIONS.serviceNeed}
            labels={{ filter: label(hubs.filterLabel), all: label(hubs.filterAll), result: label(hubs.filterResult), count: label(hubs.countServices) }}
          />
        </Band>
      </P>
      <P bar={{ code: 'CG', name: 'Card grid', variant: 'options', role: 'workhorse', job: 'Ways to work with us: numbered cards, each with an outline button to the form.' }}>
        <Band surface="white" id="cg-options" headingId="cg-options-title">
          <SectionHead heading={sp.engagementHeading ?? ''} id="cg-options-title" className="mb-12" />
          <OptionCards items={(sdi.engagementOptions ?? []).map((o, i) => ({ key: o.id ?? String(i), title: o.title, body: o.body, cta: o.cta, href: '#enquire' }))} />
        </Band>
      </P>

      {/* SA — accordion with media */}
      <P bar={{ id: 'pk-sa', code: 'SA', name: 'Accordion', variant: 'with photo (ink)', role: 'signature', job: 'Home’s services band: big titles with square toggles, the photo swaps with the open row.' }}>
        <Band surface="ink" id="sa-media" headingId="sa-media-title">
          <SectionHead heading={homeBlock('serviceAccordion')?.eyebrow ?? ''} form="label" id="sa-media-title" className="mb-10" />
          <AccordionWithMedia
            items={services.slice(0, 5).map((s, i, all) => {
              const img = toImage(s.image, 'card') ?? toImage(all.find((x) => x.image)?.image, 'card')
              return {
                title: s.title,
                media: img ? (
                  <div className="photo h-full">
                    <Picture image={img} sizes="560px" />
                  </div>
                ) : undefined,
                body: <p className="text-[15px] muted">{s.outcome}</p>,
              }
            })}
            footer={bookCall ? <ButtonLink href={bookCall.href}>{bookCall.label}</ButtonLink> : undefined}
          />
        </Band>
      </P>
      <P bar={{ code: 'SA', name: 'Accordion', variant: 'plain (no photo)', role: 'signature', job: 'Full width, no media — a sector’s challenges read one at a time.' }}>
        <Band surface="ink" id="sa-plain" headingId="sa-plain-title">
          <SectionHead heading={fill(ip.challengesHeading, { industry: healthcare.title }) ?? ''} id="sa-plain-title" className="mb-10" />
          <AccordionWithMedia items={(healthcare.challenges ?? []).map((c) => ({ title: c.title, body: <p className="text-[15px] muted">{c.body}</p> }))} />
        </Band>
      </P>

      {/* SR — principles row */}
      <P bar={{ id: 'pk-sr', code: 'SR', name: 'Principles row', variant: 'icons', role: 'workhorse', job: 'How we work in three: accent icon tile, step label, title, a short paragraph.' }}>
        <Band surface="white" id="sr-icons" headingId="sr-icons-title">
          <SectionHead heading={homeBlock('processSteps')?.heading ?? ''} id="sr-icons-title" className="mb-14" />
          <StepsRow
            items={(hww.steps ?? []).map((s, i) => {
              const Icon = [Search, Wrench, LifeBuoy][i] ?? Wrench
              return { key: s.id ?? String(i), icon: <Icon />, label: fill(copy.labels?.step, { n: i + 1 }) ?? '', title: s.title, body: s.summary }
            })}
          />
        </Band>
      </P>
      <P bar={{ code: 'SR', name: 'Principles row', variant: 'four across', role: 'workhorse', job: 'Four short items (a sector’s challenges as titles) — the row at its widest.' }}>
        <Band surface="paper" id="sr-four" headingId="sr-four-title">
          <SectionHead heading={fill(ip.challengesHeading, { industry: finance.title }) ?? ''} id="sr-four-title" className="mb-14" />
          <StepsRow items={(finance.challenges ?? []).slice(0, 4).map((c, i) => ({ key: c.id ?? String(i), icon: [ShieldCheck, Gauge, Award, Clock][i] ? (() => { const I = [ShieldCheck, Gauge, Award, Clock][i]; return <I /> })() : <Star />, label: String(i + 1).padStart(2, '0'), title: c.title, body: c.body }))} />
        </Band>
      </P>

      {/* DT — delivery track */}
      <P bar={{ id: 'pk-dt', code: 'DT', name: 'Delivery track', variant: 'ink', role: 'signature', job: 'Three numbered steps on a hairline; the first square is accent — “you start here”.' }}>
        <Band surface="ink" id="dt-ink" headingId="dt-ink-title">
          <SectionHead heading={sp.deliveryHeading ?? ''} id="dt-ink-title" className="mb-14" />
          <DeliveryTrack steps={steps} />
        </Band>
      </P>
      <P bar={{ code: 'DT', name: 'Delivery track', variant: 'light', role: 'signature', isNew: true, job: 'The track on paper: ink first node, line-strong track — How we work on a hub.' }}>
        <Band surface="paper" id="dt-light" headingId="dt-light-title">
          <SectionHead heading={homeBlock('processSteps')?.heading ?? ''} id="dt-light-title" className="mb-14" />
          <DeliveryTrack steps={(hww.steps ?? []).map((s, i) => ({ key: s.id ?? String(i), title: s.title, body: s.summary }))} />
        </Band>
      </P>

      {/* PB — proof */}
      {card && quote && (
        <P bar={{ id: 'pk-pb', code: 'PB', name: 'Proof band', variant: 'pair', role: 'workhorse', job: 'Ink case-study card beside a testimonial. Absent on the live site until real.' }}>
          <Band surface="paper" id="pb-pair" headingId="pb-pair-title">
            <SectionHead heading={sp.caseStudyHeading ?? ''} id="pb-pair-title" className="mb-12" />
            <div className="grid gap-4 lg:grid-cols-12">
              <CaseStudyCard data={card} className="lg:col-span-7" />
              <TestimonialCard quote={quote.quote} name={quote.name} role={quote.role} company={quote.companyDescriptor} className="lg:col-span-5" />
            </div>
          </Band>
        </P>
      )}
      {studies[1] && caseCard(studies[1], copy) && (
        <P bar={{ code: 'PB', name: 'Proof band', variant: 'single', role: 'workhorse', job: 'One case study across the row (no quote).' }}>
          <Band surface="white" id="pb-single" headingId="pb-single-title">
            <SectionHead heading={ip.caseStudyHeading ?? ''} id="pb-single-title" className="mb-12" />
            <CaseStudyCard data={caseCard(studies[1], copy)!} />
          </Band>
        </P>
      )}

      {/* RC — related */}
      <P bar={{ id: 'pk-rc', code: 'RC', name: 'Related content', variant: 'list', role: 'workhorse', isNew: true, job: 'A platform’s course and guides as ruled rows — no lone card, no second card grid.' }}>
        <Band surface="paper" id="rc-list" headingId="rc-list-title">
          <SectionHead heading={fill(pl.learnHeading, { platform: pp.title }) ?? ''} id="rc-list-title" className="mb-10" />
          <RelatedList items={related} />
        </Band>
      </P>
      <P bar={{ code: 'RC', name: 'Related content', variant: 'cards', role: 'workhorse', job: 'Upcoming courses as the style guide’s course cards (the page’s one card grid).' }}>
        {homeBlock('upcomingSessions') && <UpcomingSessionsBlock block={{ ...homeBlock('upcomingSessions')!, id: 'rc-cards' }} />}
      </P>
      <P bar={{ code: 'RC', name: 'Related content', variant: 'rail', role: 'workhorse', job: 'Articles on the horizontal rail with the custom rail scrollbar.' }}>
        <Band surface="paper" id="rc-rail" headingId="rc-rail-title">
          <SectionHead heading={homeBlock('latestArticles')?.heading ?? ''} id="rc-rail-title" className="mb-12" />
          <Rail label={homeBlock('latestArticles')?.heading ?? 'Articles'}>
            {articles.map((a) => (
              <div key={a.id} className="w-[320px] lg:w-[400px] snap-start">
                <ArticleCard title={a.title} href={`/insights/${a.slug}`} image={toImage(a.image, 'card')} topic={typeof a.topic === 'object' && a.topic ? a.topic.title : undefined} meta={a.publishedAt ? dayMonthYear(a.publishedAt) : undefined} />
              </div>
            ))}
          </Rail>
        </Band>
      </P>

      {/* TT — support plans */}
      {tierTable && (
        <P bar={{ id: 'pk-tt', code: 'TT', name: 'Support plans', variant: 'table (cards below 1024)', role: 'signature', job: 'Managed services only: tiers as columns, ticks as accent squares, the recommended tier marked.' }}>
          <Band surface="white" id="tt-table" headingId="tt-table-title">
            <SectionHead heading={sp.tiersHeading ?? ''} intro={sp.tiersIntro} id="tt-table-title" className="mb-12" />
            <TiersTable
              caption={sp.tiersHeading ?? ''}
              corner={m365s.title}
              tiers={tiers.map((t) => ({ key: String(t.id), name: t.name, recommended: Boolean(t.recommended) }))}
              rows={tierTable.rows}
              labels={{ included: label(sp.tierRows?.included), notIncluded: label(sp.tierRows?.notIncluded), recommended: label(sp.tiersRecommended) }}
            />
          </Band>
        </P>
      )}

      {/* FQ — FAQs */}
      <P bar={{ id: 'pk-fq', code: 'FQ', name: 'Questions', variant: 'split', role: 'frame', job: 'Sticky heading, the accordion (first answer open), FAQPage data.' }}>
        <Band surface="paper" id="fq-split" headingId="fq-split-title" className={stickySplitGrid}>
          <StickySplit heading={fill(pl.faqHeading, { platform: powerBi.title }) ?? ''} headingId="fq-split-title">
            <FaqList faqs={docs<Faq>(powerBi.faqs)} />
          </StickySplit>
        </Band>
      </P>
      <P bar={{ code: 'FQ', name: 'Questions', variant: 'stacked', role: 'frame', job: 'Heading above, the accordion at full measure — for a page whose split slot is taken.' }}>
        <Band surface="white" id="fq-stacked" headingId="fq-stacked-title">
          <SectionHead heading={ip.faqHeading ?? ''} id="fq-stacked-title" className="mb-10" />
          <div className="max-w-[880px]">
            <FaqList faqs={docs<Faq>(finance.faqs)} />
          </div>
        </Band>
      </P>

      {/* EQ — enquiry */}
      <P bar={{ id: 'pk-eq', code: 'EQ', name: 'Enquiry', variant: 'form', role: 'frame', job: 'The closing band of every record page: heading, Book a call, contacts and the enquiry form with the page’s interest chosen.' }}>
        <EnquiryBand
          surface="paper"
          id="enquire"
          heading={fill(pl.ctaHeading, { platform: powerBi.title })}
          body={pl.ctaBody}
          bookCall={bookCall}
          phone={facts.phoneMain}
          email={facts.emailEnquiries}
          form={form}
          options={copy.enquiryForm ? interestOptions(services, platforms, copy.enquiryForm) : []}
          defaultInterest={`platform:${powerBi.slug}`}
        />
      </P>

      {/* CB — closing CTA */}
      {ctaBlock && (
        <>
          <P bar={{ id: 'pk-cb', code: 'CB', name: 'Closing call to action', variant: 'paper', role: 'frame', job: 'Without a photo the band is paper; the hubs close this way or with the photo.' }}>
            <CtaBandBlock block={{ ...ctaBlock, id: 'cb-paper', image: null }} />
          </P>
          <P bar={{ code: 'CB', name: 'Closing call to action', variant: 'photo', role: 'frame', job: 'Full-bleed graded photo under the scrim, heading, line, two buttons.' }}>
            <CtaBandBlock block={{ ...ctaBlock, id: 'cb-photo' }} />
          </P>
        </>
      )}
    </>
  )
}
