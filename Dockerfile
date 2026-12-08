# Production image (Railway, behind Bunny). Needs `output: 'standalone'` in next.config.ts.
# Based on the Hearthpaw image: a standalone Next server plus a migration toolchain for Railway's pre-deploy step.

FROM node:22.17.0-alpine AS base
# Same pnpm as local development; corepack's default may be a different major.
RUN npm install -g pnpm@11.24.0
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

# Production dependencies plus the Payload config and migrations as source: what `payload migrate` needs. The
# standalone trace leaves out the Payload CLI and src/migrations, so the pre-deploy command runs from /app/migrate:
#   sh -c 'cd /app/migrate && node_modules/.bin/payload migrate'
FROM base AS migrate
RUN apk add --no-cache libc6-compat
WORKDIR /app/migrate
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc tsconfig.json ./
RUN CI=true pnpm install --frozen-lockfile --prod
COPY src ./src

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Pages are prerendered from Payload, so the build reads the database. Railway's private network isn't reachable
# during a build, so it uses the public proxy URL (a read-only role). Railway passes service variables declared as
# ARG here as build args.
ARG DATABASE_PUBLIC_URL
ARG NEXT_PUBLIC_SERVER_URL
ARG SITE_MODE
# next.config.ts and the Payload config read the media CDN origin from this (production builds only).
ARG BUNNY_CDN_URL
# A fixed key keeps Server Action ids the same from build to build, so a page the Bunny edge cached before a deploy
# can still submit after it. Declared only: Docker passes it to the RUN below as an environment variable.
ARG NEXT_SERVER_ACTIONS_ENCRYPTION_KEY

# PAYLOAD_SECRET is a throwaway placeholder: the build needs one to load the config, and the real secret must never
# be baked into a layer.
RUN DATABASE_URI="$DATABASE_PUBLIC_URL" \
    PAYLOAD_SECRET=build-time-placeholder-not-used-at-runtime \
    PAYLOAD_DB_PUSH=off \
    NEXT_PUBLIC_SERVER_URL="$NEXT_PUBLIC_SERVER_URL" \
    SITE_MODE="$SITE_MODE" \
    BUNNY_CDN_URL="$BUNNY_CDN_URL" \
    sh -c 'node scripts/wait-for-db.mjs && pnpm run build'

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Writable prerender cache. Uploads live on Bunny Storage in production (src/lib/storage/bunny.ts).
RUN mkdir .next media
RUN chown nextjs:nodejs .next media

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=migrate --chown=nextjs:nodejs /app/migrate ./migrate

USER nextjs
EXPOSE 3000
# Railway sets PORT; server.js listens on it.
ENV PORT=3000
CMD ["sh", "-c", "HOSTNAME=0.0.0.0 node server.js"]
