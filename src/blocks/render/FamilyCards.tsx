import { Cloud, Monitor, ShieldCheck, Users, type LucideIcon } from 'lucide-react'

import { FamilyCard } from '@/components/patterns/Cards'
import { SectionHead } from '@/components/patterns/SectionHead'
import { getNextSessions } from '@/lib/cms'
import { OPTIONS } from '@/lib/view/options'
import { siteMegaMenus, sitePage, sitePlatforms, siteServices } from '@/lib/view/site'
import type { FamilyCardsBlock as FamilyCardsData } from '@/payload-types'

import { sectionHeading } from './shared'

/** Which card line belongs to which service group. */
const GROUP_LINE = { 'consulting-delivery': 'consultingDelivery', 'managed-services': 'managedServices' } as const

/** One icon per family, in the order the families are shown (UI, not content). */
const SERVICE_ICONS: Record<string, LucideIcon> = { 'consulting-delivery': Monitor, 'managed-services': ShieldCheck }

type Card = { key: string; icon: LucideIcon; title: string; href: string; line?: string | null; links: { label: string; href: string }[] }

/**
 * "What we do" (white): four family cards — the two service groups, the platforms and training — each with three
 * links into it. Every word is a collection title, a header label or a page title; a family with no records is
 * left out, and the grid never shows more than four across.
 */
export async function FamilyCardsBlock({ block }: { block: FamilyCardsData }) {
  const [services, platforms, megas, teamsPage, sessions] = await Promise.all([
    siteServices(),
    sitePlatforms(),
    siteMegaMenus(),
    sitePage('/training/teams'),
    getNextSessions(1),
  ])
  const platformsMega = megas.find((m) => m.kind === 'platforms')
  const trainingMega = megas.find((m) => m.kind === 'training')

  const cards: Card[] = []
  for (const group of OPTIONS.serviceGroup) {
    const inGroup = services.filter((s) => s.group === group.value)
    if (!inGroup.length) continue
    cards.push({
      key: group.value,
      icon: SERVICE_ICONS[group.value] ?? Monitor,
      title: group.label,
      line: block.lines?.[GROUP_LINE[group.value as keyof typeof GROUP_LINE]],
      href: `/services#${group.value}`,
      links: inGroup.slice(0, 3).map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    })
  }

  // One platform from each family, so the card shows the breadth rather than three from the first family.
  const topLevel = platforms.filter((p) => !p.parent)
  const spread = OPTIONS.platformFamily.flatMap((f) => topLevel.filter((p) => p.family === f.value).slice(0, 1))
  if (spread.length && platformsMega) {
    cards.push({
      key: 'platforms',
      icon: Cloud,
      title: platformsMega.introTitle,
      line: block.lines?.platforms,
      href: platformsMega.hubHref,
      links: spread.slice(0, 3).map((p) => ({ label: p.title, href: `/platforms/${p.slug}` })),
    })
  }

  if (trainingMega) {
    const links = [{ label: trainingMega.hubLabel, href: trainingMega.hubHref }]
    if (teamsPage) links.push({ label: teamsPage.title, href: '/training/teams' })
    if (sessions[0]) links.push({ label: sessions[0].course.title, href: `/training/${sessions[0].course.slug}` })
    cards.push({ key: 'training', icon: Users, title: trainingMega.introTitle, line: block.lines?.training, href: trainingMega.hubHref, links })
  }

  if (!cards.length) return null
  const head = sectionHeading(block)
  const headingId = block.id ? `family-${block.id}` : undefined
  return (
    <section className="surface-white" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && <SectionHead {...head} intro={block.intro} size="statement" id={headingId} className="mb-12 lg:mb-16" />}
        <div className={`grid gap-4 md:grid-cols-2 ${cards.length >= 4 ? 'lg:grid-cols-4' : cards.length === 3 ? 'lg:grid-cols-3' : ''}`}>
          {cards.map(({ key, icon: Icon, ...card }) => (
            <FamilyCard key={key} icon={<Icon aria-hidden />} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
