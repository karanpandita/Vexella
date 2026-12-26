# Vexella Pharmaceuticals

The website of Vexella Pharmaceuticals Pvt Ltd. React, Vite and Tailwind, with GSAP ScrollTrigger for the scroll animations.

## Run it

```bash
npm install
npm run dev      # work on it
npm run build    # make the live version in dist/
```

## Add or change a product

Edit `productList` in `src/constants/index.js`. Copy a block, give it a new `id`, and set its `form`, `group` and `kind`.

Write `kind` as the class of medicine, never as what it treats. India's Drugs Rules restrict advertising prescription medicines to the public, so the site states facts and makes no health claims.

For a pack photo, put two files in `src/assets/packs`:

- `NAME.webp`, about 1000 px on the long side
- `NAME-s.webp`, about 480 px on the long side

Then set `pack: 'NAME'`. A cut-out with a transparent background looks best. If the photo keeps its own background, also set `framed: true`. With `pack: null` the page shows a simple drawing of the form instead.

## Where things are

- `src/components`: one file for each part of the page
- `src/index.css`: colours, type and layout (the fonts and colours are at the top)
- `src/assets/fonts`: Newsreader for headings, Atkinson Hyperlegible Next for everything else. Both are free to use (SIL Open Font License).
- `src/lib/gsap.js`: the shared animation setup. Animations are off for people who ask for reduced motion.
