'use client'

import 'leaflet/dist/leaflet.css'

import type { Map as LeafletMap } from 'leaflet'
import { ExternalLink, Minus, Plus } from 'lucide-react'
import { useEffect, useRef } from 'react'

/** OpenStreetMap via Leaflet, restyled with CSS filters (no cookies). Marker = ink square with an accent pixel. */
export function OfficeMap({ lat, lng, label, googleUrl, height = 420 }: { lat: number; lng: number; label: string; googleUrl: string; height?: number }) {
  const el = useRef<HTMLDivElement>(null)
  const map = useRef<LeafletMap | null>(null)

  useEffect(() => {
    let cancelled = false
    import('leaflet').then((L) => {
      if (cancelled || !el.current || map.current) return
      const m = L.map(el.current, { center: [lat, lng], zoom: 16, zoomControl: false, scrollWheelZoom: false, attributionControl: true })
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        className: 'tw-tiles',
      }).addTo(m)
      const icon = L.divIcon({
        className: '',
        html: '<span class="tw-pin" aria-hidden><i></i></span>',
        iconSize: [34, 34],
        iconAnchor: [17, 34],
      })
      L.marker([lat, lng], { icon, title: label, keyboard: false }).addTo(m)
      map.current = m
    })
    return () => {
      cancelled = true
      map.current?.remove()
      map.current = null
    }
  }, [lat, lng, label])

  return (
    <div className="relative border hairline" style={{ height }}>
      <div ref={el} className="absolute inset-0 tw-map" role="img" aria-label={`Map showing ${label}`} />
      <div className="absolute right-3 top-3 z-[500] flex flex-col gap-1">
        <button type="button" className="sq-btn" aria-label="Zoom in" onClick={() => map.current?.zoomIn()}><Plus /></button>
        <button type="button" className="sq-btn" aria-label="Zoom out" onClick={() => map.current?.zoomOut()}><Minus /></button>
      </div>
      <a href={googleUrl} target="_blank" rel="noopener" className="absolute left-3 bottom-3 z-[500] btn btn--ink btn--sm">
        <span>Open in Google Maps</span>
        <span className="prompt" aria-hidden><ExternalLink size={13} /></span>
      </a>
    </div>
  )
}
