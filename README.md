# Sama Qurthba Electrical & Sanitary Ware

A static catalogue for the shop in Samnan, Sharjah. The **Reflected Light** redesign uses a calm palette of warm porcelain and soft stone, with charcoal for text, product sections and the footer. Brass accents mark links, focus outlines and fine details. The site keeps its full-screen photographs, Forum headings, Albert Sans body text and 21st.dev Big Wordmark footer.

The verified shop phone is +971 50 986 3621. **The owner has not confirmed WhatsApp on this number.** Each WhatsApp link uses the shop phone and includes a message about the current page.

## Public pages

| Page | File |
| --- | --- |
| Home (`/`) | `index.html` |
| Services | `services.html` |
| Electrical supplies | `services/electrical-supplies.html` |
| Sanitaryware & bathrooms | `services/sanitaryware-bathrooms.html` |
| Water heaters | `services/water-heaters.html` |
| How it works | `how-it-works.html` |
| Choosing well | `choosing-well.html` |
| Bathroom & lighting ideas | `bathroom-lighting-ideas.html` |
| About | `about.html` |
| FAQ & booking | `faq.html` |
| Contact | `contact.html` |

## Vercel deployment

The production origin is `https://sama-qurthba.vercel.app`. Select the **Other** preset and serve the static files from the repository root (`.`). Leave the install and build commands empty. Keep the `.html` extensions on inner pages.

The sitemap lists the 11 canonical URLs above. Missing URLs at any depth use `404.html`, which has root-relative navigation and assets, carries `noindex` and stays out of the sitemap.

To change domains, pass the new origin to `node scripts/set-site-url.mjs`. It reads the canonical in `index.html` and updates the canonical and social tags, sitemap, robots file and this README. Running it with the current origin leaves the files unchanged.

## Loading and previews

Each page preloads its responsive WebP cover. Home switches from the portrait to the wide photo when the viewport is at least as wide as it is tall. Other images have reserved dimensions, lazy loading and asynchronous decoding. The pages preload both local WOFF2 fonts, use one stylesheet with `font-display: swap` and defer `site.js`.

Vercel caches images, fonts and the favicon for one year. Unchanged WebP and WOFF2 files keep `?v=2`. The favicon and 1200 × 630 WhatsApp preview use the first eight hex digits of each file’s SHA-256 hash as the `v` parameter. When replacing an asset, update every reference, including preloads, responsive image candidates, CSS and the 404 page.

Open Graph and Twitter use the same absolute URL for `/images/whatsapp-preview.jpg`, including its version. Canonical links and `og:url` remain free of query parameters.

## Local checks

Run these commands from the repository root with Chrome and the Hallmark skill installed. The QA scripts resolve `playwright-core`, `puppeteer-core`, `lighthouse` and `chrome-launcher` from `qa/node_modules`. Set `CHROME_PATH` if Chrome is installed elsewhere.

- `node qa/server.mjs` prints a local preview URL.
- `node qa/check.mjs` checks all 11 pages and the 404 at 360, 390 and 430 px, including layout, text size, tap targets, links, keyboard controls, contrast, metadata and asset loading.
- `node qa/sloplint.mjs` runs the static and rendered Hallmark checks on all 12 documents.
- `node qa/lh.mjs` measures mobile Lighthouse scores and layout shift for the 11 public pages.
- `node qa/shots.mjs` captures the mobile and desktop pages.
- `python3 qa/contrast.py` checks palette contrast. Run `node qa/hero-contrast.mjs` for contrast over photographs and `node qa/hero-brightness.mjs` for image brightness. The brightness check needs Python with Pillow and NumPy.

Reports and screenshots stay in the ignored `qa/reports/` and `.hallmark/shots/` directories.
