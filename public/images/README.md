# Image assets

- `logo_bomfim.svg` — white version of the real logo, used in the header
  (`SITE_CONFIG.logoPath`), which has a dark background.
- `logo_bomfim_preto.svg` — black version of the real logo, used in the
  footer (`SITE_CONFIG.logoPathDark`) and as the favicon
  (`SITE_CONFIG.faviconPath` and `src/index.html`'s `<link rel="icon">`),
  both of which have a light background.

No other images in this project are local files — hero background, testimonial
photos and the structure gallery are hotlinked Unsplash placeholder URLs (see
`src/app/config/hero.config.ts`, `src/app/data/testimonials.data.ts` and
`src/app/data/gallery.data.ts`) and should be swapped for real photography
before launch.
