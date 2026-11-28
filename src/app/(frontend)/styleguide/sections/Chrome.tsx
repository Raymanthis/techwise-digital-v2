'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'

import { CookieConsent, type CookieCopy } from '@/components/chrome/CookieConsent'
import { MegaPanel, MobileNav } from '@/components/chrome/Header'
import { FirstLoad, NavLoader } from '@/components/chrome/Loaders'
import { Button } from '@/components/ui/Button'

import { HEADER } from '../data'

const OfficeMap = dynamic(() => import('@/components/chrome/OfficeMap').then((m) => m.OfficeMap), { ssr: false })

export function MegaDemo() {
  const [tab, setTab] = useState(0)
  const megas = HEADER.nav.filter((n) => n.mega)
  return (
    <div>
      <div className="seg mb-4 max-w-full overflow-x-auto scroll-none" role="tablist" aria-label="Mega menu">
        {megas.map((m, i) => (
          <button key={m.label} type="button" role="tab" aria-selected={tab === i} className="seg-btn" onClick={() => setTab(i)}>{m.label}</button>
        ))}
      </div>
      <div className="surface-paper border-t border-b border-ink-900 overflow-x-auto scroll-thin">
        <div className="min-w-[1100px]">
        <MegaPanel data={megas[tab].mega!} />
        </div>
      </div>
    </div>
  )
}

export function MobileNavDemo() {
  return (
    <div className="w-full max-w-[390px] h-[720px] border hairline overflow-hidden">
      <MobileNav data={HEADER} contained />
    </div>
  )
}

export function LoadersDemo({ skipLabel, loadingLabel }: { skipLabel?: string; loadingLabel?: string }) {
  const [run, setRun] = useState(0)
  const [nav, setNav] = useState(false)
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="grid gap-3">
        <div className="relative h-[340px] overflow-hidden border hairline">
          <FirstLoad key={run} inline skipLabel={skipLabel} />
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-[14px] muted">First visit only · under 2 s · skippable · CMS switch.</p>
          <Button size="sm" variant="outline" onClick={() => setRun((r) => r + 1)}>Replay</Button>
        </div>
      </div>
      <div className="grid gap-3">
        <div className="relative h-[340px] overflow-hidden border hairline surface-paper">
          {nav && <NavLoader inline destination="Business Central" label={loadingLabel} progress={0.68} />}
          <div className="p-6 grid gap-3">
            <div className="h-3 w-40 bg-paper-200" />
            <div className="h-8 w-3/4 bg-paper-200" />
            <div className="h-3 w-2/3 bg-paper-200" />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-[14px] muted">Navigations over ~300 ms: 2 px bar + three squares.</p>
          <Button size="sm" variant="outline" onClick={() => setNav((v) => !v)}>{nav ? 'Hide' : 'Show'}</Button>
        </div>
      </div>
    </div>
  )
}

export function CookieDemo({ copy }: { copy: CookieCopy }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 items-start">
      <div className="surface-paper p-3 sm:p-6 border hairline grid grid-cols-[minmax(0,1fr)] justify-items-start min-w-0"><CookieConsent copy={copy} inline startWith="banner" /></div>
      <div className="surface-paper p-3 sm:p-6 border hairline min-w-0"><CookieConsent copy={copy} inline startWith="prefs" /></div>
    </div>
  )
}

export function MapDemo() {
  return (
    <OfficeMap
      lat={53.48525}
      lng={-2.23455}
      label="TechWise Digital, First floor, Swan Building, 20 Swan Street, Manchester M4 5JW"
      googleUrl="https://www.google.com/maps/search/?api=1&query=20+Swan+Street+Manchester+M4+5JW"
    />
  )
}
