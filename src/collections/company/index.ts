import type { CollectionConfig } from 'payload'

import { CaseStudies } from './CaseStudies'
import { Certifications } from './Certifications'
import { FormSubmissions } from './FormSubmissions'
import { PrivateFiles } from './PrivateFiles'
import { Roles } from './Roles'
import { TeamMembers } from './TeamMembers'
import { Testimonials } from './Testimonials'

export const companyCollections: CollectionConfig[] = [
  TeamMembers,
  CaseStudies,
  Testimonials,
  Certifications,
  Roles,
  PrivateFiles,
  FormSubmissions,
]
