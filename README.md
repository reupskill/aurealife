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
  lib/site.ts          Waitlist count, price line, marker count (shown in several places, keep them true)
  lib/canvas.ts        Prices, currency picker and waitlist sign-up hooks
  app/site.css         The design: type scale, colours, layouts, heroes, tiles, forms
  app/layout.tsx       Font (Host Grotesk; Sora for the wordmark only) and metadata
  views/               One file per page
  components/          Shared pieces: SiteNav, SiteFooter, Photo, JoinSection, Questions, PriceBlock
public/photos/         Photography, each at 900 and 2000 pixels wide. Use it through <Photo name="..." />
```

## Notes

- **Photography** is stock from Pexels (free commercial licence, no attribution required). The people shown are models, not Aurea members.
- App screens and the small panels on photos show sample data and are labelled as examples.
- The page deliberately says little about how Aurea works. Keep operational detail (panel contents, cadence, logistics) off the site.
