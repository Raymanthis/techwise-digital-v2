import { Check, ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import Link from 'next/link'

import { ActionLink, Button } from '@/components/ui/Button'
import { CheckRow, TextArea, TextField } from '@/components/ui/Field'
import { Accordion, Segmented, Switch } from '@/components/ui/interactive'
import { Select } from '@/components/ui/Select'
import { Eyebrow, LevelTag, Seats, Tag } from '@/components/ui/Tag'

import { demoSeatsText, HEARD_OPTIONS, INTEREST_OPTIONS, SORT_OPTIONS, TEAM_SIZE_OPTIONS, TOPIC_OPTIONS } from '../data'
import { SgSection, Spec } from '../Section'

const STATES = [
  ['Rest', undefined],
  ['Hover / focus', 'hover'],
  ['Keyboard focus', 'focus'],
] as const

export function ButtonsSection() {
  return (
    <SgSection id="buttons" n="07 · Buttons" title="The prompt." lead={<>The reference’s lime button with a dark square chip. For an IT company the chip’s chevron is a <b className="text-ink-900 font-semibold">prompt</b>: on hover the chevron steps back and a block caret appears after it, blinking twice — ready. Hard on/off steps like a terminal, never a fade. Hover any button to see it.</>}>
      <div className="grid gap-px bg-[var(--line)] border hairline lg:grid-cols-3">
        {(['paper', 'white', 'ink'] as const).map((tone) => (
          <div key={tone} className={`surface-${tone} p-8 grid gap-8 content-start`}>
            <p className="caps-micro muted">On {tone}</p>
            {STATES.map(([label, state]) => (
              <Spec key={label} label={label}>
                <div className="flex flex-wrap gap-3">
                  <Button state={state}>Book a call</Button>
                  <Button state={state} variant={tone === 'ink' ? 'ghost' : 'outline'}>{tone === 'ink' ? 'Explore services' : 'Send an enquiry'}</Button>
                </div>
              </Spec>
            ))}
            <Spec label="Disabled · loading">
              <div className="flex flex-wrap gap-3">
                <Button disabled>Enrol now</Button>
                <Button loading variant={tone === 'ink' ? 'ghost' : 'primary'}>Booking…</Button>
              </div>
            </Spec>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-3">
        <Spec label="Sizes · 36 / 44 / 52">
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Enrol</Button>
            <Button>Enrol now</Button>
            <Button size="lg">Book a call</Button>
          </div>
        </Spec>
        <Spec label="Ink (on light, secondary emphasis)">
          <div className="flex flex-wrap gap-3">
            <Button variant="ink">Talk to a specialist</Button>
            <Button variant="ink" state="hover">Talk to a specialist</Button>
          </div>
        </Spec>
        <Spec label="Without chip (dense toolbars, dialogs)">
          <div className="flex flex-wrap gap-3">
            <Button bare size="sm">Accept all</Button>
            <Button bare size="sm" variant="outline">Reject all</Button>
          </div>
        </Spec>
      </div>
    </SgSection>
  )
}

export function SmallControlsSection() {
  return (
    <SgSection id="small" n="08 · Small controls" title="Links, eyebrows, squares." tone="white">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <Spec label="Action link">
          <div className="grid gap-3 justify-items-start">
            <ActionLink href="#">View all courses</ActionLink>
            <ActionLink href="#" state="hover">View all courses</ActionLink>
          </div>
        </Spec>
        <Spec label="Inline link (prose)">
          <p className="text-[15px]">Read our <Link href="#" className="prose-link">training terms</Link> before you book, or <Link href="#" className="prose-link" style={{ textDecorationColor: 'var(--accent-ink)', textDecorationThickness: 2 }}>ask us a question</Link>.</p>
        </Spec>
        <Spec label="Eyebrow">
          <div className="grid gap-3">
            <Eyebrow>Our services</Eyebrow>
            <div className="surface-ink p-3"><Eyebrow>Our services</Eyebrow></div>
          </div>
        </Spec>
        <Spec label="Breadcrumb">
          <nav aria-label="Breadcrumb" className="caps-micro">
            <ol className="flex flex-wrap gap-2 muted">
              <li><Link href="#" className="hover:text-ink-900">Home</Link></li><li aria-hidden>/</li>
              <li><Link href="#" className="hover:text-ink-900">Platforms</Link></li><li aria-hidden>/</li>
              <li className="text-ink-900" aria-current="page">Business Central</li>
            </ol>
          </nav>
        </Spec>
        <Spec label="Square buttons · carousel">
          <div className="flex flex-wrap gap-6">
            <div className="flex gap-1.5">
              <button type="button" className="sq-btn" aria-label="Previous" disabled><ChevronLeft /></button>
              <button type="button" className="sq-btn" aria-label="Next"><ChevronRight /></button>
              <button type="button" className="sq-btn is-hover" aria-label="Next (hover)"><ChevronRight /></button>
            </div>
            <div className="surface-ink p-2 flex gap-1.5">
              <button type="button" className="sq-btn" aria-label="Previous"><ChevronLeft /></button>
              <button type="button" className="sq-btn is-hover" aria-label="Next (hover)"><ChevronRight /></button>
            </div>
          </div>
        </Spec>
        <Spec label="Toggle chips · closed / open">
          <div className="flex gap-6">
            <div className="flex gap-1.5"><span className="toggle-chip"><ChevronDown /></span><span className="toggle-chip is-open"><ChevronDown /></span></div>
            <div className="surface-ink p-2 flex gap-1.5"><span className="toggle-chip"><ChevronDown /></span><span className="toggle-chip is-open"><ChevronDown /></span></div>
          </div>
        </Spec>
        <Spec label="Pagination">
          <nav aria-label="Pagination" className="flex gap-1.5">
            <button type="button" className="sq-btn" aria-label="Previous page" disabled><ChevronLeft /></button>
            {['1', '2', '3'].map((p) => (
              <a key={p} href="#" className="sq-btn text-[13px] font-semibold" aria-current={p === '1' ? 'page' : undefined} style={p === '1' ? { background: 'var(--ink-900)', color: 'var(--accent)', borderColor: 'var(--ink-900)' } : undefined}>{p}</a>
            ))}
            <button type="button" className="sq-btn" aria-label="Next page"><ChevronRight /></button>
          </nav>
        </Spec>
        <Spec label="Toast · success">
          <div className="toast" role="status">
            <span className="icon-tile" aria-hidden><Check /></span>
            <span className="flex-1">Thanks — we’ll reply within one working day.</span>
            <button type="button" className="sq-btn" style={{ width: 28, height: 28 }} aria-label="Dismiss"><X /></button>
          </div>
        </Spec>
      </div>
    </SgSection>
  )
}

export function TagsSection() {
  return (
    <SgSection id="tags" n="09 · Tags and meters" title="Tags, levels, seats.">
      <div className="grid gap-12 md:grid-cols-3">
        <Spec label="Tags">
          <div className="flex flex-wrap gap-2">
            <Tag>Power Platform</Tag>
            <Tag tone="ink">Live online</Tag>
            <Tag tone="accent">Most chosen</Tag>
            <Tag tone="outline">2 days</Tag>
          </div>
          <div className="surface-ink p-3 flex flex-wrap gap-2 mt-2">
            <Tag>Manufacturing</Tag>
            <Tag tone="accent">Case study</Tag>
          </div>
        </Spec>
        <Spec label="Levels">
          <div className="flex flex-wrap gap-2">
            <LevelTag level="Beginner" />
            <LevelTag level="Intermediate" />
            <LevelTag level="Advanced" />
          </div>
        </Spec>
        <Spec label="Seat meter · open / nearly full / full">
          <div className="grid gap-5">
            <Seats capacity={12} booked={6} text={demoSeatsText(12, 6)} />
            <Seats capacity={12} booked={10} text={demoSeatsText(12, 10)} />
            <Seats capacity={10} booked={10} text={demoSeatsText(10, 10)} />
          </div>
        </Spec>
        <Spec label="Editor-only sample badge (staging, signed in)">
          <div className="flex gap-2 items-center">
            <span className="tag tag--sample">Sample</span>
            <span className="text-[13px] muted">Never shown to the public.</span>
          </div>
        </Spec>
      </div>
    </SgSection>
  )
}

export function FieldsSection() {
  return (
    <SgSection id="fields" n="10 · Fields" title="Fields and choices." tone="white" lead="48 px, white, a 1 px border that passes 3:1, label above, hint below. Focus: an ink border plus a soft accent halo. Errors name the fix. Text is 16 px on touch screens so iOS never zooms.">
      <div className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        <TextField label="Full name" placeholder="Jane Okafor" autoComplete="name" />
        <TextField label="Work email" type="email" defaultValue="jane@" error="Enter an email address like name@company.co.uk" />
        <TextField label="Phone" optional hint="We’ll only call about this enquiry." type="tel" />
        <TextField label="Company" state="focus" defaultValue="Ancoats Mill Ltd" />
        <TextField label="VAT number" disabled placeholder="Only for company bookings" />
        <div className="field">
          <span className="field-label">Search</span>
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 muted" aria-hidden />
            <input className="input" style={{ paddingLeft: 40 }} placeholder="Search services, courses, articles" aria-label="Search" />
          </div>
        </div>
        <TextArea label="How can we help?" className="lg:col-span-2" placeholder="A sentence or two about what you’re trying to do." hint="No need for detail yet." />
        <div className="grid gap-5 content-start">
          <p className="field-label">Format</p>
          <CheckRow type="radio" name="fmt" defaultChecked>Live online</CheckRow>
          <CheckRow type="radio" name="fmt">On-site, at your office</CheckRow>
          <CheckRow defaultChecked>I accept the <a href="#" className="prose-link">training terms</a></CheckRow>
          <CheckRow>Send me the newsletter (optional)</CheckRow>
        </div>
        <div className="grid gap-5 content-start">
          <Switch label="First-load screen" description="Show the intro once per visit." defaultChecked />
          <Switch label="Show course prices" />
          <Switch label="Waitlist" description="Locked while the session is open." disabled />
        </div>
        <div className="surface-ink p-6 grid gap-5 lg:col-span-2">
          <TextField label="Your email" type="email" placeholder="name@company.co.uk" />
          <TextField label="Focused on dark" state="focus" defaultValue="hello@" />
        </div>
      </div>
    </SgSection>
  )
}

export function DropdownsSection() {
  return (
    <SgSection id="dropdowns" n="11 · Dropdowns" title="Dropdowns, all custom." lead={<>Owner rule: <b className="text-ink-900 font-semibold">no native select popups</b>. The trigger is a field with the reference’s square toggle; the panel is square with an ink border, a thin custom scrollbar and an accent bar on the active row. Full keyboard: arrows, Home/End, PageUp/Down, type to jump, Enter, Esc, Tab.</>}>
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        <Select label="What are you interested in?" options={INTEREST_OPTIONS} name="interest" placeholder="Choose a service, platform or course" hint="Grouped: services, platforms, training." />
        <Select label="How did you hear about us?" options={HEARD_OPTIONS} defaultValue="linkedin" optionalLabel />
        <Select label="Interest (searchable)" options={INTEREST_OPTIONS} searchable placeholder="Search 27 options" />
        <Select label="Topics" options={TOPIC_OPTIONS} multiple defaultValue={['ai', 'power-platform']} hint="Multi-select with a count; one option disabled." />
        <Select label="Team size" options={TEAM_SIZE_OPTIONS} error="Choose a team size so we can quote." />
        <Select label="Preferred month" options={[{ value: 'jan', label: 'January' }]} disabled placeholder="No dates yet" />
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 grid gap-3">
          <p className="caps-micro muted">Open state (for review)</p>
          <div className="pb-[340px]">
            <Select label="What are you interested in?" options={INTEREST_OPTIONS} defaultValue="s-microsoft-365-support" defaultOpen />
          </div>
        </div>
        <div className="lg:col-span-7 grid gap-6">
          <div className="grid gap-3">
            <p className="caps-micro muted">Compact · filter bar</p>
            <div className="flex flex-wrap items-end gap-3 surface-white p-4">
              <Select label="Topic" hideLabel compact options={TOPIC_OPTIONS} placeholder="All topics" className="w-48" />
              <Select label="Level" hideLabel compact options={[{ value: 'b', label: 'Beginner' }, { value: 'i', label: 'Intermediate' }, { value: 'a', label: 'Advanced' }]} placeholder="Any level" className="w-44" />
              <Select label="Sort" hideLabel compact options={SORT_OPTIONS} defaultValue="date" className="w-52 ml-auto" />
            </div>
          </div>
          <div className="grid gap-3">
            <p className="caps-micro muted">On ink</p>
            <div className="surface-ink p-6 grid gap-6 sm:grid-cols-2">
              <Select label="Sector" options={[{ value: 'f', label: 'Finance & Banking' }, { value: 'i', label: 'Insurance' }, { value: 'm', label: 'Manufacturing' }, { value: 'h', label: 'Healthcare' }]} placeholder="All sectors" dark />
              <Select label="Platform" options={TOPIC_OPTIONS} multiple dark placeholder="Any platform" />
            </div>
          </div>
        </div>
      </div>
    </SgSection>
  )
}

export function ScrollbarsSection() {
  const lines = Array.from({ length: 30 }, (_, i) => `Session ${String(i + 1).padStart(2, '0')} · ${['Power Platform Fundamentals', 'AI for Software & Web Development', 'Azure App Service'][i % 3]}`)
  return (
    <SgSection id="scrollbars" n="12 · Scrollbars" title="Scrollbars, all custom." tone="white" lead={<>Owner rule. The page bar is a <b className="text-ink-900 font-semibold">square block in a channel</b> (look right): ink thumb inset 3 px in a paper track, darker on hover, accent while dragged. Panels use a 6 px thin bar. Horizontal rails hide the native bar for the rail scrollbar (see Patterns).</>}>
      <div className="grid gap-6 md:grid-cols-3">
        <Spec label="Page / regular (light)">
          <div className="h-64 overflow-y-auto border hairline p-4 text-[14px] surface-paper">{lines.map((l) => <p key={l} className="py-1">{l}</p>)}</div>
        </Spec>
        <Spec label="Regular on ink">
          <div className="h-64 overflow-y-auto surface-ink p-4 text-[14px]">{lines.map((l) => <p key={l} className="py-1">{l}</p>)}</div>
        </Spec>
        <Spec label="Thin (panels, menus, assistant)">
          <div className="h-64 overflow-y-auto scroll-thin border hairline p-4 text-[14px]">{lines.map((l) => <p key={l} className="py-1">{l}</p>)}</div>
        </Spec>
      </div>
    </SgSection>
  )
}

export function TabsAccordionSection() {
  return (
    <SgSection id="tabs" n="13 · Tabs and accordions" title="Tabs and accordions.">
      <div className="grid gap-12 lg:grid-cols-2">
        <Spec label="Segmented tabs (Contact, Training views)">
          <Segmented
            label="Contact options"
            tabs={['Send an enquiry', 'Book a call']}
            panels={[
              <p key="a" className="muted">Name, company, email, phone, interest, message.</p>,
              <p key="b" className="muted">A 30-minute slot, or a call-back request.</p>,
            ]}
          />
          <div className="surface-ink p-4 mt-4">
            <Segmented label="Training view" tabs={['Courses', 'Calendar']} />
          </div>
        </Spec>
        <Spec label="FAQ accordion">
          <Accordion
            size="md"
            items={[
              { title: 'Can I get an invoice for my company?', body: <p className="muted">Yes. Tick “Invoice my company” at booking and add your VAT number; we send the invoice the same day.</p> },
              { title: 'What if I can’t make the date?', body: <p className="muted">Move to another date free up to 7 days before. After that, send a colleague in your place.</p> },
              { title: 'How do I join the session?', body: <p className="muted">We email a Teams link two days before, and again on the morning.</p> },
              { title: 'Do I get a certificate?', body: <p className="muted">Everyone who attends receives a certificate of completion by email.</p> },
            ]}
          />
        </Spec>
      </div>
    </SgSection>
  )
}
