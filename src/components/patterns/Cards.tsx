import { Calendar, ChevronRight, Clock, Quote } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { ActionLink, ButtonLink, Prompt } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { LevelTag, Seats, Tag } from '@/components/ui/Tag'
import type { ImageData } from '@/lib/view/image'

type Href = { label: string; href: string }

/* Flat, square cards from the style guide (§15). No border at rest; hover draws a 1 px ink hairline and turns the
   card's chip accent. */

/** Family card: icon tile, title (links to the family's hub), an optional line, three caps links. */
export function FamilyCard({ icon, title, href, line, links, state }: { icon: ReactNode; title: string; href?: string; line?: string | null; links: Href[]; state?: 'hover' }) {
  return (
    <article className={`card p-6 ${state === 'hover' ? 'is-hover' : ''}`}>
      <div className="flex items-start justify-between">
        <span className="icon-tile">{icon}</span>
        <span className="card-chip prompt bg-paper-200" aria-hidden>
          <ChevronRight size={14} strokeWidth={2.4} />
        </span>
      </div>
      <h3 className="mt-10 text-h4">
        {href ? (
          <Link href={href} className="hover:underline underline-offset-4 decoration-1">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      {line && <p className="mt-2 text-[14px] muted">{line}</p>}
      {/* The links read as the mega menu's rows: CMS titles run long, and caps would wrap. */}
      {/* Straight after the title, so the rules line up across the row whatever the link lengths. */}
      <div className="pt-6">
        <ul className="grid border-t hairline pt-3 [&>li]:-mx-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="mega-link">
                <span className="text-[15px] font-medium leading-snug">{l.label}</span>
                <Prompt />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export type CourseCardData = {
  title: string
  href: string
  topic?: string
  level?: { value: string; label: string }
  date?: { label: string; iso: string }
  duration?: string
  seats?: { capacity: number; taken: number; text?: string }
  price?: string
  priceNote?: string
  cta?: Href & { variant: 'primary' | 'outline' }
  /** A short muted line beside the button (e.g. why it is not bookable yet). */
  note?: string
}

/** Course card: topic + level tags, title, next date and duration, seat meter, price, one button. */
export function CourseCard({ course, labels, state }: { course: CourseCardData; labels: { nextDate?: string; duration?: string }; state?: 'hover' }) {
  return (
    <article className={`card p-6 ${state === 'hover' ? 'is-hover' : ''}`}>
      {(course.topic || course.level) && (
        <div className="flex flex-wrap gap-2">
          {course.topic && <Tag>{course.topic}</Tag>}
          {course.level && <LevelTag level={course.level.value} label={course.level.label} />}
        </div>
      )}
      <h3 className="mt-6 text-h4 min-h-[2.5em]">
        <Link href={course.href} className="hover:underline underline-offset-4 decoration-1">
          {course.title}
        </Link>
      </h3>
      {(course.date || course.duration) && (
        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[14px]">
          {course.date && (
            <>
              <dt className="muted inline-flex items-center gap-2">
                <Calendar size={14} aria-hidden />
                {labels.nextDate}
              </dt>
              <dd className="font-medium">
                <time dateTime={course.date.iso}>{course.date.label}</time>
              </dd>
            </>
          )}
          {course.duration && (
            <>
              <dt className="muted inline-flex items-center gap-2">
                <Clock size={14} aria-hidden />
                {labels.duration}
              </dt>
              <dd className="font-medium">{course.duration}</dd>
            </>
          )}
        </dl>
      )}
      <div className="mt-auto pt-6">
        {(course.seats || course.price) && (
          <div className="pt-5 border-t hairline flex items-end justify-between gap-4">
            {course.seats ? <Seats capacity={course.seats.capacity} booked={course.seats.taken} text={course.seats.text} /> : <span />}
            {course.price && (
              <p className="text-right leading-none">
                <span className="text-h3 font-display tabular-nums">{course.price}</span>
                {course.priceNote && <span className="block mt-1.5 text-[12px] muted">{course.priceNote}</span>}
              </p>
            )}
          </div>
        )}
        {course.cta && (
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <ButtonLink href={course.cta.href} size="sm" variant={course.cta.variant} data-nav-name={course.title}>
              {course.cta.label}
            </ButtonLink>
            {course.note && <p className="text-[13px] muted">{course.note}</p>}
          </div>
        )}
      </div>
    </article>
  )
}

/** Article card: photo 3:2, topic tag, title as the stretched link, date · read time. */
export function ArticleCard({ title, href, image, topic, meta }: { title: string; href: string; image: ImageData | null; topic?: string; meta?: ReactNode }) {
  return (
    <article className="card overflow-hidden">
      {image && (
        <div className="photo aspect-[3/2]">
          <Picture image={image} decorative sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw" />
        </div>
      )}
      <div className="p-6 flex flex-1 flex-col">
        {topic && (
          <div>
            <Tag>{topic}</Tag>
          </div>
        )}
        <h3 className="mt-4 text-h4">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </h3>
        {meta && <p className="mt-auto pt-4 caps-micro muted">{meta}</p>}
      </div>
    </article>
  )
}

export type CaseCardData = {
  title: string
  href: string
  image: ImageData | null
  tags: { label: string; tone?: 'accent' }[]
  result?: { figure: string; label: string }
  actionLabel: string
}

/**
 * Case-study card on ink. With a photo: photo | tags, figure, title, link (the style guide). Without one: the
 * result gets the left half to itself and the story the right, split by a hairline, so the card never has a hole.
 */
export function CaseStudyCard({ data, className = '' }: { data: CaseCardData; className?: string }) {
  const long = (data.result?.figure.length ?? 0) > 8
  const tags = data.tags.length > 0 && (
    <div className="flex flex-wrap gap-2">
      {data.tags.map((t) => (
        <Tag key={t.label} tone={t.tone}>
          {t.label}
        </Tag>
      ))}
    </div>
  )
  const figure = data.result && (
    <div>
      <p className={`font-display leading-[0.95] tracking-[-0.035em] text-accent tabular-nums ${long ? 'text-[clamp(2.5rem,1.9rem+2.2vw,3.5rem)]' : 'text-[clamp(3.25rem,2.4rem+3vw,4.5rem)]'}`}>
        {data.result.figure}
      </p>
      <p className="mt-3 text-[14px] text-on-dark-muted max-w-[36ch]">{data.result.label}</p>
    </div>
  )
  const link = (
    <ActionLink href={data.href} className="text-on-dark" data-nav-name={data.title}>
      {data.actionLabel}
    </ActionLink>
  )

  if (!data.image) {
    return (
      <article className={`card card--ink grid sm:grid-cols-2 ${className}`}>
        <div className="p-7 lg:p-8 flex flex-col gap-10">
          {tags}
          <div className="mt-auto">{figure}</div>
        </div>
        <div className="p-7 lg:p-8 flex flex-col border-t sm:border-t-0 sm:border-l hairline">
          <h3 className="text-h3 max-w-[18ch]">{data.title}</h3>
          <div className="mt-auto pt-10">{link}</div>
        </div>
      </article>
    )
  }

  return (
    <article className={`card card--ink overflow-hidden grid sm:grid-cols-2 ${className}`}>
      <div className="photo min-h-64">
        <Picture image={data.image} decorative sizes="(min-width: 1024px) 380px, 100vw" />
      </div>
      <div className="p-7 lg:p-8 flex flex-col">
        {tags}
        {figure && <div className="mt-10">{figure}</div>}
        <h3 className="mt-10 text-h4 max-w-[34ch]">{data.title}</h3>
        <div className="mt-auto pt-8">{link}</div>
      </div>
    </article>
  )
}

/** Testimonial: quote mark, the words, then who said it (role and a plain description of the company). */
export function TestimonialCard({ quote, name, role, company, portrait, className = '' }: { quote: string; name?: string | null; role?: string | null; company?: string | null; portrait?: ImageData | null; className?: string }) {
  const who = name || role
  return (
    <figure className={`card p-8 flex flex-col ${className}`}>
      <Quote size={22} className="text-accent-ink" aria-hidden />
      <blockquote className="mt-6 text-h4 font-display leading-snug">“{quote}”</blockquote>
      {(who || company) && (
        <figcaption className="mt-auto pt-8 flex items-center gap-4">
          {portrait && (
            <span className="photo w-12 h-12 shrink-0">
              <Picture image={portrait} decorative sizes="48px" />
            </span>
          )}
          <span>
            {who && <span className="block text-[15px] font-medium">{name ? [name, role].filter(Boolean).join(', ') : role}</span>}
            {company && <span className="block text-[13px] muted">{company}</span>}
          </span>
        </figcaption>
      )}
    </figure>
  )
}
