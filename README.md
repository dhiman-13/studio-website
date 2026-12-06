# S.K. Studio website (Raiwali, Ambala)

The website for **S.K. Studio**: wedding and event photography, films, live streaming and photo frames in Raiwali, Ambala, Haryana.

It is a fast, simple website built with [Astro](https://astro.build). It has no database and no monthly cost.
It can be hosted free on Netlify or Vercel.

---

## 1. Run it on your computer

You need **Node.js 22.12 or newer**. Download the "LTS" version from https://nodejs.org.

Open a terminal in this folder and run:

```
npm install
npm run dev
```

Then open **http://localhost:4321** in your browser. The page refreshes by itself when you save a change.

Other useful commands:

| Command | What it does |
| --- | --- |
| `npm run photos` | Converts new photos in `photos-original/` into fast web images |
| `npm run build` | Makes the final website in the `dist/` folder (also runs `photos`) |
| `npm run preview` | Shows the finished `dist/` website at http://localhost:4321 |
| `npm run check-config` | Lists the details still missing from `src/data/site.js` |
| `npm run brand-images` | Re-makes the share image (`og-image.jpg`) and icons |

---

## 2. Add or replace photos

1. Put your photos (JPG or PNG, full size is fine) into the matching folder:

   ```
   photos-original/
     wedding/          wedding photos
     prewedding/       pre-wedding shoots
     candid/           candid moments
     events/           birthdays, jagrans, functions
     frames/           photo frames made at the studio
     studio/           shopfront, team. Name the owner's photo "owner.jpg"
     live-streaming/   photos of the live-stream setup
   ```

2. Run `npm run photos` (or just `npm run build`).

That's it. The gallery, the home-page hero slider, the live-streaming photo and the owner photo all fill in by themselves.
The grey placeholder blocks disappear as soon as real photos exist.

**Tips**

- **Give files a descriptive name**, like `bride-groom-pheras-barwala.jpg`. The name becomes the photo's description for Google
  ("Bride groom pheras barwala, photographed by S.K. Studio"). Camera names like `IMG_1234.jpg` get a general description instead.
- **To improve a description or add a caption**, open `src/data/gallery.json` and edit `"alt"` (description for Google and blind visitors)
  or `"caption"` (shown in the gallery). Your edits are kept the next time you run `npm run photos`.
- **To choose the 12 photos on the home page**, set `"featured": true` on them in `gallery.json`. Otherwise a mix is picked automatically.
- **To choose the hero (top) photos**, list them in `heroPhotos` in `src/data/site.js`, e.g. `['wedding/couple.jpg']`. Wide (landscape) photos look best.
- **To remove a photo**, delete it from `photos-original/` and run `npm run photos`.
- After adding photos, run `npm run brand-images` so the WhatsApp/Facebook share image uses one of your photos.
- Only use photos taken by S.K. Studio.

---

## 3. Edit phone, hours, address and other details

**Everything is in one file: `src/data/site.js`.**

Open it in any text editor (Notepad works; VS Code is nicer), change the value between the quotes, save, and rebuild.

- Values that still look like `'[LANDMARK]'` are **not filled in yet**. The website hides them automatically, so nothing broken is ever shown.
- Run `npm run check-config` to see what is still missing.
- **Name, address and phone must match your Google Business Profile exactly.** This matters for ranking on Google Maps.
- **Opening hours** need two parts: `text` (what visitors read) and `schema` (the same hours for Google). There is an example in the file.
- **YouTube films:** paste the video ID (the part after `watch?v=` in a YouTube link) into `films`.
- **Reviews:** add real Google reviews to `src/data/reviews.json` like this:

  ```json
  [
    { "name": "Customer name", "text": "What they wrote", "rating": 5, "date": "2025-02-14" }
  ]
  ```

  While the list is empty, the site shows a "Leave us a review on Google" button instead. Never add made-up reviews.

---

## 4. Put the website online (free) and connect your domain

### Option A: Netlify drag-and-drop (easiest, no account setup needed beyond sign-up)

1. Run `npm run build`.
2. Go to https://app.netlify.com/drop and drag the **`dist`** folder onto the page.
3. Your site is live at an address like `something.netlify.app`.
4. To update the site later, build again and drag the new `dist` folder onto your site's **Deploys** page.

### Option B: Netlify or Vercel connected to GitHub (updates automatically)

1. Put this folder in a GitHub repository (include `photos-original/`, but not `node_modules/` or `dist/`).
2. On Netlify: **Add new site → Import an existing project →** pick the repository. The settings in `netlify.toml` are already correct.
   On Vercel: **Add New → Project →** pick the repository. Vercel detects Astro by itself.
3. Every time you push a change to GitHub, the site rebuilds by itself.

### Connect your domain (e.g. skstudioraiwali.com)

1. Buy the domain (GoDaddy, Hostinger, Namecheap, Google Domains/Squarespace and similar).
2. In Netlify: **Site configuration → Domain management → Add a domain**. In Vercel: **Project → Settings → Domains**.
3. Follow the instructions shown. Usually you either change the domain's **nameservers** to the ones Netlify gives you,
   or add the **A / CNAME records** it shows, at the company where you bought the domain.
4. HTTPS (the padlock) is switched on automatically, usually within an hour.
5. **Important:** put the final address in `url` in `src/data/site.js` (e.g. `'https://skstudioraiwali.com'`) and rebuild.
   This keeps Google links, the sitemap and share previews correct.

---

## 5. After the site is live: tell Google

1. **Google Business Profile:** open your profile (search "S.K. Studio Raiwali" on Google while logged in, or go to
   https://business.google.com), choose **Edit profile → Contact → Website**, and paste your website address.
2. **Google Search Console** (free): https://search.google.com/search-console. Add your domain, then under **Sitemaps** submit
   `sitemap-index.xml`. Google will then find and index the pages faster.
3. Ask happy customers to leave a Google review. Use the "Ask for reviews" link from your Business Profile, and put that link
   in `googleReviewLink` in `src/data/site.js`.

---

## What's inside

```
photos-original/        your original photos (you add these)
public/                 files copied as-is: icons, share image, generated web photos, Hindi font
scripts/                photo converter, Hindi font trimmer, icon/share-image maker, config checker
src/data/site.js        ← THE file with all business details
src/data/gallery.json   list of photos (made by `npm run photos`; alt/caption/featured editable)
src/data/reviews.json   real customer reviews (empty to start)
src/components/         the parts of the page (Hero, Services, Gallery, Films, Contact, …)
src/layouts/            page frame: SEO tags, Google business data, header, footer
src/pages/              index (home), gallery, privacy, 404, robots.txt
src/styles/global.css   colours, fonts, layout and animations
```

**Animations:** the home page has gentle motion (hero entrance, Ken Burns slideshow, drawing icons, counting numbers, reveal on scroll).
Visitors whose phone or computer is set to "reduce motion" automatically see a still version.
On Windows this setting is **Settings → Accessibility → Visual effects → Animation effects**. If it is off, you won't see the animations on that computer.

**Not to be confused with:** "SK Studio" in Rewari (skstudiorewari.com) is a different business. Never copy its content, photos or numbers.
