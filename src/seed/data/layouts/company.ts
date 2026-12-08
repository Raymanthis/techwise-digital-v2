import { token } from '../../core'
import { markdownToLexical } from '../lexical'
import { mediaKey } from '../media'

/*
 * Page layouts owned by the company lane (About, How we work, Team, Case studies, Careers), keyed by Pages slug.
 * The copy is new (origin "new"), written in the PRD section 2 voice: plain, second person, outcomes first, UK
 * English. Nothing here states a fact: company facts (founding year, partner status, reviews, team size) come from
 * the fact sheet through the proof strip; people, certifications, roles and case studies come from their records.
 * Each band's Block name is its anchor on the page (`Our story` → `#our-story`).
 */

const BOOK_A_CALL = { label: 'Book a call', href: '/contact#book' }
const SEND_AN_ENQUIRY = { label: 'Send an enquiry', href: '/contact' }

/** FAQs already written for the services that answer "how do you work?" questions; reused, not rewritten. */
const HOW_WE_WORK_FAQS = [
  'faq:product-management:4',
  'faq:product-management:3',
  'faq:software-development-integrations:3',
  'faq:software-development-integrations:5',
  'faq:web-development-support:4',
]

function about(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      heading: 'About us',
      lead: 'We are a Manchester team that builds software and looks after the Microsoft systems businesses run on. Here is who we are and how we work.',
      primaryCta: BOOK_A_CALL,
    },
    {
      blockType: 'richText',
      blockName: 'Our story',
      variant: 'statement',
      content: markdownToLexical(
        '## Who we are\nToo many businesses pay for Microsoft tools they cannot get the most from. We set them up properly, build what is missing and stay around to look after it, so your systems keep working for you rather than the other way round.',
      ),
    },
    {
      blockType: 'factsGrid',
      blockName: 'What we believe',
      heading: 'What we believe',
      items: [
        { title: 'Start with the problem', line: 'We ask what you are trying to fix before we talk about products. Sometimes the answer is a simpler tool, and we will say so.' },
        { title: 'Plain English', line: 'You get straight answers, written down, with no jargon to hide behind. If we do not know yet, we tell you.' },
        { title: 'Small steps you can see', line: 'Work arrives in short, useful releases, so you see progress early and can change direction cheaply.' },
        { title: 'Leave you stronger', line: 'We document what we build and train your people, so you are never stuck waiting for us.' },
      ],
    },
    {
      blockType: 'proofStrip',
      blockName: 'The facts',
      layout: 'centred',
      showProof: true,
      eyebrow: 'TechWise in brief',
      statement: 'A Microsoft partner in Manchester that builds, supports and trains, all under one roof.',
    },
    {
      blockType: 'processSteps',
      blockName: 'How we work',
      layout: 'row',
      eyebrow: 'How we work',
      heading: 'Three steps, whatever you need',
      intro: 'Every project follows the same simple path, so you always know what happens next.',
    },
    {
      blockType: 'teamGrid',
      blockName: 'Team',
      heading: 'The people you will work with',
      intro: 'You deal with the people doing the work, not a call centre.',
    },
    { blockType: 'certificationsStrip', blockName: 'Certifications', heading: 'Partner status and certifications' },
    {
      blockType: 'ctaBand',
      blockName: 'Careers',
      eyebrow: 'Careers',
      heading: 'Want to work with us?',
      body: 'We are always glad to hear from people who like solving real problems for real businesses.',
      primaryCta: { label: 'See open roles', href: '/careers' },
    },
    { blockType: 'proofBand', blockName: 'Case studies', eyebrow: 'Case studies', heading: 'What our work looks like in practice' },
    {
      blockType: 'ctaBand',
      heading: 'Talk to the people who will do the work',
      body: 'Tell us what you are trying to fix or build. We will give you an honest view on where to start.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
      image: token('media', mediaKey('team-meeting')),
    },
  ]
}

function howWeWork(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      heading: 'How we work',
      lead: 'Three clear steps from first call to go-live, then support for as long as you need it. You always know what happens next, what you will get and who is doing it.',
      primaryCta: BOOK_A_CALL,
    },
    {
      blockType: 'richText',
      variant: 'statement',
      content: markdownToLexical(
        '## What working with us is like\nYou get one named contact, a short update every week and the documents you need at go-live. We train your people before we hand over, so your team can run what we build without calling us for every change.',
      ),
    },
    {
      blockType: 'processSteps',
      blockName: 'The three steps',
      layout: 'track',
      eyebrow: 'The three steps',
      heading: 'From first call to go-live',
      intro: 'What happens at each step, what you get and how long it usually takes.',
    },
    {
      blockType: 'tiersTable',
      blockName: 'Support',
      heading: 'Support after go-live',
      tiers: ['support-tier:essential', 'support-tier:standard', 'support-tier:premium'].map((k) => token('support-tiers', k)),
    },
    { blockType: 'faq', heading: 'Questions about working with us', faqs: HOW_WE_WORK_FAQS.map((k) => token('faqs', k)) },
    {
      blockType: 'ctaBand',
      heading: 'Ready for the first step?',
      body: 'Book a short call. We will listen, ask a few questions and tell you honestly what we would do first.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
      image: token('media', mediaKey('workshop')),
    },
  ]
}

function team(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      heading: 'Our team',
      lead: 'Consultants, developers and support engineers who know Microsoft systems inside out, and who explain them in plain English.',
      primaryCta: BOOK_A_CALL,
    },
    { blockType: 'teamGrid', heading: 'Meet the team', intro: 'The people who will plan, build and support your systems.' },
    {
      blockType: 'ctaBand',
      heading: 'Want to join them?',
      body: 'See the roles we are hiring for now, or tell us what you could bring.',
      primaryCta: { label: 'See open roles', href: '/careers' },
      secondaryCta: BOOK_A_CALL,
      image: token('media', mediaKey('team-meeting')),
    },
  ]
}

function caseStudies(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      heading: 'Case studies',
      lead: 'What changed for businesses like yours after we worked together: the problem, what we did and what it made possible.',
      primaryCta: BOOK_A_CALL,
    },
    { blockType: 'collectionIndex', collection: 'case-studies', layout: 'cards', eyebrow: 'Our work', heading: 'Recent projects' },
    {
      blockType: 'ctaBand',
      heading: 'Got a similar problem?',
      body: 'Tell us what is getting in the way. We will tell you honestly whether we can help and where we would start.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
      image: token('media', mediaKey('workshop')),
    },
  ]
}

function careers(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      heading: 'Careers',
      lead: 'Join a small Manchester team that builds useful software and looks after the Microsoft systems our clients depend on.',
    },
    {
      blockType: 'richText',
      variant: 'statement',
      content: markdownToLexical(
        '## Why TechWise\nYou work directly with clients, see the difference your work makes and learn from people who have done it before. We are small enough that your ideas get heard and big enough to take on serious projects.',
      ),
    },
    { blockType: 'collectionIndex', collection: 'roles', layout: 'index', eyebrow: 'Open roles', heading: 'Roles we are hiring for' },
    {
      blockType: 'ctaBand',
      heading: 'No role that fits?',
      body: 'Tell us about yourself anyway. We keep in touch with good people for when the right role comes up.',
      primaryCta: { label: 'Register your interest', href: '/contact' },
      image: token('media', mediaKey('team-meeting')),
    },
  ]
}

export const COMPANY_LAYOUTS: Record<string, () => Record<string, unknown>[]> = {
  about,
  'how-we-work': howWeWork,
  team,
  'case-studies': caseStudies,
  careers,
}
