import type { Inputs } from '../inputs'

/** Site switches, at the schema's defaults but written down so a fresh database has a saved row. Form routing is left for the client. */
export function buildSwitches(): Record<string, unknown> {
  return {
    firstLoadScreen: true,
    assistant: false,
    bookingOpen: true,
    bookingCutoffHours: 24,
    showSalaryDefault: false,
    forms: { newsletterMode: 'store' },
  }
}

/** SEO defaults. The default description is Phase 3 copy, so it stays empty. */
export function buildSeoDefaults(inputs: Inputs): Record<string, unknown> {
  return {
    siteName: inputs.factSheet.tradingName.value,
    titleTemplate: `%s | ${inputs.factSheet.tradingName.value}`,
    shareCard: { headline: inputs.factSheet.tagline.value },
  }
}

/** The words the site's built-in parts use (cookies, newsletter, 404, loaders, card labels), as first written. */
export function buildSiteCopy(): Record<string, unknown> {
  return {
    cookieNotice: {
      title: 'Cookies, briefly.',
      body: 'We use a few to run the site. With your OK we’d also count visits to improve our pages. Nothing optional loads until you choose.',
      accept: 'Accept all',
      reject: 'Reject all',
      choose: 'Choose cookies',
    },
    cookiePrefs: {
      title: 'Cookie settings',
      necessary: { title: 'Strictly necessary', line: 'Keep the site secure, remember your cookie choice and make bookings work. Always on.' },
      analytics: { title: 'Analytics', line: 'Anonymous counts of which pages are read, so we can improve them. Nothing loads until you agree.' },
      media: { title: 'Embeds and media', line: 'Videos and the booking calendar from other services, which may set their own cookies.' },
      marketing: { title: 'Marketing', line: 'Measures whether our LinkedIn adverts bring people here. Off unless you turn it on.' },
      alwaysOn: 'Always on',
      rejectAll: 'Reject all',
      save: 'Save choices',
      acceptAll: 'Accept all',
      close: 'Close cookie settings',
    },
    newsletter: {
      emailLabel: 'Email address',
      placeholder: 'Your work email',
      button: 'Subscribe',
      consent: 'I agree to receive the TechWise newsletter and can unsubscribe at any time. See our {privacy}.',
      privacyLabel: 'privacy notice',
      privacyHref: '/privacy',
      success: 'Thanks — check your inbox to confirm your subscription.',
    },
    notFound: {
      eyebrow: '404',
      heading: 'This page isn’t here.',
      body: 'It may have moved when the site was rebuilt. These are good places to pick up from.',
      links: [
        { label: 'Services', href: '/services' },
        { label: 'Platforms', href: '/platforms' },
        { label: 'Industries', href: '/industries' },
        { label: 'Training', href: '/training' },
      ],
    },
    loaders: { skip: 'Skip', loading: 'Loading' },
    labels: {
      skipToContent: 'Skip to content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      menu: 'Menu',
      homeLink: 'TechWise Digital, home',
      nextCourse: 'Next course · {date}',
      since: 'Since {year}',
      reviews: '{rating} from {count} {source} reviews',
      exploreService: 'Explore {title}',
      step: 'Step {n}',
      caseStudy: 'Case study',
      readCaseStudy: 'Read the case study',
      nextDate: 'Next date',
      duration: 'Duration',
      seatsLeft: '{left} of {capacity} seats left',
      seatsFull: 'Full — join the waitlist',
      vat: '+ VAT',
      enrol: 'Enrol now',
      waitlist: 'Join the waitlist',
      registerInterest: 'Register interest',
      registerInterestHref: '/training#register-interest',
      registerInterestNote: 'Dates and prices confirmed soon',
      readTime: '{n} min read',
      allOf: 'All {section}',
    },
  }
}
