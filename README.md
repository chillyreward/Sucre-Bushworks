# Sucre Bushworks

The website for **Sucre Bushworks**, a Kenyan camping outfit: camping gear to hire or buy, campsites, guided trips and a journal. It reads like a field guide, not a shop. Nothing is paid for online: every plan ends in a WhatsApp message to the team, which is how Kenyan campers (mostly on phones) already like to organise trips.

**Live:** [sucre-bushworks.vercel.app](https://sucre-bushworks.vercel.app)

## What's in it

| Area | Route | Content file |
|---|---|---|
| Home | `/` | Hero, a "Where to next?" search band, gear picks, campsites, trips, journal, and how planning works |
| Gear | `/shop`, `/shop/[slug]` | `lib/data/gear.ts` |
| Campsites | `/campsites`, `/campsites/[slug]` | `lib/data/campsites.ts` |
| Guided trips | `/trips`, `/trips/[slug]` | `lib/data/trips.ts` |
| Journal | `/blog`, `/blog/[slug]` | `lib/data/blog.ts` |
| Inquiry basket | `/cart` | Gear, campsites and trips you've picked, sent to WhatsApp as one message |
| About, contact, privacy, terms | `/about`, `/contact`, `/privacy`, `/terms` | |

### How the basket works
`lib/context/InquiryContext.tsx` keeps the visitor's picks (with quantities for gear) in the browser's `localStorage`, so the basket survives a refresh. The basket page turns them into a pre-written WhatsApp message (`components/ui/WhatsAppButton.tsx`). There is no payment, stock-keeping or backend.

## Not finished yet

- `/login` is a sign-in screen only. Its form isn't connected to anything, and the site has no accounts.
- Footer social links point to `/coming-soon` until the real profile URLs are added (see `DESIGN.md`).

## Editing

Gear, campsites, trips and journal posts are plain TypeScript arrays in `lib/data/`. Add an item with a unique `slug`, and its page is generated. Images live in `public/images/`. The planning plan for photos is in `IMAGE_ASSET_GENERATION_PLAN.md` and `IMAGE_PROMPTS.md`.

## Design

`DESIGN.md` has the palette (forest black, jungle green, warm sand, campfire orange), the type (DM Serif Display with Manrope), the home-page wireframe and the decisions behind them. The round Sucre badge is the signature: it's the favicon and the nav mark.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

Pushing to `main` deploys to Vercel.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide-react icons, and self-hosted fonts through Fontsource.
