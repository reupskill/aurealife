# Aurea — aurealife.co

Marketing site for Aurea (Aurea Life Science Limited). _On a mission to help humanity live more healthy years of life._

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Waitlist

The form posts to `/api/waitlist`, which forwards each sign-up as JSON
(`{ email, source, joinedAt }`) to the URL in the **`WAITLIST_WEBHOOK_URL`** environment variable.

Set it in Vercel → Project → Settings → Environment Variables, then redeploy. Any endpoint that accepts a JSON POST works
(Google Apps Script appending to a Sheet, Zapier, Make, a CRM webhook).

Until it is set, the form shows "The waitlist isn't open just yet" instead of a false confirmation, so no sign-up is silently lost.

## Structure

```
src/
  lib/site.ts               Waitlist count, price line, domain (shown in several places — keep them true)
  app/
    layout.tsx              Fonts (Instrument Serif, Inter, Sora), metadata
    page.tsx                Section order
    globals.css             Design tokens (@theme)
    api/waitlist/route.ts   Waitlist endpoint
  components/
    WaitlistForm.tsx        Email form + social proof + price line (client component)
    ui/                     Logo, Eyebrow, Heading
    sections/               Hero, Problem, Approach, Biology, MemberApp, Membership, Purpose, Faq, Join
public/images/              Photography
```

## Notes

- **Photography** is stock from Pexels (free commercial licence, no attribution required). The people shown are models, not Aurea members.
- **App dashboard** values in `MemberApp.tsx` are illustrative sample data and are labelled "Sample".
- The page deliberately says little about how Aurea works. Keep operational detail (panel contents, cadence, logistics) off the site.
