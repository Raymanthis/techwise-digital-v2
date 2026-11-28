import { Award, BarChart3, Check, ChevronLeft, ChevronRight, Clock, Cloud, MapPin, Monitor, Search as SearchIcon, ShieldCheck, Star, Wrench, Workflow, Users } from 'lucide-react'
import Link from 'next/link'

import { LinkedinIcon } from '@/components/icons/Social'
import { ArticleCard, CaseStudyCard, CourseCard, FamilyCard, TestimonialCard } from '@/components/patterns/Cards'
import { ProblemList } from '@/components/patterns/ProblemList'
import { SectionHead } from '@/components/patterns/SectionHead'
import { StatementBand } from '@/components/patterns/StatementBand'
import { StepsRow } from '@/components/patterns/StepsRow'
import { ActionLink, Button, ButtonLink, Prompt } from '@/components/ui/Button'
import { AccordionWithMedia, Rail } from '@/components/ui/interactive'
import { Eyebrow, Seats } from '@/components/ui/Tag'

import { COURSES, demoSeatsText, img, slug } from '../data'
import { SgSection } from '../Section'

export function StatementPattern() {
  return (
    <StatementBand
      id="p-statement"
      heading="Trusted by Manchester businesses"
      statement="For ten years TechWise has helped small and mid-sized UK businesses get more from Microsoft — the right tools, set up to fit how the team already works, and looked after once they’re live."
      items={[
        { icon: Award, text: 'Microsoft partner' },
        { icon: Star, text: '4.9 from 38 reviews' },
        { icon: Clock, text: 'Since 2016' },
      ]}
    />
  )
}

export function ServicesAccordionPattern() {
  const items = [
    ['Microsoft 365 Support', 'engineer', 'Email, Teams, SharePoint and security, looked after by people who know your setup — with response targets agreed per contract.'],
    ['Power Platform', 'workshop', 'Replace the spreadsheet with a proper app, automate the rekeying and report on it in Power BI.'],
    ['Business Central', 'dashboard', 'Finance and operations in one place, implemented in phases so month-end keeps running.'],
    ['AI & Automation', 'cloud', 'Copilot readiness, agents built in Copilot Studio and flows that take repetitive work away.'],
    ['Custom software', 'mobile', 'Web and mobile apps in .NET and Next.js when off-the-shelf won’t do.'],
  ] as const
  return (
    <section className="surface-ink" id="p-services" aria-label="Services accordion">
      <div className="wrap section">
        <div className="mb-10"><Eyebrow>Our services</Eyebrow></div>
        <AccordionWithMedia
          items={items.map(([title, photo, line]) => ({
            title,
            media: <div className="photo h-full"><img src={img(photo)} alt="" /></div>,
            body: (
              <div className="grid gap-4">
                <p className="text-[15px] text-on-dark-muted">{line}</p>
                <ActionLink href={`/services/${slug(title)}`} className="text-on-dark">Explore {title}</ActionLink>
              </div>
            ),
          }))}
          footer={<ButtonLink href="/contact#book">Book a call</ButtonLink>}
        />
      </div>
    </section>
  )
}

export function CompanyPattern() {
  const facts = [
    ['Since 2016', 'Ten years of Microsoft projects.'],
    ['Microsoft partner', 'Modern Work and Business Applications.'],
    ['15–25 people', 'Consultants, developers and support.'],
    ['Manchester', 'Swan Street, in the Northern Quarter.'],
  ]
  return (
    <section className="surface-paper" id="p-company" aria-label="Company band">
      <div className="wrap section grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5 flex flex-col h-full">
          <Eyebrow>Our company</Eyebrow>
          <h2 className="mt-5 text-h2 max-w-[16ch]">Ten years of making Microsoft fit.</h2>
          <p className="mt-5 muted max-w-[46ch]">
            TechWise started in 2016 building Power Apps for Manchester firms still running on spreadsheets. Today a team of consultants, developers and support engineers designs, builds and looks after Microsoft systems for businesses across the UK.
          </p>
          <p className="mt-auto pt-14 text-[13px] font-semibold underline underline-offset-4">At a glance</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-6">
            {facts.map(([t, d]) => (
              <div key={t}>
                <dt className="text-h4 font-display">{t}</dt>
                <dd className="mt-1 text-[13px] muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 photo aspect-square">
          <img src={img('manchester')} alt="Murray’s Mills, a restored red-brick cotton mill beside the Rochdale Canal in Ancoats, Manchester" />
        </div>
      </div>
    </section>
  )
}

export function PrinciplesPattern() {
  const steps = [
    [SearchIcon, 'Strategy & discovery', 'We map how the work happens today, agree what “better” means and plan the smallest change that gets there.'],
    [Wrench, 'Build & implement', 'Short, visible iterations. You see working software every fortnight, not a big reveal at the end.'],
    [ShieldCheck, 'Delivery & support', 'Training at go-live, documentation you can read, and support that knows what we built.'],
    [BarChart3, 'Review & improve', 'Quarterly reviews with your account manager: what’s used, what isn’t, what’s next.'],
  ] as const
  return (
    <section className="surface-white" id="p-principles" aria-label="Principles row">
      <div className="wrap section">
        <SectionHead
          eyebrow="How we work"
          heading="The steps behind every project we deliver."
          className="mb-16"
          aside={
            <div className="hidden sm:flex gap-1.5">
              <button type="button" className="sq-btn" aria-label="Previous" disabled><ChevronLeft /></button>
              <button type="button" className="sq-btn" aria-label="Next"><ChevronRight /></button>
            </div>
          }
        />
        <StepsRow items={steps.map(([Icon, title, body], i) => ({ key: title, icon: <Icon />, label: `Step ${i + 1}`, title, body }))} />
      </div>
    </section>
  )
}

export function CardsSection() {
  return (
    <SgSection id="cards" n="15 · Cards" title="Cards." lead="Flat and square, no border at rest. Hover draws a 1 px ink hairline and turns the card’s chip accent. Max four across at 1440.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          [Monitor, 'Consulting & Delivery', 'Design and build software, apps and automation.', ['User-Centred Design', 'Mobile & Web Apps', 'AI & Automation']],
          [ShieldCheck, 'Managed Services', 'Support for the systems your business runs on.', ['Microsoft 365 Support', 'Cloud & Infrastructure', 'Dynamics 365 Support']],
          [Cloud, 'Microsoft Platforms', 'The products we implement, explained plainly.', ['Business Central', 'Power Platform', 'Azure']],
          [Users, 'Training', 'Live, instructor-led courses for people and teams.', ['All courses', 'Team training', 'Training FAQs']],
        ].map(([Icon, t, d, links], i) => {
          const I = Icon as typeof Monitor
          return (
            <FamilyCard
              key={t as string}
              icon={<I aria-hidden />}
              title={t as string}
              line={d as string}
              links={(links as string[]).map((l) => ({ label: l, href: `#${slug(l)}` }))}
              state={i === 1 ? 'hover' : undefined}
            />
          )
        })}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {COURSES.map((c, i) => {
          const full = c.booked >= c.capacity
          return (
            <CourseCard
              key={c.title}
              state={i === 0 ? 'hover' : undefined}
              labels={{ nextDate: 'Next date', duration: 'Duration' }}
              course={{
                title: c.title,
                href: `/training/${c.slug}`,
                topic: c.topic,
                level: { value: c.level, label: c.level },
                date: { label: c.date, iso: c.date },
                duration: `${c.days}, live online`,
                seats: { capacity: c.capacity, taken: c.booked },
                price: c.price,
                priceNote: '+ VAT',
                cta: full ? { label: 'Join the waitlist', href: '#', variant: 'outline' } : { label: 'Enrol now', href: '#', variant: 'primary' },
              }}
            />
          )
        })}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4 items-start">
        {[
          ['training', 'Copilot', 'Is your business ready for Copilot? A checklist.', '12 Nov 2026', '6 min'],
          ['workshop', 'Power Apps', 'Power Apps or the spreadsheet? How to tell.', '29 Oct 2026', '5 min'],
        ].map(([p, topic, title, date, read]) => (
          <ArticleCard key={title} title={title} href="#" image={{ src: img(p), alt: '' }} topic={topic} meta={`${date} · ${read} read`} />
        ))}
        {[
          ['portrait-1', 'Amy Chen', 'Power Platform consultant'],
          ['portrait-2', 'Daniel Mensah', 'Head of delivery'],
        ].map(([p, name, role]) => (
          <article key={name} className="card overflow-hidden">
            <div className="photo aspect-[4/5]"><img src={img(p)} alt={`${name}, ${role}`} /></div>
            <div className="p-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-h4">{name}</h3>
                <p className="text-[13px] muted mt-1">{role}</p>
              </div>
              <a href="#" className="sq-btn shrink-0" aria-label={`${name} on LinkedIn`}><LinkedinIcon size={14} /></a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <CaseStudyCard
          className="lg:col-span-7"
          data={{
            title: 'A Manchester insurance broker moves quoting into Dynamics 365.',
            href: '#',
            image: { src: img('dashboard'), alt: '' },
            tags: [{ label: 'Case study', tone: 'accent' }, { label: 'Insurance' }],
            result: { figure: '−34%', label: 'time to quote, six months after go-live' },
            actionLabel: 'Read the case study',
          }}
        />
        <TestimonialCard
          className="lg:col-span-5"
          quote="They spent a day watching how we actually work before suggesting anything. The app they built replaced four spreadsheets and nobody wants to go back."
          role="Operations director"
          company="A Stockport manufacturer"
          portrait={{ src: img('portrait-3'), alt: '' }}
        />
      </div>
    </SgSection>
  )
}

export function RailSection() {
  const items = ['Finance & Banking', 'Insurance', 'Legal & Professional', 'Leisure & Hospitality', 'Retail', 'Manufacturing', 'Energy & Utilities', 'Healthcare']
  const photos = ['dashboard', 'team-meeting', 'workshop', 'mobile', 'hero-alt', 'engineer', 'cloud', 'training']
  return (
    <SgSection id="rail" n="16 · Rail" title="Rail with its own scrollbar." tone="white" lead="The reference’s photo row that bleeds off the edge. The native bar is hidden; a hairline track with a draggable thumb (sized to what’s visible) and the square buttons take its place. The rail stays keyboard-scrollable.">
      <Rail label="Industries">
        {items.map((t, i) => (
          <Link key={t} href="#" className="group relative w-[300px] sm:w-[340px] aspect-[4/5] snap-start photo block">
            <img src={img(photos[i])} alt="" />
            <span className="absolute inset-x-0 bottom-0 z-10 p-5 text-on-dark flex items-end justify-between gap-3" style={{ background: 'linear-gradient(0deg, color-mix(in srgb, var(--ink-900) 85%, transparent), transparent)' }}>
              <span className="text-h4 font-display">{t}</span>
              <Prompt className="bg-accent text-on-accent" />
            </span>
          </Link>
        ))}
      </Rail>
    </SgSection>
  )
}

export function TrainingSection() {
  const sessions = [
    { d: '14', m: 'Jan', y: '2027', day: 'Thu–Fri', time: '09:30–16:30 UK time', cap: 12, booked: 6 },
    { d: '11', m: 'Mar', y: '2027', day: 'Thu–Fri', time: '09:30–16:30 UK time', cap: 12, booked: 2 },
    { d: '06', m: 'May', y: '2027', day: 'Thu–Fri', time: '09:30–16:30 UK time', cap: 12, booked: 12 },
  ]
  const tiers = ['Essentials', 'Business', 'Premium']
  const rows: [string, (string | boolean)[]][] = [
    ['Hours of cover', ['Mon–Fri 9–5', 'Mon–Fri 8–6', '24/7 for P1']],
    ['First response, priority 1', ['4 working hours', '2 hours', '30 minutes']],
    ['Named account manager', [false, true, true]],
    ['Proactive monitoring', [false, true, true]],
    ['Quarterly review', [false, true, true]],
    ['Annual security audit', [false, false, true]],
  ]
  return (
    <SgSection id="training" n="17 · Training and support" title="Session picker and tiers table." lead="Dates in UK time with seats left; a full session offers the waitlist. Managed services show a tiers table; on the live site the figures stay hidden until the client confirms them.">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="caps-micro muted mb-4">Choose a date</p>
          <ul className="border-t hairline">
            {sessions.map((s) => {
              const full = s.booked >= s.cap
              return (
                <li key={s.d + s.m} className={`grid grid-cols-[72px_1fr_auto] gap-5 items-center py-5 border-b hairline ${full ? 'opacity-70' : ''}`}>
                  <div className="text-center border hairline py-2 bg-white">
                    <p className="font-display text-[30px] leading-none tabular-nums">{s.d}</p>
                    <p className="caps-micro muted mt-1">{s.m} {s.y.slice(2)}</p>
                  </div>
                  <div>
                    <p className="text-[15px] font-medium">{s.day} · {s.time}</p>
                    <div className="mt-2"><Seats capacity={s.cap} booked={s.booked} text={demoSeatsText(s.cap, s.booked)} /></div>
                  </div>
                  {full ? <Button variant="outline" size="sm">Join waitlist</Button> : <Button size="sm">Book this date</Button>}
                </li>
              )
            })}
          </ul>
        </div>
        <div className="lg:col-span-6 overflow-x-auto scroll-thin">
          <table className="tiers min-w-[520px] bg-white">
            <caption className="sr-only">Microsoft 365 Support tiers</caption>
            <thead>
              <tr>
                <th className="caps-micro w-[38%]">Microsoft 365 Support</th>
                {tiers.map((t, i) => (
                  <th key={t} className={i === 1 ? 'is-pick' : ''}>
                    {i === 1 && <span className="tag tag--accent mb-2">Most chosen</span>}
                    <span className="block font-display text-[17px] font-medium normal-case">{t}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, vals]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {vals.map((v, i) => (
                    <td key={i} className={i === 1 ? 'is-pick' : ''}>
                      {v === true ? <span className="yes" aria-label="Included"><Check /></span> : v === false ? <span className="no" aria-label="Not included" /> : <span className="text-[14px]">{v}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[13px] muted">Sample tiers for staging. On the live site, response targets are agreed per contract until the client sets them.</p>
        </div>
      </div>
    </SgSection>
  )
}

export function ProblemsPattern() {
  const rows = [
    ['Our sales team lives in spreadsheets.', 'Dynamics 365'],
    ['We type the same order into three systems.', 'AI & Automation'],
    ['Month-end takes a week.', 'Business Central'],
    ['Nobody trusts the numbers in our reports.', 'Power BI'],
  ]
  return (
    <SgSection id="problems" n="14 · Problem rows" title="Problems we solve." tone="white" lead="Short pain first, the fix second (PRD brand voice). Each row links to the service or platform that solves it.">
      <ProblemList items={rows.map(([p, fix]) => ({ key: p, statement: p, href: '#', fix, icon: <Workflow size={14} aria-hidden /> }))} />
      <div className="mt-6 flex items-center gap-2 text-[13px] muted"><MapPin size={14} aria-hidden /> Problem rows reuse the prompt chip; hover a row.</div>
    </SgSection>
  )
}
