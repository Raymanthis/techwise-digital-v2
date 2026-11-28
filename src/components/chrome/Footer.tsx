import { InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from '@/components/icons/Social'
import Link from 'next/link'

import { Logo } from '@/components/brand/Logo'
import { NewsletterForm } from '@/components/chrome/NewsletterForm'

export type FooterData = {
  positioning: string
  address: string[]
  phone: string
  email: string
  socials: { linkedin: string; x: string; instagram: string; youtube: string }
  columns: { title: string; links: { label: string; href: string }[] }[]
  legal: { label: string; href: string }[]
  legalLine: string
  year: number
  legalName: string
}

export function Footer({ data }: { data: FooterData }) {
  const social = [
    { href: data.socials.linkedin, label: 'LinkedIn', icon: <LinkedinIcon size={15} /> },
    { href: data.socials.x, label: 'X', icon: <XIcon size={15} /> },
    { href: data.socials.instagram, label: 'Instagram', icon: <InstagramIcon size={15} /> },
    { href: data.socials.youtube, label: 'YouTube', icon: <YoutubeIcon size={15} /> },
  ]
  return (
    <footer id="footer" className="surface-ink">
      {/* Newsletter band */}
      <div className="border-b hairline">
        <div className="wrap grid gap-8 py-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="eyebrow caps-micro">Newsletter</span>
            <p className="mt-4 text-h3 font-display">One practical Microsoft tip a month. No sales emails.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3 lg:pr-6">
          <Logo variant="stacked" tone="dark" size={40} />
          <p className="mt-6 muted max-w-[34ch]">{data.positioning}</p>
          <address className="mt-6 not-italic text-[15px] leading-relaxed">
            {data.address.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <p className="mt-4 text-[15px] leading-relaxed">
            <a href={`tel:${data.phone.replace(/\s/g, '')}`} className="prose-link no-underline hover:underline">{data.phone}</a>
            <br />
            <a href={`mailto:${data.email}`} className="prose-link no-underline hover:underline">{data.email}</a>
          </p>
          <ul className="mt-6 flex gap-1.5">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="sq-btn" aria-label={`TechWise Digital on ${s.label}`}>{s.icon}</a>
              </li>
            ))}
          </ul>
        </div>
        {data.columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="lg:col-span-2 first-of-type:lg:col-span-3">
            <p className="caps-micro muted mb-5">{c.title}</p>
            <ul className="grid gap-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[15px] text-on-dark-muted hover:text-on-dark transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="surface-ink-950">
        <div className="wrap py-6 grid gap-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 caps-micro text-on-dark-muted">
            {data.legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-on-dark">{l.label}</Link>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-on-dark-muted leading-relaxed">{data.legalLine}</p>
          <p className="text-[13px] text-on-dark-muted">
            © {data.year} {data.legalName} | Powered by{' '}
            <a href="https://raymanthis.com" target="_blank" rel="noopener" className="font-semibold text-on-dark underline decoration-accent underline-offset-4 decoration-2">
              Raymanthis
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
