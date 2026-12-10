# Kadmoon, Inc. website

The public site for Kadmoon, Inc., a US custom-software company, served at
kadmoon.com.

## Stack

- Next.js 14 (App Router) + TypeScript, statically generated
- Tailwind CSS, dark theme, tokens in `tailwind.config.ts`
- One self-hosted font (Outfit variable) via `next/font/local`
- Contact form posts to `app/api/contact` (Prisma, mailer, rate limit)
- Deployed with Docker (see `DEPLOY.md`)

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run test:e2e
```

Content and design rules are in `CLAUDE.md`.
