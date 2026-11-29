import path from 'path'

import { slugify } from '../../fields/slug'
import { displayPath } from '../config'
import { refMany, refOne, type SeedDoc } from '../core'
import type { Inputs } from '../inputs'
import {
  caseStudyKey,
  industryKey,
  industrySlug,
  platformKey,
  platformSlug,
  serviceKey,
  serviceSlug,
  supportTierKey,
  teamKey,
  unique,
} from './links'
import { portraitRef } from './media'

/* Sample records [S]: invented people, clients, quotes, certifications, roles and support tiers. Every one is
   flagged isSample and hidden from the live site until the client confirms it is real. */

const sampleProvenance = (inputs: Inputs, file: string, note?: string) => ({
  origin: 'sample',
  source: displayPath(path.join(inputs.dir, 'sample-records', file)),
  ...(note ? { note } : {}),
})

export function buildTeam(inputs: Inputs): SeedDoc[] {
  return inputs.team.map((member) => {
    const trainer = inputs.trainers.find((t) => t.name === member.name)
    const photo = portraitRef(member.name)
    return {
      key: teamKey(member.name),
      data: {
        name: member.name,
        slug: slugify(member.name),
        role: member.role,
        bio: member.bio,
        expertise: member.expertise,
        order: member.order,
        isTrainer: Boolean(trainer),
        ...(trainer ? { trainerBio: trainer.bio } : {}),
        isSample: member.isSample,
        provenance: sampleProvenance(inputs, 'team.json'),
      },
      refs: photo ? { photo } : undefined,
    }
  })
}

export function buildSupportTiers(inputs: Inputs): SeedDoc[] {
  return inputs.supportTiers.map((tier, index) => ({
    key: supportTierKey(tier.name),
    data: {
      name: tier.name,
      order: index + 1,
      // The middle plan is the one most teams pick; the client confirms or changes this.
      recommended: tier.name === 'Standard',
      hoursOfCover: tier.hoursOfCover,
      responseTargets: { p1: tier.responseTargets.P1, p2: tier.responseTargets.P2, p3: tier.responseTargets.P3 },
      accountManagement: tier.accountManagement,
      quarterlyReview: tier.quarterlyReview,
      proactiveMonitoring: tier.proactiveMonitoring,
      securityAudit: tier.securityAudit,
      // The site's row label already says "Price from", so the figure drops a leading "from".
      priceFrom: tier.priceLabel.replace(/^from\s+/i, ''),
      isSample: tier.isSample,
      sampleNote: tier.priceNote,
      provenance: sampleProvenance(inputs, 'support-tiers.json'),
    },
  }))
}

/** The sample records give each result as one sentence; the CMS wants a short figure and a label. */
const CASE_STUDY_COPY: Record<string, { title: string; results: { figure: string; label: string }[] }> = {
  'insurance-broker-renewals': {
    title: 'Renewals under control for a Manchester insurance broker',
    results: [
      { figure: 'Automatic', label: 'Renewal reminders now go out without anyone chasing' },
      { figure: 'About 10 minutes', label: 'Weekly renewal reporting, down from half a day' },
      { figure: '3 of 5', label: 'Spreadsheets retired' },
    ],
  },
  'stockport-manufacturer-business-central': {
    title: 'A faster month end for a Stockport manufacturer',
    results: [
      { figure: '4 working days', label: 'Month-end close, down from six' },
      { figure: 'First count', label: 'Stock counts matched the system at the first full count' },
      { figure: '2 half-days', label: 'Staff training' },
    ],
  },
  'community-health-provider-intranet': {
    title: 'One intranet for a community health provider',
    results: [
      { figure: 'One copy', label: 'Current copy of each policy, with a named owner' },
      { figure: 'None', label: 'Policies sent as email attachments any more' },
      { figure: 'Around 85', label: 'Staff using the intranet weekly after three months' },
    ],
  },
  'academy-trust-managed-microsoft-365': {
    title: 'One Microsoft 365 set-up across six schools',
    results: [
      { figure: 'Six to one', label: 'Microsoft 365 set-ups' },
      { figure: 'Most', label: "Requests answered within the target for the trust's support tier" },
      { figure: 'Reviewed', label: 'Licence costs, with savings agreed with the trust' },
    ],
  },
}

export function buildCaseStudies(inputs: Inputs): SeedDoc[] {
  return inputs.caseStudies.map((cs) => {
    const copy = CASE_STUDY_COPY[cs.slug]
    if (!copy) throw new Error(`No title and result figures written for case study "${cs.slug}"`)
    if (copy.results.length !== cs.results.length) {
      throw new Error(`Case study "${cs.slug}" has ${cs.results.length} results but ${copy.results.length} figures are written`)
    }
    return {
      key: caseStudyKey(cs.slug),
      data: {
        title: copy.title,
        slug: cs.slug,
        client: cs.client,
        clientNamed: false,
        clientApproval: false,
        challenge: cs.challenge,
        approach: cs.approach,
        solution: cs.solution,
        results: copy.results.map((r) => ({ ...r, clientConfirmed: false })),
        quote: { text: cs.quote.text, role: cs.quote.attribution },
        duration: cs.duration,
        isSample: cs.isSample,
        provenance: sampleProvenance(inputs, 'case-studies.json', 'Title and result figures written for the seed from the one-line results.'),
      },
      refs: {
        sector: refOne('industries', industryKey(industrySlug(cs.sector))),
        platforms: refMany('platforms', unique(cs.platforms.map((p) => platformKey(platformSlug(p))))),
        services: refMany('services', unique(cs.services.map((s) => serviceKey(serviceSlug(s))))),
      },
    }
  })
}

export function buildTestimonials(inputs: Inputs): SeedDoc[] {
  return inputs.testimonials.map((t) => ({
    key: `testimonial:${slugify(`${t.company} ${t.role}`)}`,
    data: {
      quote: t.quote,
      role: t.role,
      companyDescriptor: t.company,
      approvedForPublication: false,
      isSample: t.isSample,
      provenance: sampleProvenance(inputs, 'testimonials.json'),
    },
    refs: {
      sector: refOne('industries', industryKey(industrySlug(t.sector))),
      service: refOne('services', serviceKey(serviceSlug(t.relatedService))),
    },
  }))
}

export function buildCertifications(inputs: Inputs): SeedDoc[] {
  return inputs.certifications.map((c) => ({
    key: `certification:${slugify(c.code ?? c.name)}`,
    data: {
      kind: c.type === 'partnerDesignation' ? 'partner-designation' : 'staff-certification',
      title: c.name,
      ...(c.code ? { code: c.code } : {}),
      ...(c.staffCount !== undefined ? { count: c.staffCount } : {}),
      issuer: c.programme ?? 'Microsoft',
      isSample: c.isSample,
      provenance: sampleProvenance(inputs, 'certifications.json', `Reference: ${c.source}`),
    },
  }))
}

const thousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function buildRoles(inputs: Inputs): SeedDoc[] {
  return inputs.roles.map((role) => ({
    key: `role:${role.slug}`,
    data: {
      title: role.title,
      slug: role.slug,
      summary: role.summary,
      responsibilities: role.responsibilities.map((text) => ({ text })),
      requirements: role.requirements.map((text) => ({ text })),
      salaryRange: `£${thousands(role.salaryRange.from)} to £${thousands(role.salaryRange.to)} a ${role.salaryRange.period}`,
      showSalary: false,
      location: role.location,
      hybrid: /hybrid/i.test(role.location),
      status: 'open',
      isSample: role.isSample,
      provenance: sampleProvenance(inputs, 'roles.json'),
    },
  }))
}
