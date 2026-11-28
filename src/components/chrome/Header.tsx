'use client'

import { ChevronDown, Mail, Menu, Phone, Search, X } from 'lucide-react'

import { LinkedinIcon } from '@/components/icons/Social'
import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'

import { Logo } from '@/components/brand/Logo'
import { ButtonLink, Prompt } from '@/components/ui/Button'

export type MegaLink = { label: string; line?: string; href: string }
export type MegaData = {
  intro: { title: string; line: string; hubLabel: string; hubHref: string }
  groups: { title: string; links: MegaLink[] }[]
  featured: { image: string; alt: string; eyebrow: string; title: string; href: string }
  action: { label: string; href: string }
}
export type NavItem = { label: string; href: string; mega?: MegaData }
export type HeaderData = {
  utility: { phone: string; email: string; notice: { text: string; linkLabel: string; href: string }; linkedin: string }
  nav: NavItem[]
  cta: { label: string; href: string }
}

/**
 * Utility bar (desktop, scrolls away) + primary bar. Mega menus open on hover (short delay), click and keyboard;
 * Escape or an outside click closes. `overlay` sits on the hero photo; `solid` is the scrolled state.
 */
export function Header({ data, variant = 'overlay', defaultOpen, contained = false }: { data: HeaderData; variant?: 'overlay' | 'solid'; defaultOpen?: string; contained?: boolean }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null)
  const [mobile, setMobile] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const root = useRef<HTMLElement>(null)
  const uid = useId()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        const btn = root.current?.querySelector<HTMLButtonElement>(`[data-mega='${open}']`)
        setOpen(null)
        btn?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (open && !root.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const hoverOpen = (label: string | null) => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(label), label ? 120 : 220)
  }

  const solid = variant === 'solid' || !!open
  const active = data.nav.find((n) => n.label === open)?.mega

  return (
    <header ref={root} className={`${contained ? 'relative' : 'absolute inset-x-0 top-0'} z-40 text-on-dark`} onPointerLeave={() => hoverOpen(null)}>
      {/* Utility bar */}
      <div className="surface-ink-950 hidden lg:block">
        <div className="wrap flex h-9 items-center justify-between gap-6 caps-micro">
          <div className="flex items-center gap-5 text-on-dark-muted">
            <a href={`tel:${data.utility.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 hover:text-on-dark"><Phone size={12} aria-hidden />{data.utility.phone}</a>
            <a href={`mailto:${data.utility.email}`} className="inline-flex items-center gap-2 hover:text-on-dark"><Mail size={12} aria-hidden />{data.utility.email}</a>
          </div>
          <p className="text-on-dark-muted">
            {data.utility.notice.text} ·{' '}
            <Link href={data.utility.notice.href} className="text-on-dark underline underline-offset-4">{data.utility.notice.linkLabel}</Link>
          </p>
          <div className="flex items-center gap-4 text-on-dark-muted">
            <a href={data.utility.linkedin} aria-label="TechWise Digital on LinkedIn" className="hover:text-on-dark"><LinkedinIcon size={13} /></a>
          </div>
        </div>
      </div>

      {/* Primary bar */}
      <div
        className="border-b transition-colors duration-[var(--motion-base)]"
        style={{
          background: solid ? 'var(--ink-900)' : 'color-mix(in srgb, var(--ink-900) 45%, transparent)',
          backdropFilter: solid ? undefined : 'blur(10px)',
          borderColor: 'color-mix(in srgb, var(--on-dark) 12%, transparent)',
        }}
      >
        <div className="wrap flex h-16 items-stretch">
          <Link href="/" className="flex items-center pr-6 border-r" style={{ borderColor: 'color-mix(in srgb, var(--on-dark) 12%, transparent)' }} aria-label="TechWise Digital, home">
            <Logo tone="dark" size={30} />
          </Link>
          <button type="button" className="hidden lg:grid place-items-center w-14 border-r text-on-dark-muted hover:text-on-dark" style={{ borderColor: 'color-mix(in srgb, var(--on-dark) 12%, transparent)' }} aria-label="Search the site">
            <Search size={16} />
          </button>

          <nav aria-label="Main" className="hidden lg:flex flex-1 items-stretch justify-center">
            <ul className="flex items-stretch">
              {data.nav.map((item) => {
                const isOpen = open === item.label
                return (
                  <li key={item.label} className="flex" onPointerEnter={() => item.mega && hoverOpen(item.label)}>
                    {item.mega ? (
                      <button
                        type="button"
                        data-mega={item.label}
                        aria-expanded={isOpen}
                        aria-controls={`${uid}-mega`}
                        className="nav-item caps-micro"
                        onClick={() => setOpen(isOpen ? null : item.label)}
                      >
                        {item.label}
                        <ChevronDown size={12} strokeWidth={2.4} className="transition-transform duration-[var(--motion-base)]" style={{ rotate: isOpen ? '180deg' : '0deg' }} aria-hidden />
                      </button>
                    ) : (
                      <Link href={item.href} className="nav-item caps-micro">{item.label}</Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button type="button" className="lg:hidden grid place-items-center w-10 h-10 text-on-dark" aria-label="Search the site"><Search size={18} /></button>
            <ButtonLink href={data.cta.href} size="sm" className="hidden sm:inline-flex">{data.cta.label}</ButtonLink>
            <button type="button" className="lg:hidden sq-btn" style={{ width: 40, height: 40 }} aria-label="Open menu" aria-expanded={mobile} onClick={() => setMobile(true)}>
              <Menu />
            </button>
          </div>
        </div>
      </div>

      {/* Mega panel */}
      {active && (
        <div id={`${uid}-mega`} className="absolute inset-x-0 surface-paper text-ink-900 border-b border-ink-900 mega-in" onPointerEnter={() => hoverOpen(open)}>
          <MegaPanel data={active} />
        </div>
      )}

      {mobile && <MobileNav data={data} onClose={() => setMobile(false)} />}
    </header>
  )
}

export function MegaPanel({ data }: { data: MegaData }) {
  return (
    <div className="wrap grid grid-cols-12 gap-0 py-0">
      <div className="col-span-3 py-10 pr-8 border-r hairline flex flex-col">
        <span className="eyebrow caps-micro">{data.intro.title}</span>
        <p className="mt-4 text-h4 font-display">{data.intro.line}</p>
        <Link href={data.intro.hubHref} className="action-link mt-5">
          <span>{data.intro.hubLabel}</span>
          <Prompt />
        </Link>
        <div className="mt-auto pt-10">
          <ButtonLink href={data.action.href} variant="ink" size="sm">{data.action.label}</ButtonLink>
        </div>
      </div>
      <div className={`col-span-6 grid ${data.groups.length > 2 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {data.groups.map((g) => (
          <div key={g.title} className="py-10 px-6 border-r hairline">
            <p className="caps-micro muted mb-4">{g.title}</p>
            <ul className="grid gap-0.5 -mx-2">
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="mega-link">
                    <span className="min-w-0">
                      <span className="block text-[15px] font-medium leading-snug">{l.label}</span>
                      {l.line && <span className="block text-[13px] leading-snug muted mt-0.5">{l.line}</span>}
                    </span>
                    <Prompt />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link href={data.featured.href} className="col-span-3 py-10 pl-8 group block">
        <span className="photo block aspect-[4/3]">
          <img src={data.featured.image} alt={data.featured.alt} />
        </span>
        <span className="caps-micro muted mt-4 block">{data.featured.eyebrow}</span>
        <span className="mt-2 flex items-start justify-between gap-4 text-h4 font-display">
          {data.featured.title}
          <Prompt className="bg-ink-900 text-accent shrink-0" />
        </span>
      </Link>
    </div>
  )
}

export function MobileNav({ data, onClose, contained = false }: { data: HeaderData; onClose?: () => void; contained?: boolean }) {
  const [section, setSection] = useState<string | null>(null)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (contained) return
    const el = panel.current
    el?.querySelector<HTMLElement>('button, a')?.focus()
    const trap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key !== 'Tab' || !el) return
      const f = [...el.querySelectorAll<HTMLElement>('a, button')]
      if (!f.length) return
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
    }
    document.addEventListener('keydown', trap)
    return () => document.removeEventListener('keydown', trap)
  }, [contained, onClose])

  return (
    <div ref={panel} role={contained ? undefined : 'dialog'} aria-modal={contained ? undefined : true} aria-label="Menu" className={`${contained ? 'relative h-full' : 'fixed inset-0 z-50'} surface-ink flex flex-col`}>
      <div className="flex h-16 items-center justify-between px-5 border-b hairline">
        <Logo tone="dark" size={28} />
        <button type="button" className="sq-btn" style={{ width: 40, height: 40 }} aria-label="Close menu" onClick={onClose}><X /></button>
      </div>
      <div className="flex-1 overflow-y-auto scroll-thin px-5">
        {data.nav.map((n) =>
          n.mega ? (
            <div key={n.label} className="acc-row">
              <button type="button" className="acc-btn" aria-expanded={section === n.label} onClick={() => setSection(section === n.label ? null : n.label)}>
                <span className="text-h4 font-display">{n.label}</span>
                <span className="toggle-chip" aria-hidden><ChevronDown /></span>
              </button>
              <div className="acc-panel">
                <div>
                  <ul className="pb-4 grid gap-1">
                    {n.mega.groups.flatMap((g) => g.links).slice(0, 8).map((l) => (
                      <li key={l.label}><Link href={l.href} className="block py-1.5 text-[15px] text-on-dark-muted hover:text-on-dark">{l.label}</Link></li>
                    ))}
                    <li className="pt-2"><Link href={n.mega.intro.hubHref} className="action-link text-accent"><span>{n.mega.intro.hubLabel}</span><Prompt /></Link></li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div key={n.label} className="acc-row"><Link href={n.href} className="acc-btn"><span className="text-h4 font-display">{n.label}</span></Link></div>
          ),
        )}
      </div>
      <div className="border-t hairline p-5 grid gap-3">
        <div className="flex justify-between caps-micro text-on-dark-muted">
          <a href={`tel:${data.utility.phone.replace(/\s/g, '')}`}>{data.utility.phone}</a>
          <a href={`mailto:${data.utility.email}`}>{data.utility.email}</a>
        </div>
        <ButtonLink href={data.cta.href} className="justify-between w-full">{data.cta.label}</ButtonLink>
      </div>
    </div>
  )
}
