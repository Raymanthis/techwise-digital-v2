import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/render'
import { CourseCard } from '@/components/patterns/Cards'
import { SectionHead } from '@/components/patterns/SectionHead'
import { listCourses, listUpcomingSessions, trainingWords } from '@/lib/booking/data'
import { label } from '@/lib/view/copy'
import { siteCopy, sitePage } from '@/lib/view/site'

import { courseCardData } from './_components/courseCard'
import { pageMetadata } from './_components/pageMetadata'

const PATH = '/training'

export const generateMetadata = (): Promise<Metadata> => pageMetadata(PATH)

/**
 * The Training hub (PRD §6.5): the Pages doc's opener, then the course directory (one card per course with its next
 * date and seats left — no block lists courses, so the route draws it), then the rest of the doc's blocks.
 */
export default async function TrainingHub() {
  const page = await sitePage(PATH)
  if (!page?.layout?.length) notFound()
  const [courses, sessions, copy, words] = await Promise.all([listCourses(), listUpcomingSessions(), siteCopy(), trainingWords()])
  const l = copy.labels ?? {}
  const w = words.directory
  const [opener, ...rest] = page.layout
  const hasOpener = opener.blockType === 'hero'
  const cards = courses.map((c) => courseCardData(c, sessions.filter((s) => s.course.id === c.id), l, w))

  return (
    <>
      {hasOpener && <RenderBlocks blocks={[opener]} page={{ title: page.title, path: PATH }} rhythm="auto" />}
      {cards.length > 0 && (
        <section id="courses" className="surface-white" aria-labelledby={w.heading ? 'courses-title' : undefined}>
          <div className="wrap section" data-reveal>
            {w.heading && <SectionHead eyebrow={w.eyebrow} heading={w.heading} intro={w.intro} id="courses-title" className="mb-12 lg:mb-16" />}
            <div className={`grid gap-4 ${cards.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {cards.map((c) => (
                <CourseCard key={c.href} course={c} labels={{ nextDate: label(l.nextDate), duration: label(l.duration) }} />
              ))}
            </div>
          </div>
        </section>
      )}
      <RenderBlocks blocks={hasOpener ? rest : page.layout} page={{ title: page.title, path: PATH }} rhythm="auto" />
    </>
  )
}
