import { Clock, Mail, MapPin, Phone } from 'lucide-react'

import { OfficeMap } from '@/components/chrome/OfficeMap'
import { Band } from '@/components/page/Band'
import { blockAnchor } from '@/lib/view/anchor'
import { label } from '@/lib/view/copy'
import { siteFacts } from '@/lib/view/site'
import type { MapBlock as Data } from '@/payload-types'

/**
 * MP — the office on the OpenStreetMap map (greyed, no cookies), with the address, phone, email and office hours
 * from the fact sheet beside it when `showContact` is on. No position on the fact sheet → the details alone; no
 * position and no details → no band.
 */
export async function MapBlock({ block }: { block: Data }) {
  const facts = await siteFacts()
  const address = facts.tradingAddress ?? facts.registeredOffice
  const name = facts.registeredName
  const where = [name, ...(address ?? [])].filter(Boolean).join(', ')
  const showContact = Boolean(block.showContact)
  const details = showContact && (address || facts.phoneMain || facts.emailEnquiries || facts.officeHours)
  if (!facts.geo && !details) return null

  const id = blockAnchor(block) ?? 'visit'
  const heading = label(block.heading)
  const headingId = `${id}-title`
  const query = encodeURIComponent((address ?? []).join(', ') || `${facts.geo?.lat},${facts.geo?.lng}`)

  return (
    <Band surface="paper" id={id} headingId={heading ? headingId : undefined} className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
      <div className={facts.geo ? 'lg:col-span-5' : 'lg:col-span-12'}>
        {heading && (
          <h2 id={headingId} className="text-h2 max-w-[18ch]">
            {heading}
          </h2>
        )}
        {details && (
          <ul className={`${heading ? 'mt-10' : ''} grid gap-5 text-[16px]`}>
            {address && (
              <li className="flex gap-3">
                <MapPin size={18} className="mt-1 shrink-0" aria-hidden />
                <address className="not-italic">
                  {name && <span className="block font-semibold">{name}</span>}
                  {address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            )}
            {facts.phoneMain && (
              <li>
                <a href={`tel:${facts.phoneMain.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-3 prose-link no-underline hover:underline">
                  <Phone size={18} aria-hidden /> {facts.phoneMain}
                </a>
              </li>
            )}
            {facts.emailEnquiries && (
              <li>
                <a href={`mailto:${facts.emailEnquiries}`} className="inline-flex items-center gap-3 prose-link no-underline hover:underline">
                  <Mail size={18} aria-hidden /> {facts.emailEnquiries}
                </a>
              </li>
            )}
            {facts.officeHours && (
              <li className="flex gap-3">
                <Clock size={18} className="mt-1 shrink-0" aria-hidden />
                <span>{facts.officeHours}</span>
              </li>
            )}
          </ul>
        )}
      </div>
      {facts.geo && (
        <div className="lg:col-span-7">
          <OfficeMap lat={facts.geo.lat} lng={facts.geo.lng} label={where} googleUrl={`https://www.google.com/maps/search/?api=1&query=${query}`} />
        </div>
      )}
    </Band>
  )
}
