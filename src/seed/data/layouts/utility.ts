import { loadInputs } from '../../inputs'
import { markdownToLexical } from '../lexical'

/*
 * Page layouts owned by the utility lane (Contact, Insights, Search, Sitemap and the five legal pages), keyed by
 * Pages slug. The copy is new (origin "new"), written in the PRD section 2 voice. The legal pages are DRAFTS from
 * standard UK templates for the client's legal review (PRD section 6.14): company name, address, phone and emails
 * come from the fact sheet, and nothing else about the company (number, VAT, DPO) is stated.
 */

const BOOK_A_CALL = { label: 'Book a call', href: '/contact#book' }
const SEND_AN_ENQUIRY = { label: 'Send an enquiry', href: '/contact' }

/** The provenance note the legal pages should carry (pages.ts writes the note; the orchestrator wires this in). */
export const UTILITY_PROVENANCE: Record<string, string> = Object.fromEntries(
  ['privacy', 'cookies', 'terms', 'training-terms', 'accessibility'].map((slug) => [
    slug,
    'DRAFT for the client’s legal review: written from standard UK templates to match what the site does (PRD section 6.14). Not legal advice; the client approves the wording before launch.',
  ]),
)

type Facts = { company: string; trading: string; address: string; phone: string; email: string; privacy: string; training: string; trainingPhone: string; domain: string }

let cached: Facts | null = null
function facts(): Facts {
  if (cached) return cached
  const f = loadInputs().factSheet as unknown as Record<string, { value?: unknown } & Record<string, { value?: unknown }>>
  const v = (g: { value?: unknown } | undefined) => (typeof g?.value === 'string' ? g.value : '')
  cached = {
    company: v(f.registeredName),
    trading: v(f.tradingName),
    address: v(f.tradingAddress),
    phone: v(f.mainPhone),
    trainingPhone: v(f.trainingPhone),
    email: v(f.emails?.enquiries),
    privacy: v(f.emails?.privacy),
    training: v(f.emails?.training),
    domain: v(f.domain),
  }
  return cached
}

const hero = (heading: string, lead: string, extra: Record<string, unknown> = {}) => ({ blockType: 'hero', variant: 'plain', heading, lead, ...extra })
const prose = (markdown: string, blockName?: string) => ({ blockType: 'richText', variant: 'prose', content: markdownToLexical(markdown), ...(blockName ? { blockName } : {}) })

function contact(): Record<string, unknown>[] {
  return [
    hero('Contact', 'Tell us what you need, or ask us to call you. Either way, a person in our Manchester team reads it and replies.', {
      primaryCta: { label: 'Send an enquiry', href: '#enquire' },
      secondaryCta: { label: 'Book a call', href: '#book' },
    }),
    {
      blockType: 'formEmbed',
      form: 'enquiry',
      blockName: 'enquire',
      heading: 'Send an enquiry',
      intro: 'A few lines are enough. Tell us what you are trying to fix or build, and we will reply with an honest view on where to start.',
    },
    {
      blockType: 'formEmbed',
      form: 'callback',
      blockName: 'book',
      heading: 'Book a call',
      intro: 'Prefer to talk it through? Leave your name and number and we will ring you back to find a time that suits you.',
    },
    { blockType: 'map', heading: 'Visit the office', showContact: true, blockName: 'visit' },
  ]
}

function insights(): Record<string, unknown>[] {
  return [
    hero('Insights', 'Plain-English guides to the Microsoft tools you already pay for, and how to get more from them.'),
    { blockType: 'latestArticles', limit: 24, layout: 'cards', eyebrow: 'Latest', heading: 'Guides and articles' },
    {
      blockType: 'ctaBand',
      heading: 'Got a question we have not answered?',
      body: 'Tell us what you are working on and we will point you in the right direction, even if the answer is not us.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
    },
  ]
}

function search(): Record<string, unknown>[] {
  return [
    hero('Search', 'Find a service, platform, sector, course or article.'),
    prose('## Nothing matched that search\nTry a shorter word or a product name, such as Teams or Power BI. Or start with one of our services below.', 'no-results'),
    { blockType: 'collectionIndex', collection: 'services', layout: 'index', eyebrow: 'Our services', heading: 'Start with what you need' },
    {
      blockType: 'ctaBand',
      heading: 'Still not sure where to look?',
      body: 'Tell us what you need in your own words and we will point you to the right person.',
      primaryCta: SEND_AN_ENQUIRY,
      secondaryCta: BOOK_A_CALL,
    },
  ]
}

function sitemap(): Record<string, unknown>[] {
  return [hero('Sitemap', 'Every page on the site, in one place.')]
}

function privacy(): Record<string, unknown>[] {
  const f = facts()
  return [
    hero('Privacy notice', `How ${f.trading} collects, uses and protects your personal data.`),
    prose(`## Who we are
${f.company} (trading as ${f.trading}) is the controller of the personal data described in this notice. You can write to us at ${f.address}, email [${f.privacy}](mailto:${f.privacy}) or call ${f.phone}.
We follow the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
## What we collect
- Enquiries and call-back requests: your name, email address, phone number, company, the topic you choose and your message.
- Training bookings: the name, email and company of each delegate, the booker’s billing details, and anything you tell us about access needs. Card payments are taken by Stripe; we never see or store your full card number.
- Team training and register-interest requests: your contact details, the course and the details of your team’s needs.
- Job applications: your contact details, CV and anything else you choose to send.
- Newsletter: your email address, if you sign up.
- Technical data: to stop spam and abuse we keep a one-way code made from your network address, never the address itself.
## Why we use it, and our lawful basis
- To reply to your enquiry and give you a quote: legitimate interests and steps you ask us to take before a contract.
- To deliver training you have booked, send joining details and issue certificates: contract.
- To keep accounts and invoices: legal obligation.
- To send the newsletter: consent, which you can withdraw at any time using the link in every email.
- To keep the site secure and free of spam: legitimate interests.
## Who we share it with
We use trusted suppliers to run the site and our services, under contracts that require them to protect your data: our website host and storage provider, our email provider, and Stripe for payments. The office map on our Contact page loads map tiles from OpenStreetMap, which receives your network address to send them. We do not sell your data, and we only share it with others where the law requires us to.
## International transfers
Some suppliers may process data outside the UK. Where they do, we rely on UK adequacy regulations or the UK International Data Transfer Agreement or Addendum to keep it protected.
## How long we keep it
- Enquiries that do not lead to work: up to two years from our last contact.
- Training and customer records: six years after the end of the financial year they relate to, for tax and accounting.
- Unsuccessful job applications: six months, unless you ask us to keep them longer.
- Newsletter subscriptions: until you unsubscribe.
## Your rights
You have the right to ask for a copy of your data, to have it corrected or deleted, to restrict or object to how we use it, to move it to another provider, and to withdraw consent at any time. Email [${f.privacy}](mailto:${f.privacy}) and we will reply within one month.
If you are unhappy with how we have handled your data, please tell us first. You can also complain to the Information Commissioner’s Office at [ico.org.uk](https://ico.org.uk/make-a-complaint/) or on 0303 123 1113.
## Cookies
How we use cookies and similar storage is set out in our [cookie policy](/cookies).
## Changes to this notice
We will update this notice when the way we use data changes, and show the new version on this page.`),
  ]
}

function cookies(): Record<string, unknown>[] {
  const f = facts()
  return [
    hero('Cookie policy', 'What we store on your device, why, and how to change your choice.'),
    prose(`## What cookies are
Cookies are small files a website stores on your device. Similar technology, such as your browser’s local storage, works the same way. Under the Privacy and Electronic Communications Regulations (PECR) we only use storage that is strictly necessary unless you agree to more.
## What we use before you choose
- Your cookie choice: when you accept, reject or save your preferences, we record that choice in your browser’s local storage so we do not ask again on every page. It holds only your choices and the date you made them.
- Security and spam protection: our forms may use a short-lived check to tell people from automated spam.
- Staff sign-in: if you are a member of the ${f.trading} team signed in to the site’s admin, a sign-in cookie keeps you logged in. Visitors never receive it.
These are strictly necessary for the site to work, so they do not need your consent.
## What we only use with your consent
Our cookie panel has settings for analytics, embedded media and marketing. At the time of writing we do not run analytics or marketing tools. If we add any, they will stay off until you allow them, and we will list them on this page.
## Other sites
- Map: the office map on our Contact page loads map tiles from OpenStreetMap. It does not set cookies, but OpenStreetMap receives your network address to send the tiles.
- Payments: when you pay for training you go to Stripe’s secure checkout, which sets its own cookies to process the payment and prevent fraud. See [Stripe’s cookie policy](https://stripe.com/cookies-policy/legal).
## Changing your choice
Use the “Manage cookies” link in the footer of any page to change your choice at any time. You can also clear cookies and site data in your browser’s settings.
## Questions
Email [${f.privacy}](mailto:${f.privacy}). Our [privacy notice](/privacy) explains how we look after personal data.`),
  ]
}

function terms(): Record<string, unknown>[] {
  const f = facts()
  return [
    hero('Website terms', `The terms for using the ${f.trading} website.`),
    prose(`## About these terms
This website at ${f.domain} is run by ${f.company} (trading as ${f.trading}), ${f.address}. By using it you accept these terms. If you do not agree, please do not use the site.
## Using the site
You may view, download and print pages for your own use or your organisation’s. You must not misuse the site: that includes trying to get unauthorised access, introducing malicious code, or sending spam through our forms.
## Information on the site
We write our pages and guides to be accurate and useful, but they are general information, not advice for your situation. Product names, features and prices from Microsoft and other suppliers change; check with us before relying on them. Prices for our own services and training are confirmed in writing before you commit.
## Our content
The text, design, logo and images on the site belong to us or are used under licence. You may quote short passages with a link back to the page. Microsoft and its product names are trademarks of the Microsoft group of companies.
## Links to other sites
Where we link to other websites, we do so for your information. We are not responsible for their content.
## Our liability
Nothing in these terms limits liability that cannot be limited by law, including for death or personal injury caused by negligence, or for fraud. Otherwise, we are not liable for any loss arising from your use of the site or reliance on its content. Work we do for you is covered by the agreement we make with you for that work, and booked training by our [training terms](/training-terms).
## Changes
We may update these terms from time to time. The version on this page applies when you use the site.
## Law
These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction.
## Contact
Email [${f.email}](mailto:${f.email}) or call ${f.phone}.`),
  ]
}

function trainingTerms(): Record<string, unknown>[] {
  const f = facts()
  return [
    hero('Training terms', 'How booking, payment, changes and refunds work for our courses.'),
    prose(`## Who these terms are between
These terms apply when you book a place on a course run by ${f.company} (trading as ${f.trading}). “You” means the person or organisation making the booking. Please read them before you pay.
## Booking
- You can book online and pay by card, or ask us to arrange a booking for your team.
- Your place is confirmed when payment is taken and you receive our confirmation email.
- Please give us the correct name and email for each delegate. Joining details and certificates are sent to those addresses.
## Prices and payment
- Prices are shown on each course page, with VAT shown where it applies.
- Card payments are taken securely by Stripe when you book. A VAT invoice is sent with your confirmation.
- For team bookings arranged with us, we confirm the price and how to pay in writing before the course.
## If you need to cancel
- More than 14 days before the course starts: a full refund.
- Between 14 and 7 days before: a 50% refund, or move to a later date at no charge.
- Less than 7 days before, or if the delegate does not attend: no refund, but you may send a colleague in your place.
Tell us by email at [${f.training}](mailto:${f.training}). Refunds go back to the card you paid with, usually within 10 working days.
## Your right to cancel as a consumer
If you book as a private individual, you have 14 days from booking to cancel and receive a full refund under the Consumer Contracts Regulations 2013. If the course starts within those 14 days and you asked us to begin, we may keep a proportionate amount for any part already delivered.
## Transfers and substitutions
You can send a colleague in your place at any time at no cost: just tell us their name and email before the course. You can move to another date of the same course once, free of charge, if you tell us more than 7 days before the start.
## If we change or cancel a course
We may need to change a trainer, venue or time, or cancel a course if too few people book or for reasons outside our control. If we cancel, we will offer you another date or a full refund. We are not responsible for other costs, such as travel or accommodation, so please book refundable options.
## Online courses and joining links
For live online courses we send a joining link to each delegate before the course. Joining links are for the named delegate only; please do not share or record sessions. Delegates need a reliable internet connection, a browser or Microsoft Teams, a microphone and, ideally, a second screen.
## Certificates
Each delegate who attends the whole course receives a certificate of completion by email. Our certificates confirm attendance; they are not Microsoft certification exams unless the course page says so.
## Access needs
Tell us about any access needs when you book and we will make reasonable adjustments.
## Course materials
Materials are for the delegate’s own use and must not be copied or shared outside your organisation.
## Our liability
Nothing in these terms limits liability that cannot be limited by law. Otherwise our total liability for a booking is limited to the price paid for it.
## Law and contact
These terms are governed by the law of England and Wales. Questions about a booking: [${f.training}](mailto:${f.training}) or ${f.trainingPhone}.`),
  ]
}

function accessibility(): Record<string, unknown>[] {
  const f = facts()
  return [
    hero('Accessibility statement', 'How we make this website work for as many people as possible.'),
    prose(`## Our aim
${f.trading} wants everyone to be able to use this website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
## What we have done
- Text and buttons meet WCAG colour contrast on light and dark backgrounds.
- You can reach every link, menu, form and button with a keyboard, and you can see where you are.
- Pages use proper headings, landmarks and labels, so screen readers can find their way around.
- Form fields have visible labels, and errors are explained in words next to the field.
- Animation is kept short and turns off if your device asks for reduced motion.
- You can zoom to 400% without losing content, and text stays readable on small screens.
## Known limitations
- The office map on our Contact page is visual only; the address, phone number and email are written next to it.
We are working through these and will update this page as we fix them.
## Feedback and other formats
If you find something on the site hard to use, or need information in a different format such as large print or plain text, email [${f.email}](mailto:${f.email}) or call ${f.phone}. Tell us the page address and what went wrong, and we will reply within five working days.
## How we test
We check pages with automated tools and by hand with a keyboard and a screen reader as we build them. This statement will be reviewed after a full audit before launch.`),
  ]
}

export const UTILITY_LAYOUTS: Record<string, () => Record<string, unknown>[]> = {
  contact,
  insights,
  search,
  sitemap,
  privacy,
  cookies,
  terms,
  'training-terms': trainingTerms,
  accessibility,
}
