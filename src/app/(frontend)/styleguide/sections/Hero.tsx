import { PhotoHero } from '@/components/patterns/PhotoHero'

import { img } from '../data'

/** The reference's first screen, made TechWise's: the site header lies over it, two-line headline, two buttons, corner card. */
export function HeroDemo() {
  return (
    <PhotoHero
      image={{ src: img('hero'), alt: 'Colleagues at their screens in a bright open-plan office', focal: { x: 60, y: 40 } }}
      heading="Microsoft technology that fits how you work."
      lead="We design, build and look after Microsoft 365, Power Platform, Dynamics 365 and custom software for UK businesses — from our office in Manchester since 2016."
      primary={{ label: 'Book a call', href: '/contact#book' }}
      secondary={{ label: 'Explore services', href: '/services' }}
      corner={{
        href: '/training/power-platform-fundamentals',
        caption: 'Next course · 14 Jan',
        label: 'Power Platform Fundamentals',
        image: { src: img('instructor'), alt: '' },
      }}
    />
  )
}
