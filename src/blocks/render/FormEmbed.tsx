import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { CallbackForm, RegisterInterestForm, TeamTrainingForm } from '@/components/forms/RequestForm'
import { Band } from '@/components/page/Band'
import { blockAnchor } from '@/lib/view/anchor'
import { label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { getCms } from '@/lib/cms/client'
import { publishedOnly, readOptions } from '@/lib/cms/mode'
import { siteCopy, sitePlatforms, siteServices } from '@/lib/view/site'
import type { FormEmbedBlock as Data } from '@/payload-types'

/** Where each form lands when the editor gives the block no name: Contact's tabs link to `#enquire` and `#book`. */
const ANCHOR: Record<Data['form'], string> = { enquiry: 'enquire', callback: 'book', 'team-training': 'team-enquiry', 'register-interest': 'register-interest' }

/**
 * FE — one of the site's forms in a band: the block's heading and intro on the left, the form in a card on the
 * right (the EQ layout). `enquiry` is the enquiry band itself; `callback` (Contact's "Book a call"), `team-training`
 * and `register-interest` are the short request forms on the same core, each stored as its own submission type.
 * Labels come from Site copy → Enquiry form; without them the band draws nothing.
 */
export async function FormEmbedBlock({ block }: { block: Data }) {
  const copy = await siteCopy()
  if (!copy.enquiryForm) return null
  const form = enquiryCopy(copy.enquiryForm)
  const id = blockAnchor(block) ?? ANCHOR[block.form]
  const heading = label(block.heading)

  if (block.form === 'enquiry') {
    const [services, platforms] = await Promise.all([siteServices(), sitePlatforms()])
    return <EnquiryBand surface="paper" id={id} heading={heading} body={block.intro} form={form} options={interestOptions(services, platforms, copy.enquiryForm)} />
  }

  let body
  if (block.form === 'callback') body = <CallbackForm copy={form} button={label(copy.servicePage?.bookCall)} />
  else if (block.form === 'team-training') body = <TeamTrainingForm copy={form} />
  else {
    const payload = await getCms()
    const { docs: courses } = await payload.find({ collection: 'courses', where: publishedOnly(), sort: 'title', limit: 50, pagination: false, depth: 0, ...readOptions() })
    const options = [
      ...courses.map((c) => ({ value: `course:${c.slug}`, label: c.title })),
      ...(label(copy.enquiryForm.interestOther) ? [{ value: 'other', label: copy.enquiryForm.interestOther! }] : []),
    ]
    body = <RegisterInterestForm copy={form} button={label(copy.labels?.registerInterest)} options={options} />
  }

  const headingId = `${id}-title`
  return (
    <Band surface="paper" id={id} headingId={heading ? headingId : undefined} className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-5">
        {heading && (
          <h2 id={headingId} className="text-h2 max-w-[18ch]">
            {heading}
          </h2>
        )}
        {block.intro && <p className="mt-6 text-lead muted max-w-[40ch]">{block.intro}</p>}
      </div>
      <div className="lg:col-span-7">
        <div className="enquiry-card">{body}</div>
      </div>
    </Band>
  )
}
