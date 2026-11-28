# TechWise Digital

Next.js (App Router) + Payload CMS 3, Postgres, Tailwind v4, TypeScript.

```
pnpm install
cp .env.example .env     # then fill in DATABASE_URI and PAYLOAD_SECRET
createdb techwise
pnpm migrate
pnpm dev                 # http://localhost:3330
```

The admin is at `/admin`.
