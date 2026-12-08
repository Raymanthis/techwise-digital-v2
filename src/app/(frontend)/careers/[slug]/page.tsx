import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { allocateSurfaces, Band, type Surface } from '@/components/page/Band'
import { absoluteUrl, Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { SignList } from '@/components/patterns/SignList'
import { StickySplit, stickySplitGrid } from '@/components/patterns/StickySplit'
import { ButtonLink } from '@/components/ui/Button'
import { getSeoDefaults } from '@/lib/cms'
import { getRoleBySlug, siteRoles } from '@/lib/view/company'
import { rolePageCopy } from '@/lib/view/company-copy'
import { dayMonthYear } from '@/lib/view/format'
import { siteCopy, siteFacts, siteSwitches } from '@/lib/view/site'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  return (await siteRoles()).map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [role, seo] = await Promise.all([getRoleBySlug(slug), getSeoDefaults()])
  if (!role) return {}
  const description = role.summary || seo.defaultDescription || undefined
  return { title: role.title, ...(description ? { description } : {}), alternates: { canonical: `/careers/${role.slug}` } }
}

type Section = { key: string; ink?: boolean; render: (surface: Surface) => ReactNode }

/**
 * An open role: the ink opener (title, location, summary, apply), what you will do and what you need as ticked
 * rows beside sticky headings, then how to apply → /contact. Salary only when the role says to show it (or the
 * site default does). Closed, draft-on-live and sample-on-live roles are a 404.
 */
export default async function RolePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const role = await getRoleBySlug(slug)
  if (!role) notFound()

  const [copy, facts, switches] = await Promise.all([siteCopy(), siteFacts(), siteSwitches()])
  const rp = rolePageCopy(copy)
  const path = `/careers/${role.slug}`
  const responsibilities = (role.responsibilities ?? []).filter((r) => r.text?.trim())
  const requirements = (role.requirements ?? []).filter((r) => r.text?.trim())
  const showSalary = Boolean(role.salaryRange) && (role.showSalary ?? switches.showSalaryDefault ?? false)
  const closing = role.closingDate ? dayMonthYear(role.closingDate) : null
  const apply = rp.applyCta ? { label: rp.applyCta, href: '/contact' } : null

  const meta = [
    rp.locationLabel && role.location ? { label: rp.locationLabel, value: role.location } : null,
    rp.salaryLabel && showSalary ? { label: rp.salaryLabel, value: role.salaryRange! } : null,
    rp.closingLabel && closing ? { label: rp.closingLabel, value: closing } : null,
  ].filter((m): m is { label: string; value: string } => m !== null)

  const sections: Section[] = []
  const list = (key: string, heading: string | undefined, items: { id?: string | null; text: string }[]) => {
    if (!items.length) return
    const rows = <SignList items={items.map((t, i) => ({ key: t.id ?? String(i), text: t.text }))} />
    sections.push({
      key,
      // Without its Site copy heading the list still shows, untitled, rather than dropping the role's content.
      render: (surface) =>
        heading ? (
          <Band surface={surface} id={key} headingId={`${key}-title`} className={stickySplitGrid}>
            <StickySplit heading={heading} headingId={`${key}-title`}>
              {rows}
            </StickySplit>
          </Band>
        ) : (
          <Band surface={surface} id={key}>
            <div className="max-w-[56rem]">{rows}</div>
          </Band>
        ),
    })
  }
  list('responsibilities', rp.responsibilitiesHeading, responsibilities)
  list('requirements', rp.requirementsHeading, requirements)
  if (meta.length) {
    sections.push({
      key: 'details',
      render: (surface) => (
        <Band surface={surface} id="details">
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-3 border-t hairline pt-6">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="caps-micro muted">{m.label}</dt>
                <dd className="mt-3 text-h4 font-display">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Band>
      ),
    })
  }
  if (rp.applyHeading && apply) {
    sections.push({
      key: 'apply',
      render: (surface) => (
        <Band surface={surface} id="apply" headingId="apply-title" className={stickySplitGrid}>
          <StickySplit heading={rp.applyHeading!} headingId="apply-title">
            {rp.applyBody && <p className="text-h4 font-display max-w-[40ch]">{rp.applyBody}</p>}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink href={apply.href} variant="primary">
                {apply.label}
              </ButtonLink>
              {facts.emailCareers && (
                <a className="prose-link" href={`mailto:${facts.emailCareers}`}>
                  {facts.emailCareers}
                </a>
              )}
            </div>
          </StickySplit>
        </Band>
      ),
    })
  }

  const surfaces = allocateSurfaces(sections)
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: role.title,
    ...(role.summary ? { description: role.summary } : {}),
    datePosted: role.createdAt,
    ...(role.closingDate ? { validThrough: role.closingDate } : {}),
    ...(facts.registeredName ? { hiringOrganization: { '@type': 'Organization', name: facts.registeredName, sameAs: absoluteUrl('/') } } : {}),
    ...(role.location ? { jobLocation: { '@type': 'Place', address: role.location } } : {}),
  }

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb section="/careers" current={role.title} path={path} />}
        eyebrow={role.location}
        title={role.title}
        lead={role.summary}
        actions={apply ? [apply] : []}
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.render(surfaces[i])}</Fragment>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  )
}
