# nidhulogy.in

Portfolio and booking site for **Nidhi Dubey (@nidhulogy)**: model, creator and biology teacher.

- Phone-first, light and dark mode (follows the phone's setting, with a switch)
- Static site (Next.js export) served by Netlify, no server to run
- Brand enquiries go to **Telegram** with the full message and one-tap reply buttons

## Edit the content

Almost everything lives in **`src/data/site.ts`**: every page's text, portfolio series, stats, measurements, contact details, brands, services, process, FAQs, reels, YouTube videos and PDFs.
A value left as `null` (or an empty list) hides that part of the site, so nothing unfinished shows.

Photos live in `public/images/` and are listed in `src/data/images.json` (alt text, category, tier, crops).
Logos and icons are in `public/brand/` and `public/`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # tests for the Telegram alert
npm run build    # static site in ./out
```

## Deploy on Netlify (one time)

1. **Add the site:** Netlify → Add new site → Import from GitHub → `menntunofficial/nidhulogy-fe`.
   The build settings come from `netlify.toml` (build `npm run build`, publish `out`).
2. **Telegram alerts:** Site configuration → Environment variables → add
   - `TELEGRAM_BOT_TOKEN`: from @BotFather
   - `TELEGRAM_CHAT_ID`: send your bot a message, open
     `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy the number after `"chat":{"id":`.
     For a group, add the bot to the group and use the group id (it starts with a minus sign).
     If Telegram later upgrades the group to a supergroup, alerts follow the new id automatically
     and the function log shows the new id to save here.
   - `TELEGRAM_FANS_CHAT_ID`: the group that receives anonymous fan notes from `/notes/`
     ("Nidhulogy Fans Msg"; the id is the negative number from getUpdates). Same bot, different group. A photo or video sent with
     a note arrives as a blurred (spoiler) reply under the note; tap to reveal it.

   Then trigger a new deploy so the function picks them up.
3. **Forms:** Netlify → Forms → enable form detection if it's off. Both forms (`enquiry` and `fan-note`) are registered from `public/__forms.html`.
4. **Domain:** Domain management → Add domain → `nidhulogy.in`. Copy the DNS records Netlify shows into GoDaddy
   (or point GoDaddy's nameservers to Netlify). HTTPS is issued automatically.
5. **Test:** send an enquiry from the live site. It should arrive in Telegram within a few seconds,
   and is also saved under Netlify → Forms.

## Send a treat (/treat/)

Fans pick a treat (₹51 chai up to ₹1,100 "next trip", or any amount) and pay over UPI to `nidhidubey15@ptyes`.
The QR codes are generated on the page from `treats` in `src/data/site.ts` (change the UPI ID, amounts or wording there).
Phones get a "Pay in UPI app" button and "Save QR" (to scan from the gallery). Set `treats.wishlistUrl` to show a wishlist for physical gifts.
A fan note can say "I'm also sending a treat"; Telegram shows it, but payments themselves only appear in her UPI app.

## SEO and share previews

- Every page sets its title, description, canonical link and its own share card through `pageMeta()` in `src/lib/seo.ts`.
- Share cards live in `public/og/*.jpg` (1200x630). To redraw them after changing a title or photo:
  `python3 scripts/og_cards.py . <folder with Fraunces.ttf, Manrope.ttf, Caveat.ttf>`
- Structured data: Person and WebSite on every page, plus page types (ProfilePage, AboutPage, CollectionPage with the
  image gallery, ContactPage, a services list and FAQ on Collaborate) and breadcrumbs.
- The site address comes from Netlify's `URL` at build time, so links follow the primary domain automatically.
- Google Search Console: add the property, choose the HTML tag method and paste its `content` value into
  `site.googleSiteVerification` in `src/data/site.ts`; then submit `/sitemap.xml`.

## How enquiries work

```
Visitor fills the form ─► Netlify Forms (spam filter + saved copy)
                           └─► netlify/functions/submission-created.mjs ─► Telegram message with
                                                                            WhatsApp and email reply buttons
```

If Telegram is down or the variables are missing, the enquiry is still saved in Netlify Forms and the function logs the reason.

## Structure

```
src/app/            pages: home, portfolio, about, collaborate, contact, privacy, 404, sitemap, robots, manifest
src/components/     header, footer, bottom bar, masonry gallery + viewer, enquiry form, shared blocks, YouTube embed
src/data/site.ts    all editable content
src/data/images.json photo catalogue
netlify/functions/  Telegram alert
public/__forms.html hidden copy of the form for Netlify
tests/              tests for the alert
```
