import { Mail, Phone } from 'lucide-react'

import { EnquiryForm, type EnquiryCopy } from '@/components/forms/EnquiryForm'
import { Band, type Surface } from '@/components/page/Band'
import { ButtonLink } from '@/components/ui/Button'
import type { SelectOption } from '@/components/ui/Select'

/**
 * EQ — the closing enquiry band of a record page: heading, a line, Book a call (outline, so the form's send button
 * stays the one primary), phone and email at the foot of the left column, and the enquiry form in a card on the
 * right with the page's own interest chosen. Any part without words is left out.
 */
export function EnquiryBand({
  surface,
  id,
  heading,
  body,
  bookCall,
  phone,
  email,
  form,
  options,
  defaultInterest,
}: {
  surface: Surface
  id: string
  heading?: string | null
  body?: string | null
  bookCall?: { label: string; href: string } | null
  phone?: string | null
  email?: string | null
  form?: EnquiryCopy | null
  options: SelectOption[]
  defaultInterest?: string
}) {
  const headingId = `${id}-title`
  return (
    <Band surface={surface} id={id} headingId={heading ? headingId : undefined} className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-5 flex flex-col">
        {heading && (
          <h2 id={headingId} className="text-h2 max-w-[18ch]">
            {heading}
          </h2>
        )}
        {body && <p className="mt-6 text-lead muted max-w-[40ch]">{body}</p>}
        {bookCall && (
          <div className="mt-10">
            <ButtonLink href={bookCall.href} variant="outline">
              {bookCall.label}
            </ButtonLink>
          </div>
        )}
        {(phone || email) && (
          <ul className="mt-auto pt-12 grid gap-3 text-[15px]">
            {phone && (
              <li>
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-3 prose-link no-underline hover:underline">
                  <Phone size={16} aria-hidden /> {phone}
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="inline-flex items-center gap-3 prose-link no-underline hover:underline">
                  <Mail size={16} aria-hidden /> {email}
                </a>
              </li>
            )}
          </ul>
        )}
      </div>
      {form && (
        <div className="lg:col-span-7">
          <div className="enquiry-card">
            <EnquiryForm copy={form} options={options} defaultInterest={defaultInterest} />
          </div>
        </div>
      )}
    </Band>
  )
}
