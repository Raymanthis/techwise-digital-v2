'use client'

import { ChevronDown, Mail, Menu, Phone, Search, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { Logo } from '@/components/brand/Logo'
import { LinkedinIcon } from '@/components/icons/Social'
import { ButtonLink, Prompt } from '@/components/ui/Button'
import type { ImageData } from '@/lib/view/image'

export type MegaLink = { label: string; href: string; summary?: string }
export type MegaData = {
  introTitle: string
  introLine?: string
  hubLabel: string
  hubHref: string
  columns: { title: string; links: MegaLink[] }[]
  featured: { eyebrow?: string; title: string; href: string; image: ImageData | null } | null
  action: { label: string; href: string } | null
}
export type NavItem = { label: string; href: string; mega?: MegaData }
export type HeaderData = {
  utility: {
    phone?: string
    email?: string
    notice?: { text: string; linkLabel?: string; href?: string }
    linkedin?: string
  }
  nav: NavItem[]
  cta?: { label: string; href: string }
  /** Link and label for the search button. Omitted when the site has no search page. */
  search?: { href: string; label: string }
  /** Words read out by screen readers, from Site copy. */
  labels: { home?: string; openMenu?: string; closeMenu?: string; menu?: string }
}

const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
const isCurrent = (pathname: string, href: string) => href !== '/' && (pathname === href || pathname.startsWith(`${href}/`))

/**
 * The site header. Utility bar (desktop only) scrolls away; the primary bar stays, shrinks 64 → 56 px and turns
 * solid ink once the page has scrolled past a photo hero (`[data-hero]`). Pages without a hero get the solid bar
 * from the first paint (CSS `:has`, no flash). Mega menus open on hover (120 ms), click and keyboard; Escape or an
 * outside click closes them and focus returns to the trigger. `contained` renders it in place (style guide).
 */
export function Header({ data, contained = false, defaultOpen }: { data: HeaderData; contained?: boolean; defaultOpen?: string }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const root = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const uid = useId()
  const pathname = usePathname()

  // Close everything on navigation.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(null)
    setMobile(false)
  }

  useEffect(() => {
    if (contained) return
    const measure = () => {
      setScrolled(window.scrollY > 8)
      const hero = document.querySelector<HTMLElement>('[data-hero]')
      const bar = root.current?.querySelector<HTMLElement>('.site-bar')
      if (!hero || !bar) return setPastHero(true)
      setPastHero(hero.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom)
    }
    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [contained, pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const trigger = root.current?.querySelector<HTMLButtonElement>(`[data-mega='${CSS.escape(open)}']`)
      setOpen(null)
      trigger?.focus()
    }
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  const hoverOpen = (label: string | null) => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(label), label ? 120 : 220)
  }

  const closeMobile = useCallback(() => {
    setMobile(false)
    menuButton.current?.focus()
  }, [])

  const solid = pastHero || !!open || mobile
  const { utility } = data

  return (
    <header
      ref={root}
      className={`site-header surface-photo ${contained ? 'is-contained' : ''}`}
      data-scrolled={scrolled || undefined}
      data-solid={solid || undefined}
      onPointerLeave={(e) => e.pointerType === 'mouse' && open && hoverOpen(null)}
    >
      {(utility.phone || utility.email || utility.notice?.text || utility.linkedin) && (
        <div className="site-utility surface-ink-950">
          <div className="wrap grid h-full grid-cols-[1fr_auto_1fr] items-center gap-6 caps-micro">
            <div className="flex items-center gap-5 text-on-dark-muted">
              {utility.phone && (
                <a href={tel(utility.phone)} className="inline-flex items-center gap-2 hover:text-on-dark">
                  <Phone size={12} aria-hidden />
                  {utility.phone}
                </a>
              )}
              {utility.email && (
                <a href={`mailto:${utility.email}`} className="inline-flex items-center gap-2 hover:text-on-dark">
                  <Mail size={12} aria-hidden />
                  {utility.email}
                </a>
              )}
            </div>
            {utility.notice?.text ? (
              <p className="text-on-dark-muted text-center">
                {utility.notice.text}
                {utility.notice.linkLabel && utility.notice.href && (
                  <>
                    {' · '}
                    <Link href={utility.notice.href} className="text-on-dark underline underline-offset-4 hover:decoration-accent">
                      {utility.notice.linkLabel}
                    </Link>
                  </>
                )}
              </p>
            ) : (
              <span />
            )}
            <div className="flex items-center justify-end gap-4 text-on-dark-muted">
              {utility.linkedin && (
                <a href={utility.linkedin} aria-label="TechWise Digital on LinkedIn" className="hover:text-on-dark" target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="site-bar">
        <div className="wrap flex h-full items-stretch">
          <Link href="/" className="site-cell flex items-center pr-6" aria-label={data.labels.home}>
            <Logo tone="dark" size={30} />
          </Link>
          {data.search && (
            <Link href={data.search.href} className="site-cell hidden lg:grid place-items-center w-14 text-on-dark-muted hover:text-on-dark" aria-label={data.search.label}>
              <Search size={16} aria-hidden />
            </Link>
          )}

          <nav aria-label="Main" className="hidden lg:flex flex-1 items-stretch justify-center">
            <ul className="flex items-stretch">
              {data.nav.map((item) => {
                const isOpen = open === item.label
                const current = isCurrent(pathname, item.href)
                return (
                  <li key={item.label} className="flex" onPointerEnter={(e) => e.pointerType === 'mouse' && hoverOpen(item.mega ? item.label : null)}>
                    {item.mega ? (
                      <>
                        <button
                          type="button"
                          data-mega={item.label}
                          aria-expanded={isOpen}
                          aria-controls={`${uid}-mega-${item.label}`}
                          aria-current={current ? 'page' : undefined}
                          className="nav-item caps-micro"
                          onClick={() => setOpen(isOpen ? null : item.label)}
                        >
                          {item.label}
                          <ChevronDown size={12} strokeWidth={2.4} className="transition-transform duration-[var(--motion-base)]" style={{ rotate: isOpen ? '180deg' : '0deg' }} aria-hidden />
                        </button>
                        <div id={`${uid}-mega-${item.label}`} className="site-mega surface-paper mega-in" hidden={!isOpen}>
                          {isOpen && <MegaPanel data={item.mega} />}
                        </div>
                      </>
                    ) : (
                      <Link href={item.href} className="nav-item caps-micro" aria-current={current ? 'page' : undefined}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            {data.search && (
              <Link href={data.search.href} className="lg:hidden grid place-items-center w-10 h-10 text-on-dark" aria-label={data.search.label}>
                <Search size={18} aria-hidden />
              </Link>
            )}
            {data.cta && (
              <ButtonLink href={data.cta.href} size="sm" className="hidden sm:inline-flex">
                {data.cta.label}
              </ButtonLink>
            )}
            <button
              ref={menuButton}
              type="button"
              className="lg:hidden sq-btn"
              style={{ width: 40, height: 40 }}
              aria-label={data.labels.openMenu}
              aria-expanded={mobile}
              aria-haspopup="dialog"
              onClick={() => setMobile(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </div>

      {mobile && <MobileNav data={data} onClose={closeMobile} />}
    </header>
  )
}

export function MegaPanel({ data }: { data: MegaData }) {
  const cols = data.columns.length
  const linkSpan = data.featured ? 'col-span-6' : 'col-span-9'
  return (
    <div className="wrap grid grid-cols-12 text-ink-900">
      <div className="col-span-3 py-10 pr-8 border-r hairline flex flex-col">
        <span className="eyebrow caps-micro">{data.introTitle}</span>
        {data.introLine && <p className="mt-4 text-h4 font-display">{data.introLine}</p>}
        <Link href={data.hubHref} className="action-link mt-5">
          <span>{data.hubLabel}</span>
          <Prompt />
        </Link>
        {data.action && (
          <div className="mt-auto pt-10">
            <ButtonLink href={data.action.href} variant="ink" size="sm">
              {data.action.label}
            </ButtonLink>
          </div>
        )}
      </div>
      <div className={`${linkSpan} grid`} style={{ gridTemplateColumns: `repeat(${Math.max(cols, 1)}, minmax(0, 1fr))` }}>
        {data.columns.map((g) => (
          <div key={g.title} className="py-10 px-6 border-r hairline min-w-0">
            <p className="caps-micro muted mb-4">{g.title}</p>
            <ul className="grid gap-0.5 -mx-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="mega-link">
                    <span className="min-w-0">
                      <span className="block text-[15px] font-medium leading-snug">{l.label}</span>
                      {l.summary && <span className="block text-[13px] leading-snug muted mt-0.5">{l.summary}</span>}
                    </span>
                    <Prompt />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {data.featured && (
        <Link href={data.featured.href} className="col-span-3 py-10 pl-8 group flex flex-col">
          {data.featured.image && (
            <span className="photo block aspect-[4/3] mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- CMS sizes via srcset */}
              <img src={data.featured.image.src} srcSet={data.featured.image.srcSet} sizes="300px" alt={data.featured.image.alt} loading="lazy" />
            </span>
          )}
          {data.featured.eyebrow && <span className="caps-micro muted block">{data.featured.eyebrow}</span>}
          <span className="mt-2 flex items-start justify-between gap-4 text-h4 font-display">
            {data.featured.title}
            <Prompt className="bg-ink-900 text-accent shrink-0" />
          </span>
        </Link>
      )}
    </div>
  )
}

/** Full-screen menu under 1024 px: an accordion per drop-down, contact and the call button fixed at the bottom. */
export function MobileNav({ data, onClose, contained = false }: { data: HeaderData; onClose?: () => void; contained?: boolean }) {
  const [section, setSection] = useState<string | null>(null)
  const panel = useRef<HTMLDivElement>(null)
  const uid = useId()

  useEffect(() => {
    if (contained) return
    const el = panel.current
    el?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const trap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose?.()
        return
      }
      if (e.key !== 'Tab' || !el) return
      const f = [...el.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter((n) => n.offsetParent !== null)
      if (!f.length) return
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault()
        f[f.length - 1].focus()
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault()
        f[0].focus()
      }
    }
    document.addEventListener('keydown', trap)
    return () => {
      document.removeEventListener('keydown', trap)
      html.style.overflow = prev
    }
  }, [contained, onClose])

  const { utility } = data
  return (
    <div
      ref={panel}
      role={contained ? undefined : 'dialog'}
      aria-modal={contained ? undefined : true}
      aria-label={data.labels.menu}
      className={`${contained ? 'relative h-full' : 'fixed inset-0 z-50'} surface-ink flex flex-col`}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-5 border-b hairline">
        <Link href="/" aria-label={data.labels.home} onClick={onClose}>
          <Logo tone="dark" size={28} />
        </Link>
        <button type="button" data-autofocus className="sq-btn" style={{ width: 40, height: 40 }} aria-label={data.labels.closeMenu} onClick={onClose}>
          <X />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto scroll-thin px-5">
        {data.nav.map((n) =>
          n.mega ? (
            <div key={n.label} className="acc-row">
              <button
                type="button"
                className="acc-btn"
                aria-expanded={section === n.label}
                aria-controls={`${uid}-${n.label}`}
                onClick={() => setSection(section === n.label ? null : n.label)}
              >
                <span className="text-h4 font-display">{n.label}</span>
                <span className="toggle-chip" aria-hidden>
                  <ChevronDown />
                </span>
              </button>
              <div className="acc-panel" id={`${uid}-${n.label}`}>
                <div>
                  <div className="pb-5 grid gap-5">
                    {n.mega.columns.map((g) => (
                      <div key={g.title}>
                        <p className="caps-micro text-on-dark-muted mb-2">{g.title}</p>
                        <ul className="grid">
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="block py-1.5 text-[15px] text-on-dark-muted hover:text-on-dark" tabIndex={section === n.label ? undefined : -1}>
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href={n.mega.hubHref} className="action-link text-accent" tabIndex={section === n.label ? undefined : -1}>
                      <span>{n.mega.hubLabel}</span>
                      <Prompt />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div key={n.label} className="acc-row">
              <Link href={n.href} className="acc-btn">
                <span className="text-h4 font-display">{n.label}</span>
              </Link>
            </div>
          ),
        )}
      </div>
      <div className="shrink-0 border-t hairline p-5 grid gap-4">
        {(utility.phone || utility.email) && (
          <div className="flex flex-wrap justify-between gap-x-4 gap-y-2 caps-micro text-on-dark-muted">
            {utility.phone && (
              <a href={tel(utility.phone)} className="inline-flex items-center gap-2 hover:text-on-dark">
                <Phone size={12} aria-hidden />
                {utility.phone}
              </a>
            )}
            {utility.email && (
              <a href={`mailto:${utility.email}`} className="inline-flex items-center gap-2 hover:text-on-dark">
                <Mail size={12} aria-hidden />
                {utility.email}
              </a>
            )}
          </div>
        )}
        {data.cta && (
          <ButtonLink href={data.cta.href} className="justify-between w-full">
            {data.cta.label}
          </ButtonLink>
        )}
      </div>
    </div>
  )
}
