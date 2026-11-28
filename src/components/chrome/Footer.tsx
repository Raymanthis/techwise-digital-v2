import Link from 'next/link'
import type { ReactNode } from 'react'

import { Logo } from '@/components/brand/Logo'
import { ManageCookiesButton } from '@/components/chrome/CookieConsent'
import { NewsletterForm, type NewsletterCopy } from '@/components/chrome/NewsletterForm'
import { InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from '@/components/icons/Social'

export type FooterData = {
  newsletter?: { eyebrow?: string; heading?: string; form: NewsletterCopy }
  homeLabel?: string
  positioning?: string
  address?: string[]
  phone?: string
  email?: string
  socials?: { network: string; href: string }[]
  columns: { title: string; links: { label: string; href: string }[] }[]
  legal: { label: string; href: string }[]
  legalLine?: string
  year: number
  legalName?: string
}

const SOCIAL: Record<string, { label: string; icon: ReactNode }> = {
  linkedin: { label: 'LinkedIn', icon: <LinkedinIcon size={15} /> },
  x: { label: 'X', icon: <XIcon size={15} /> },
  twitter: { label: 'X', icon: <XIcon size={15} /> },
  instagram: { label: 'Instagram', icon: <InstagramIcon size={15} /> },
  youtube: { label: 'YouTube', icon: <YoutubeIcon size={15} /> },
}

/** The `#manage-cookies` legal link reopens the cookie settings instead of navigating. */
const MANAGE_COOKIES = '#manage-cookies'

export function Footer({ data }: { data: FooterData }) {
  const socials = (data.socials ?? []).flatMap((s) => {
    const known = SOCIAL[s.network.toLowerCase()]
    return known ? [{ ...known, href: s.href }] : []
  })
  const hasContact = Boolean(data.address?.length || data.phone || data.email)

  return (
    <footer id="footer" className="surface-ink">
      {data.newsletter?.heading && (
        <div className="border-b hairline">
          <div className="wrap grid gap-8 py-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              {data.newsletter.eyebrow && <span className="eyebrow caps-micro">{data.newsletter.eyebrow}</span>}
              <p className="mt-4 text-h3 font-display">{data.newsletter.heading}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <NewsletterForm copy={data.newsletter.form} />
            </div>
          </div>
        </div>
      )}

      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-3 lg:pr-6">
          <Link href="/" aria-label={data.homeLabel} className="inline-block">
            <Logo variant="stacked" tone="dark" size={40} />
          </Link>
          {data.positioning && <p className="mt-6 muted max-w-[34ch]">{data.positioning}</p>}
          {hasContact && (
            <address className="mt-6 not-italic text-[15px] leading-relaxed">
              {data.address?.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              {(data.phone || data.email) && (
                <span className={`block ${data.address?.length ? 'mt-4' : ''}`}>
                  {data.phone && (
                    <a href={`tel:${data.phone.replace(/[^\d+]/g, '')}`} className="block hover:underline underline-offset-4">
                      {data.phone}
                    </a>
                  )}
                  {data.email && (
                    <a href={`mailto:${data.email}`} className="block hover:underline underline-offset-4">
                      {data.email}
                    </a>
                  )}
                </span>
              )}
            </address>
          )}
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-1.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="sq-btn" aria-label={`TechWise Digital on ${s.label}`} target="_blank" rel="noopener noreferrer">
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {data.columns.map((c, i) => (
          <nav key={c.title} aria-label={c.title} className={i === 0 ? 'lg:col-span-3' : 'lg:col-span-2'}>
            <p className="caps-micro muted mb-5">{c.title}</p>
            <ul className="grid gap-2.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-on-dark-muted hover:text-on-dark transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="surface-ink-950">
        <div className="wrap py-6 grid gap-4">
          {data.legal.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 gap-y-2 caps-micro text-on-dark-muted">
              {data.legal.map((l) => (
                <li key={l.label}>
                  {l.href === MANAGE_COOKIES ? (
                    <ManageCookiesButton className="caps-micro hover:text-on-dark">{l.label}</ManageCookiesButton>
                  ) : (
                    <Link href={l.href} className="hover:text-on-dark">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
          {data.legalLine && <p className="text-[13px] text-on-dark-muted leading-relaxed max-w-[110ch]">{data.legalLine}</p>}
          <p className="text-[13px] text-on-dark-muted">
            © {data.year}
            {data.legalName ? ` ${data.legalName}` : ''} | Powered by{' '}
            <a href="https://raymanthis.com" target="_blank" rel="noopener" className="font-semibold text-on-dark underline decoration-accent underline-offset-4 decoration-2">
              Raymanthis
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
