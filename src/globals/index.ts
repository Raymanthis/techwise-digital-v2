import type { GlobalConfig } from 'payload'

import { FactSheet } from './FactSheet'
import { Footer } from './Footer'
import { Header } from './Header'
import { HowWeWork } from './HowWeWork'
import { SeoDefaults } from './SeoDefaults'
import { SiteCopy } from './SiteCopy'
import { Switches } from './Switches'

export const globals: GlobalConfig[] = [Header, Footer, FactSheet, HowWeWork, Switches, SeoDefaults, SiteCopy]
