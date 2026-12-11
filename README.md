# Sama Qurthba Electrical & Sanitary Ware

Static catalogue for an electrical supply shop selling sanitaryware, bathroom equipment and water heaters on Al Wasit Street beside Emirates Islamic Bank in Samnan, Sharjah.

## Pages

- `about.html`
- `bathroom-lighting-ideas.html`
- `choosing-well.html`
- `contact.html`
- `faq.html`
- `how-it-works.html`
- `index.html`
- `services/electrical-supplies.html`
- `services/sanitaryware-bathrooms.html`
- `services/water-heaters.html`
- `services.html`

## Vercel deployment

Select the Other framework preset. Serve the repository root (`.`) with empty install and build commands. Missing URLs use `404.html`.

The configured origin is `https://sama-qurthba.vercel.app`. To update the page metadata, sitemap, crawler instructions and this README before redeploying, run:

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile loading and checks

Photographs use responsive WebP candidates with srcset, sizes, width and height. Each hero has a matching high-priority responsive preload and fetchpriority="high". Below the hero, images load lazily with asynchronous decoding. Both above-the-fold typefaces are preloaded from self-hosted WOFF2 files with font-display: swap. The pages share one stylesheet and defer site.js.

Run `node qa/check.mjs`, `node qa/sloplint.mjs` and `node qa/lh.mjs` from the repository root with the shared dependencies and Chrome available. Each mobile Lighthouse report records Performance and cumulative layout shift.

## Contact and imagery

The owner still needs to confirm the WhatsApp number 050 986 3621. The Google rating could not be read live. No star rating is shown. The closing section links to “Read our reviews on Google”. Images labelled “Style inspiration” illustrate ideas and do not depict the client's work.
