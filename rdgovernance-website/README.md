# rdgovernance.com

Personal consulting and thought-leadership site for Rishi Dave (RD).
**Data Governance. AI Governance. By Design.**

Built with Next.js (App Router), TypeScript and Tailwind CSS. Content is MDX
on the filesystem, isolated behind `lib/content.ts` so a headless CMS can
replace it later without touching components.

---

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in the keys you have
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run build   # production build (must pass with zero errors)
npm run lint    # ESLint (next/core-web-vitals)
npm start       # serve the production build locally
```

The site runs without any env variables: the Governance Wire fetches public
RSS feeds directly, and the form/newsletter show a friendly error until their
keys are configured.

## Environment variables

All variables are documented inline in [`.env.example`](.env.example).

| Variable | Purpose | Required for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, JSON-LD | SEO (defaults to `https://rdgovernance.com`) |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms key for the inquiry form | Inquiry form |
| `BUTTONDOWN_API_KEY` | Buttondown API key (server-side only) | Newsletter signup |
| `NEXT_PUBLIC_FEATURE_CHAT` | Phase 2 flag | keep `false` |
| `NEXT_PUBLIC_FEATURE_QUIZ` | Phase 3 flag | keep `false` |
| `NEXT_PUBLIC_FEATURE_COMMENTS` | Phase 4 flag | keep `false` |
| `ANTHROPIC_API_KEY` | Phase 2 chatbot (unused until then) | not yet |
| `NEXT_PUBLIC_GISCUS_*` | Phase 4 comments (unused until then) | not yet |

- **Web3Forms key:** create one free at [web3forms.com](https://web3forms.com)
  using `hello@rdgovernance.com`. Submissions arrive by email.
- **Buttondown key:** [buttondown.com/settings/api](https://buttondown.com/settings/api).
  The key stays server-side; the signup band posts to `/api/newsletter`.

## Deploying to Vercel (free tier)

1. Push this repository to GitHub.
2. In [vercel.com/new](https://vercel.com/new), import the repository.
3. **Root Directory:** set it to `rdgovernance-website` (the app lives in a
   subfolder of the repo). Framework preset: Next.js. No other build settings
   are needed, and no `vercel.json` is required.
4. Add the environment variables from the table above (Production +
   Preview), then deploy.
5. After the first deploy, add the domain: Project → Settings → Domains →
   add `rdgovernance.com` and `www.rdgovernance.com`.

The Governance Wire uses ISR with a 24 hour revalidation, so feeds refresh
daily with zero manual work on the free tier.

## Pointing the Namecheap domain

In Namecheap: **Domain List → rdgovernance.com → Manage → Advanced DNS**,
remove any existing parking records, then add:

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| A | `@` | `76.76.21.21` | Automatic |
| CNAME | `www` | `cname.vercel-dns.com` | Automatic |

Notes:

- `76.76.21.21` is Vercel's apex A record and `cname.vercel-dns.com` is its
  CNAME target. Vercel shows the same values (and any newer ones) on the
  domain settings screen; if the dashboard shows different values, use those.
- Set `www.rdgovernance.com` to redirect to `rdgovernance.com` in Vercel's
  domain settings (or vice versa, pick one canonical host).
- DNS can take up to an hour to propagate. Vercel issues the HTTPS
  certificate automatically once it verifies the records.

## Adding a new article

1. Create `content/articles/<slug>.mdx`. The file name becomes the URL:
   `/insights/<slug>`.
2. Start the file with frontmatter:

   ```mdx
   ---
   title: "Your headline"
   description: "One-sentence summary shown on cards and in search results."
   date: "2026-09-01"
   category: "Data Governance"
   author: "Rishi Dave"
   ---

   Body in Markdown/MDX starts here.
   ```

   `category` must be one of: `Data Governance`, `Data Strategy`,
   `Data Quality`, `Data Privacy`, `Metadata & Cataloging`, `AI Governance`.
3. Commit and push. The build picks it up automatically: listing page,
   article page, related articles, sitemap and reading time all update.

The two shipped articles are placeholders; replace their content and keep
the frontmatter shape.

## Architecture notes

```
app/                  Routes (App Router)
  api/feed/           Governance Wire RSS aggregation (ISR, 24h)
  api/newsletter/     Buttondown proxy (keeps the API key server-side)
  api/chat/           Phase 2 stub
  insights/[slug]/    MDX article pages
  tools/maturity-check/  Phase 3 stub
components/           UI components (design system from the prototype)
  chat/               Phase 2 stub components
content/articles/     MDX articles (the "CMS" for now)
lib/
  content.ts          Content access layer (swap for a CMS later)
  feed.ts             RSS sources + aggregation logic
  flags.ts            Feature flags
  site.ts             Site constants, taxonomy, credentials
  schema.ts           JSON-LD (Person + ProfessionalService)
```

Design tokens (colors `#1E2F55` indigo, `#0B6B5D` teal, `#9A5A0B` amber,
`#F6F8FA` paper; Space Grotesk headings, IBM Plex Sans body, IBM Plex Mono
labels; 8px grid) live in `tailwind.config.ts` and `app/globals.css`.

**Legal constraint on the Governance Wire:** headlines, source labels and
outbound links only. Never scrape or republish article body text.

## Phase plan and feature flags

Phase 1 (this build): all pages, the Governance Wire, inquiry form,
newsletter band, SEO, accessibility.

| Phase | Feature | Flag | Where to build |
| --- | --- | --- | --- |
| 2 | "Ask RD's assistant" chatbot | `NEXT_PUBLIC_FEATURE_CHAT` | `components/chat/`, `app/api/chat/route.ts` |
| 3 | DCAM-lite maturity quiz | `NEXT_PUBLIC_FEATURE_QUIZ` | `app/tools/maturity-check/page.tsx` |
| 4 | Giscus article comments | `NEXT_PUBLIC_FEATURE_COMMENTS` | `components/CommentsSlot.tsx` |
| 5 | Community / auth (optional) | none yet | keep all data access behind `lib/` so Supabase can slot in |

To enable a phase: implement the TODOs in the stub files, set its flag to
`true` in Vercel env settings, and redeploy. Flags are `NEXT_PUBLIC_` and
inlined at build time, so a redeploy is required after flipping one. All
stubs render nothing (or 404) while their flag is `false`.

## Quality bar

- `npm run build` and `npm run lint` pass with zero errors.
- Lighthouse targets: 90+ on Performance, Accessibility, Best Practices, SEO.
- Responsive at 360 / 768 / 1024 / 1440.
- Accessibility: visible focus rings, reduced-motion support, aria labels on
  tabs/forms, 48px tap targets.
