# Byars Hospitality · v11 Frontend Prototype

Static HTML / CSS / JS prototype for the **Byars Hospitality & Packaging Supplies** website redesign. Trade-supply for the Victorian hospitality industry · Geelong, Australia · since 1985.

This is the Stage 1 / Stage 2 reference build produced by NexaLance for client review and as the gold-standard template for the WooCommerce Next.js rebuild.

## Live preview

GitHub Pages serves this repo directly. The three live pages:

| Page | URL |
|---|---|
| Homepage | `/Homepage.html` |
| Shop (faceted catalogue) | `/Shop.html` |
| Product detail (PDP gold standard) | `/PDP-table-knife.html` |

`/index.html` redirects to `Homepage.html` for convenience.

## What's in this repo

```
.
├── Homepage.html             # v11 homepage · 7 sections · category carousel · industries · trust · testimonials
├── Shop.html                 # v11 shop / catalogue with 6 CSV-grounded facets
├── PDP-table-knife.html      # v11 product detail page · gold-standard reference
├── index.html                # redirect to Homepage.html
├── assets/
│   ├── css/
│   │   ├── homepage.css      # design tokens + Homepage styles
│   │   ├── shop.css          # Shop page styles
│   │   └── pdp.css           # PDP styles
│   └── img/                  # local runtime images (hero, industries, testimonials, narrative)
└── .gitignore
```

Note: `uploads/` (design brief notes, client product CSV, reference images) is gitignored because none of it is used at runtime · the live pages reference `assets/img/` locally and `https://byars.com.au/wp-content/uploads/...` externally.

## Design tokens

Defined in `assets/css/homepage.css` and reused across all three pages:

- **Colour:** `--green-700:#1F7A4C` (primary), `--green-50:#F2FAF6` (tint), `--clay-700:#A36025` (accent), `--ink-900:#0F1B17` (text)
- **Type:** Inter (UI) + JetBrains Mono (SKUs / code)
- **Spacing:** 8 px base, 24 px container padding, 1400 px max width
- **Radius:** 10 px on cards, 99 px (pill) on buttons / dots

## Categories shown on Homepage

The "Most popular this month" carousel and the category icon strip both use **real categories from the WooCommerce product CSV** (2,294 parent SKUs):

| Rank | Category | Products |
|---:|---|---:|
| 1 | Food Packaging | 435 |
| 2 | Kitchenware | 334 |
| 3 | Tabletop | 286 |
| 4 | Kitchen Tools | 271 |
| 5 | Cleaning Products | 177 |
| 6 | Disposable Packaging | 146 |
| 7 | Paper Bags | 142 |
| 8 | Coffee Cups | 99 |
| 9 | Stationery | 98 |
| 10 | Plastic Bags | 94 |
| 11 | Food Wrappings & Papers | 80 |
| 12 | Cold Cups | 77 |

Top-nav rollup totals (overlap-aware):

| Top-nav | Products |
|---:|---:|
| Disposable Packaging | 1,455 |
| Kitchenware | 469 |
| Tabletop | 422 |
| Cleaning Products | 262 |
| Commercial Equipment | 41 |
| Bar Tools | 37 |

## Local development

Serve from the repo root with any static server:

```bash
python3 -m http.server 8765
# open http://localhost:8765/Homepage.html
```

## License

Internal NexaLance / Byars work product. All rights reserved. Public repo is for staging / preview only.
