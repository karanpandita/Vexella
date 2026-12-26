# Vexella Pharmaceuticals

The website of Vexella Pharmaceuticals Pvt Ltd. React, Vite and Tailwind, with GSAP ScrollTrigger for the scroll animations.

Live at https://www.vexellapharmaceuticals.com

## Run it

```bash
npm install
npm run dev      # work on it
npm run build    # make the live version in dist/
```

The build writes one ready-made HTML file for every page, with its own title, description and data for Google, plus `sitemap.xml` and `robots.txt`. New products get their page by themselves.

## Add a pack photo

Put one picture in `src/assets/packs`, named after the product's page address. For the page `/products/azivex-500-tablets` that is `azivex-500-tablets.png` (webp and jpg work too). Nothing else to change. About 1000 px on the long side is enough, and a plain white or transparent background looks best.

To show a pack in the moving shelf at the top, add it to `lineup` in `src/components/Hero.jsx`. For the scroll scenes, add it to `packs` in `forms` in `src/constants/index.js`, and give it a width beside the others in `src/index.css`.

## Add or change a product

Edit `products` in `src/constants/index.js`. Copy a block, give it a new `id` and `slug`, and set its `form`, `range`, `actives` and `kind`. Once a page is live, keep its `slug`, because Google and other sites link to it.

Write `kind` as the class of medicine, never as what it treats. India's Drugs Rules restrict advertising prescription medicines to the public, so the site states facts and makes no health claims.

## Where things are

- `src/views`: the pages. `src/components`: the parts they are made of
- `src/pages.js`: every page's address, title, description and data for Google
- `scripts/prerender.mjs`: writes the HTML files, `sitemap.xml` and `robots.txt`
- `src/index.css`: colours, type and layout (the fonts and colours are at the top)
- `src/assets/fonts`: Red Hat Display for headings, Red Hat Text for the rest. Both are free to use (SIL Open Font License).
- `src/lib/gsap.js`: the shared animation setup. Animations are off for people who ask for reduced motion.
