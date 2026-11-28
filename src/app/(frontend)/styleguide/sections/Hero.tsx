import { Play } from 'lucide-react'
import Link from 'next/link'

import { Header } from '@/components/chrome/Header'
import { ButtonLink } from '@/components/ui/Button'

import { HEADER, img } from '../data'

/** The reference's first screen, made TechWise's: header over the photo, two-line headline, two buttons, corner card. */
export function HeroDemo() {
  return (
    <div className="relative surface-photo text-on-dark min-h-[min(900px,100svh)] flex flex-col overflow-hidden">
      <div className="absolute inset-0 photo scrim-hero">
        <img src={img('hero')} alt="" className="object-[60%_40%]" />
      </div>
      <Header data={HEADER} />
      <div className="relative z-10 wrap flex-1 flex flex-col justify-end pb-14 pt-48">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h1 className="text-display max-w-[14ch]">Microsoft technology that fits how you work.</h1>
            <p className="mt-6 max-w-[46ch] text-lead text-on-dark-muted">
              We design, build and look after Microsoft 365, Power Platform, Dynamics 365 and custom software for UK businesses — from our office in Manchester since 2016.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact#book">Book a call</ButtonLink>
              <ButtonLink href="/services" variant="ghost">Explore services</ButtonLink>
            </div>
          </div>
          <Link href="/training/microsoft-power-platform-fundamentals" className="lg:col-span-3 lg:col-start-10 group justify-self-end w-full max-w-[240px] border p-1.5" style={{ borderColor: 'color-mix(in srgb, var(--on-dark) 18%, transparent)', background: 'color-mix(in srgb, var(--ink-900) 50%, transparent)', backdropFilter: 'blur(8px)' }}>
            <span className="relative block aspect-[16/9] photo">
              <img src={img('instructor')} alt="" />
              <span className="absolute inset-0 z-10 grid place-items-center" aria-hidden>
                <span className="icon-tile"><Play /></span>
              </span>
            </span>
            <span className="block text-center caps-micro py-2.5">Next course · 14 Jan</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
