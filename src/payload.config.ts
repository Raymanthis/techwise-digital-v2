import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { catalogueCollections } from './collections/catalogue'
import { companyCollections } from './collections/company'
import { Media } from './collections/Media'
import { trainingCollections } from './collections/training'
import { Users } from './collections/Users'
import { globals } from './globals'
import { siteMode } from './lib/site-mode'

// Fail the boot on a bad SITE_MODE value.
siteMode()

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: 'users',
    theme: 'light',
    components: {
      beforeDashboard: ['/components/admin/SampleDashboard'],
      beforeLogin: ['/components/admin/LoginIntro'],
      afterLogin: ['/components/admin/LoginHelp'],
      beforeNavLinks: ['/components/admin/NavBrand'],
      providers: ['/components/admin/AuthShell'],
      graphics: {
        Logo: '/components/admin/AdminLogo',
        Icon: '/components/admin/AdminIcon',
      },
    },
    meta: {
      titleSuffix: ' — TechWise Digital',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/icon.svg' }],
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: {
    translations: {
      en: {
        authentication: {
          backToLogin: 'Back to sign in',
          forgotPassword: 'Forgot password?',
          login: 'Sign in',
          logOut: 'Sign out',
          logout: 'Sign out',
          resetPassword: 'Reset password',
        },
      },
    },
  },
  collections: [Users, Media, ...catalogueCollections, ...trainingCollections, ...companyCollections],
  globals,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI },
    push: process.env.PAYLOAD_DB_PUSH !== 'off',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
})
