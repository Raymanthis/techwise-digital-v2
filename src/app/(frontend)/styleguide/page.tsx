import type { Metadata } from 'next'

import { cookieCopy } from '@/lib/view/chrome-copy'
import { label } from '@/lib/view/copy'
import { siteCopy } from '@/lib/view/site'

import { SgSection } from './Section'
import { CookieDemo, LoadersDemo, MapDemo, MegaDemo, MobileNavDemo } from './sections/Chrome'
import { ButtonsSection, DropdownsSection, FieldsSection, ScrollbarsSection, SmallControlsSection, TabsAccordionSection, TagsSection } from './sections/Controls'
import { ColourSection, IconSection, ImagerySection, LayoutSection, LogoSection, TypeSection } from './sections/Foundations'
import { HeroDemo } from './sections/Hero'
import { CardsSection, CompanyPattern, PrinciplesPattern, ProblemsPattern, RailSection, ServicesAccordionPattern, StatementPattern, TrainingSection } from './sections/Patterns'
import { Toolbar } from './Toolbar'

export const metadata: Metadata = {
  title: 'Style guide',
  robots: { index: false, follow: false },
}

const INDEX = [
  ['logo', 'Logo'], ['colour', 'Colour'], ['type', 'Type'], ['layout', 'Layout'], ['icons', 'Icons'], ['imagery', 'Imagery'],
  ['buttons', 'Buttons'], ['small', 'Small controls'], ['tags', 'Tags'], ['fields', 'Fields'], ['dropdowns', 'Dropdowns'], ['scrollbars', 'Scrollbars'],
  ['tabs', 'Tabs, accordions'], ['problems', 'Problem rows'], ['cards', 'Cards'], ['rail', 'Rail'], ['training', 'Training'], ['sections', 'Sections'], ['chrome', 'Chrome'], ['motion', 'Motion'], ['map', 'Map'],
]

export default async function StyleguidePage() {
  const copy = await siteCopy()
  return (
    <>
      <HeroDemo />

      <nav aria-label="Style guide contents" className="surface-ink-950 sticky top-14 z-30 border-b hairline">
        <div className="wrap flex gap-5 overflow-x-auto scroll-none h-11 items-center caps-micro whitespace-nowrap">
          <span className="text-accent">TechWise · Style guide v1</span>
          {INDEX.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="text-on-dark-muted hover:text-on-dark">{label}</a>
          ))}
        </div>
      </nav>

      <div>
        <LogoSection />
        <ColourSection />
        <TypeSection />
        <LayoutSection />
        <IconSection />
        <ImagerySection />
        <ButtonsSection />
        <SmallControlsSection />
        <TagsSection />
        <FieldsSection />
        <DropdownsSection />
        <ScrollbarsSection />
        <TabsAccordionSection />
        <ProblemsPattern />
        <CardsSection />
        <RailSection />
        <TrainingSection />

        <section id="sections" aria-labelledby="sections-h" className="surface-paper">
          <div className="wrap pt-20 lg:pt-24 pb-4">
            <span className="eyebrow caps-micro">18 · Sections</span>
            <h2 id="sections-h" className="mt-4 text-h2">The reference’s bands, in TechWise’s words.</h2>
          </div>
        </section>
        <StatementPattern />
        <ServicesAccordionPattern />
        <CompanyPattern />
        <PrinciplesPattern />

        <SgSection id="chrome" n="19 · Chrome" title="Mega menu, mobile, cookies." lead="Each mega panel has the PRD’s four parts: intro, grouped links with a line each, one featured card, one action. Hover a link for the prompt. The real header (top of the page) opens these on hover, click and keyboard; Escape closes.">
          <MegaDemo />
          <div className="mt-14 grid gap-10 grid-cols-1 lg:grid-cols-[390px_1fr] items-start">
            <div className="min-w-0">
              <p className="caps-micro muted mb-4">Mobile menu · 390</p>
              <MobileNavDemo />
            </div>
            <div className="min-w-0">
              <p className="caps-micro muted mb-4">Cookie notice and preferences</p>
              <CookieDemo copy={cookieCopy(copy)} />
            </div>
          </div>
        </SgSection>

        <SgSection id="motion" n="20 · Motion" title="First load and preload." tone="white" lead="The W draws stroke by stroke, the accent upstroke last; the name types in behind the caret; the screen lifts. Page changes over ~300 ms get a 2 px accent bar and three squares naming the destination. Reduced motion: no drawing, no blinking.">
          <LoadersDemo skipLabel={label(copy.loaders?.skip)} loadingLabel={label(copy.loaders?.loading)} />
        </SgSection>

        <SgSection id="map" n="21 · Map" title="Office map." lead="OpenStreetMap through Leaflet, greyed and warmed toward paper. No cookies. The pin is the ink square with the accent pixel; zoom uses the square buttons; attribution stays visible.">
          <MapDemo />
        </SgSection>
      </div>

      <Toolbar />
    </>
  )
}
