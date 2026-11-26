# AION WEBSITE

The launch website for **AionOS**: "Intelligence that's always on." It's a one-page site with a waitlist,
built to the AionOS brand guidelines (`design-reference/brand/AionOS-Brand-Guidelines.pdf`).

Everything about the website lives in this one folder. It is separate from the AionOS Python product in the parent folder; the two do not depend on each other.

## What's decided (from the brand work)

| | |
|---|---|
| Name | **AionOS**: AI + ON + OS. Greek *aion* = eternity |
| Logo | AI · lime switch (ON) · N · "OS" cut out of a solid system block |
| Taglines | "Intelligence that's always on." / "Always on. Never sharing." |
| Colours | Ink `#0A0A0A`, Paper `#FAFAFA`, Lime `#C6F432` (one accent per view), Lime ink `#4D6B00` for lime text on light |
| Fonts | Sora (headings), Manrope (body), IBM Plex Mono (labels, numbers) |
| Theme | Dark by default, light-mode toggle |
| Honesty rules | Status badge, every feature marked In progress / Planned, product screens labelled "concept", no invented users, reviews or stats |

## Stack

- **Next.js 16** (App Router, TypeScript), **Tailwind CSS v4**, **shadcn/ui** (Base UI)
- **Motion** for scroll reveals and the hero demo (respects reduced motion)
- **React Hook Form + Zod** for the waitlist form, a **Server Action** to save it
- **Supabase** (`leads` table), **Resend + React Email** (confirmation + notification)
- **Cloudflare Turnstile + honeypot** against spam
- **Vercel Analytics**; Metadata API, OG image, sitemap, robots, JSON-LD

## Run it

```bash
npm install
cp .env.example .env.local   # optional: fill in keys
npm run dev                  # http://localhost:3000
```

Without any keys the whole site works. The waitlist form tells visitors it isn't connected yet and saves nothing.

## Connect the waitlist

1. **Supabase**: create a free project and run `supabase/migrations/0001_leads.sql` in the SQL editor.
   Copy the project URL and the **service role** key into `.env.local`.
2. **Resend**: create a free account, verify your domain, then add `RESEND_API_KEY`, `RESEND_FROM` and
   `LEADS_NOTIFY_EMAIL`.
3. **Turnstile** (optional): create a widget in Cloudflare and add both keys.

## Deploy (Vercel)

1. Push the repo to GitHub and import it in Vercel. Set **Root Directory** to `AION WEBSITE`.
2. Add the same environment variables in Vercel → Settings → Environment Variables.
3. Set `NEXT_PUBLIC_SITE_URL` to the real domain once it's connected.

## Before launch: placeholders to fill

- `public/images/founder.jpg`: your photo (initials show until it exists)
- `src/lib/site.ts`: `company`, `links.contactEmail`
- `NEXT_PUBLIC_SITE_URL`
- `src/app/privacy/page.tsx`: have it reviewed
- A trademark check for "AionOS" in the software category

## Where things live

```
src/
  app/            page.tsx (home), privacy/, actions/waitlist.ts, sitemap, robots, icons, OG image
  components/
    brand/        logo.tsx (wordmark + app icon)
    sections/     hero + every home-page section
    product/      hero demo, dashboard preview, product-in-context photo
    site/         header, footer, waitlist form, buttons, reveal, theme toggle
    ui/           shadcn components
  emails/         React Email templates
  lib/            content.ts (all copy), site.ts (links), validation.ts, server/ (Supabase, Resend, Turnstile)
public/images     brand photos (Unsplash, credited on the page)
supabase/         database migration
design-reference/ not part of the running site:
  brand/                 brand guidelines (PDF + source), brand book, logo SVGs, photos
  first-html-prototype/  the first single-file version of the page
  prompts/               the original brand and website prompt
```

To change wording, edit `src/lib/content.ts`. To change links, edit `src/lib/site.ts`.
