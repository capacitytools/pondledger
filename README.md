# PondLedger

PondLedger is a planned content-driven aquaculture publishing platform for small-scale and urban catfish farmers in Nigeria.

> Real numbers, water science, and profitable harvests for modern catfish farmers.

## Product scope

The platform is intended to cover:

- Pond setup and startup costs
- Feeding and feed-conversion ratio (FCR)
- Water chemistry and aeration
- Grading and fish health
- Farm calculators
- Downloadable planning tools
- Educational articles
- Lead capture
- Comments
- Relevant affiliate products

## Technology

- Next.js 15.1.3 and React 19
- TypeScript
- Tailwind CSS 3
- Supabase PostgreSQL and Supabase Auth
- @supabase/ssr for cookie-aware authentication
- react-markdown and remark-gfm for article content
- Lucide React icons

## Requirements

- Node.js 22
- npm
- A Supabase project for database-backed functionality

## Local setup

1. Clone the repository.
2. Install dependencies:

   npm install

3. Copy .env.example to .env.local.
4. Add the Supabase project URL and anon key to .env.local.
5. Apply the SQL migration in:

   supabase/migrations/001_initial_schema.sql

6. Start the development server:

   npm run dev

The current repository is an early scaffold. Application routes and the editorial interface are subsequent implementation work.

## Environment variables

| Variable | Exposure | Purpose |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL | Browser and server | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Browser and server | Public Supabase key |
| SUPABASE_SERVICE_ROLE_KEY | Server only | Elevated server operations |
| NEXT_PUBLIC_GA_ID | Browser | Optional analytics |
| NEXT_PUBLIC_ADSENSE_PUBLISHER_ID | Browser | Optional AdSense |
| CLOUDINARY_CLOUD_NAME | Server/config | Cloudinary cloud name |
| CLOUDINARY_API_KEY | Server only | Cloudinary API key |
| CLOUDINARY_API_SECRET | Server only | Cloudinary API secret |
| PRODUCT_CHECKOUT_URL | Server/config | Product checkout URL |
| PRODUCT_PRICE_DISPLAY | Public display | Product price |

Never commit .env.local or any secret.

Never expose the service-role key in client code.

## Database

The initial migration creates:

- Authors
- Categories
- Content clusters
- Posts
- Post revisions
- Redirects
- Affiliate links and clicks
- Leads
- Comments
- Topic backlog

Row-level security is enabled.

Public policies are intentionally limited.

Authenticated editorial policies have not yet been implemented.

## Brand configuration

The source of truth is config/site.ts.

Brand: PondLedger

Domain: pondledger.com

Locale: en-NG

Market: Nigeria

Primary: #0F4C5C

Secondary: #1B7A8C

Accent: #D97706

Surface: #F8FAFC

Contact details, social URLs, advertising identifiers, product pricing and checkout links remain owner-supplied TODO values.

## Available scripts

- npm run dev
- npm run build
- npm run start
- npm run lint
- npm run typecheck

## Current status

This repository is the Phase 1 scaffold baseline.

It contains project configuration and the initial database migration.

Public application pages, editorial/admin workflows, calculators, tests and CI are subsequent implementation work.

See HANDOFF.md for the audit, implementation decisions, known gaps and next phase.