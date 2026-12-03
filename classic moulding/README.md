# Classic Mouldings

A Next.js App Router homepage concept for Classic Mouldings. The photographs and brand marks are from the current Classic Mouldings website.

## Run locally

Use Node.js 20.9 or newer. From this directory:

```sh
npm ci
npm run dev
```

Open the root route. To verify a production build, run `npm run build` and then `npm start`.

The homepage offers product browsing, a selected project gallery, showroom directions, and contact links. Catalog, service, and project detail destinations belong to the existing site. Sales actions use phone and email links.

## Current design direction

The hero uses a wide lobby photograph and a framed wall-panel detail below an oversized headline, drawing on the Place Portfolio and Product Stage references (8 and 10). The original footer’s bronze finish sits behind the masthead. Instrument Serif carries the headline, with Manrope for copy and controls. On phones the title and calls to action stack above the photograph.

The palette pairs limestone and warm sand surfaces with bronze accents, deep olive for projects, and espresso for contact. The hero animates on load and pins as the material library scrolls over it. Each photograph in the library opens its catalogue category.

Selected projects use the Place Portfolio direction (reference 8), with one lead photograph and a compact index below. The showroom section pairs a wide interior photograph with a location directory. At the end of the library, the viewport holds while the full project chapter turns in from right to left. Ordinary vertical scrolling resumes after the turn. The showroom photograph settles into its final crop as it enters view. The chapter transitions use native scroll-linked animation, with static content when reduced motion is enabled or the browser lacks support.

## GitHub Pages

The Pages workflow publishes the static export under `/web-redesigns/classic-moulding/`. For the same export locally, run:

```sh
NEXT_STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/web-redesigns/classic-moulding npm run build
```

The export is written to `out/`. A static server must mount it at the configured path.
