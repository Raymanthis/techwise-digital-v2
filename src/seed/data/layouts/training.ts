import { token } from '../../core'
import { trainingFaqKeys } from '../faqs'
import { mediaKey } from '../media'

/*
 * Training lane (PRD §6.5 to §6.7): the Training hub, Team training, and the Booking and Booking confirmed pages.
 * Copy is new (origin "new"), in the PRD §2 voice; it makes no claim about dates, prices or trainers, which come from
 * the course and session records. Site copy has no course-page or booking group yet, so their words live on the
 * Booking page as Facts grid blocks named "Words: …" (title = key the site looks up, line = the text shown).
 */

const BOOK_A_CALL = { label: 'Book a call', href: '/contact#book' }
const SEND_AN_ENQUIRY = { label: 'Send an enquiry', href: '/contact' }

const words = (name: string, entries: Record<string, string>) => ({
  blockType: 'factsGrid',
  blockName: name,
  heading: name,
  items: Object.entries(entries).map(([title, line]) => ({ title, line })),
})

function trainingHub(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      eyebrow: 'Training',
      heading: 'Expert-led Microsoft and AI training',
      lead: 'Live online courses that leave you able to do the work, not just talk about it. Pick a course, choose a date and book your place in a couple of minutes.',
      primaryCta: { label: 'See the courses', href: '#courses' },
      secondaryCta: { label: 'Training for your team', href: '/training/teams' },
    },
    { blockType: 'faq', heading: 'Questions about booking and training', faqs: trainingFaqKeys().map((k) => token('faqs', k)) },
    {
      blockType: 'formEmbed',
      blockName: 'Register interest',
      form: 'register-interest',
      heading: 'Can’t see a date that works?',
      intro: 'Tell us which course you are interested in and we will let you know as soon as a new date opens, before it goes on the site.',
    },
    {
      blockType: 'ctaBand',
      eyebrow: 'Team and private training',
      heading: 'Training a whole team?',
      body: 'We run any course as a private session for your organisation, online or at your office, and we can shape the content around the tools you already use.',
      primaryCta: { label: 'Team training', href: '/training/teams' },
      secondaryCta: SEND_AN_ENQUIRY,
      image: token('media', mediaKey('workshop')),
    },
    {
      blockType: 'ctaBand',
      heading: 'Not sure which course is right for you?',
      body: 'Tell us what you or your team need to be able to do, and we will point you at the right course or tell you honestly if none of them fits.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
    },
  ]
}

function teamTraining(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      eyebrow: 'Training',
      heading: 'Team and private training',
      lead: 'Any of our courses, run just for your people, online or at your office, on dates that suit you. Or a session built around the systems your team actually uses.',
      primaryCta: { label: 'Ask about team training', href: '#enquire' },
      secondaryCta: { label: 'See the courses', href: '/training#courses' },
    },
    {
      blockType: 'formEmbed',
      form: 'team-training',
      heading: 'Tell us about your team',
      intro: 'How many people, which topic and roughly when. We will come back with a suggested plan and a price.',
    },
    {
      blockType: 'ctaBand',
      heading: 'Would you rather talk it through?',
      body: 'Book a short call and we will help you work out what your team needs.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
      image: token('media', mediaKey('workshop')),
    },
  ]
}

function booking(): Record<string, unknown>[] {
  return [
    words('Words: course directory', {
      eyebrow: 'Our courses',
      heading: 'Choose a course.',
      intro: 'Every course is taught live online by a working Microsoft specialist. Prices exclude VAT.',
      noDates: 'New dates coming soon',
      viewCourse: 'View course',
    }),
    words('Words: course page', {
      level: 'Level',
      format: 'Format',
      duration: 'Duration',
      price: 'Price',
      priceNote: 'per person, plus VAT',
      nextDate: 'Next date',
      enrol: 'Enrol now',
      datesHeading: 'Dates and booking',
      datesIntro: 'All times are UK time. Choose a date to book your place.',
      noDates: 'There are no dates scheduled at the moment. Register your interest and we will tell you when the next one is set.',
      bookDate: 'Book this date',
      statusOpen: 'Places available',
      statusFull: 'Full',
      statusClosed: 'Booking closed',
      ukTime: 'UK time',
      outcomesHeading: 'What you will learn',
      whoForHeading: 'Who it is for',
      outlineHeading: 'Course outline',
      prerequisitesHeading: 'Before you start',
      includedHeading: 'What is included',
      trainerHeading: 'Your trainer',
      faqHeading: 'Questions about this course',
      relatedHeading: 'Related courses',
      terms: 'Bookings are covered by our {terms}.',
      termsLabel: 'training terms',
      ctaHeading: 'Questions about {course}?',
      ctaBody: 'Ask us anything about the course, or about running it privately for your team.',
    }),
    words('Words: booking form', {
      heading: 'Book your place',
      lead: 'Tell us who is coming. We hold the places while you complete your booking.',
      summaryHeading: 'Your session',
      buyerHeading: 'Your details',
      nameLabel: 'Full name',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      companyLabel: 'Company',
      vatLabel: 'VAT number',
      invoiceLabel: 'Please send an invoice to my company',
      optional: 'optional',
      attendeesHeading: 'Who is attending',
      attendeesIntro: 'Add a name and email for each person. You can book up to {max} places on this date.',
      attendee: 'Attendee {n}',
      attendeeName: 'Name',
      attendeeEmail: 'Email',
      addAttendee: 'Add another attendee',
      removeAttendee: 'Remove attendee {n}',
      total: '{price} per person, plus VAT',
      terms: 'I accept the {terms}.',
      termsLabel: 'training terms',
      button: 'Hold my place',
      sending: 'Holding your place…',
      buttonNote: 'We hold your place now. Payment details follow by email.',
      noSession: 'That date is no longer available to book. Choose another date from the course page.',
      noSessionLink: 'See all courses',
      error_required: 'Please fill this in.',
      error_email: 'Please enter a valid email address.',
      error_tooLong: 'That is too long.',
      error_invalid: 'Please check this.',
      error_terms: 'Please accept the training terms to continue.',
      error_rate: 'Too many attempts. Please try again in an hour, or call us.',
      error_server: 'Something went wrong and your place was not held. Please try again, or call us.',
      error_closed: 'This date can no longer be booked. Please choose another date.',
      error_seats: 'Only {left} places are left on this date. Remove an attendee to continue.',
      courseLabel: 'Course',
      dateLabel: 'Date',
      timeLabel: 'Time',
      formatLabel: 'Format',
      attendeesLabel: 'Attendees',
      addToCalendar: 'Add to calendar',
    }),
  ]
}

function confirmed(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      eyebrow: 'Booking',
      heading: 'Your place is held',
      lead: 'Thank you. We have held your place on the course. Payment has not been taken yet: we will email you the payment details shortly, and your booking is confirmed once payment is received.',
    },
    {
      blockType: 'ctaBand',
      heading: 'What happens next',
      body: 'Look out for our email with the payment details. Once you have paid, we send a confirmation, and the joining link arrives before the session. If anything is wrong with your booking, reply to the email or call us.',
      primaryCta: { label: 'Back to training', href: '/training' },
      secondaryCta: SEND_AN_ENQUIRY,
    },
  ]
}

/** Page layouts owned by the training lane, keyed by Pages slug. */
export const TRAINING_LAYOUTS: Record<string, () => Record<string, unknown>[]> = {
  training: trainingHub,
  teams: teamTraining,
  booking,
  confirmed,
}
