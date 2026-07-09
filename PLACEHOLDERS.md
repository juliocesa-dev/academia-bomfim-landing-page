# Placeholders — replace before launch

Everything below is fake/mock content, present only so the site is fully
functional and easy to preview. Every value is centralized in a config/data
file, so replacing it never requires touching HTML or component logic.
Search the codebase for `PLACEHOLDER` to find every marked spot inline.

## Logo & favicon

Done — `public/images/logo_bomfim.svg` is the real logo, used for both the
logo (header/footer) and the favicon.

## Business data (edit these config files)

| File | Contains | Status |
|---|---|---|
| `src/app/config/contact.config.ts` | WhatsApp/phone, address, maps, hours, Instagram/Facebook | Done — only e-mail is still a placeholder |
| `src/app/config/plan.config.ts` | Plan price (done: R$ 80,00), name and list of included benefits | Price done — benefits list still generic, confirm or edit |
| `src/app/config/hero.config.ts` | Hero headline (done: real slogan), subheadline copy and background image URL | Headline done — subheadline copy and background photo still placeholders |
| `src/app/config/site.config.ts` | Gym name, tagline (done: real slogan), logo/favicon paths | Done |

## Mock content (edit these data files)

| File | Contains |
|---|---|
| `src/app/data/testimonials.data.ts` | Mocked student testimonials (name, role, placeholder photo, quote) |
| `src/app/data/faq.data.ts` | Mocked FAQ questions/answers |
| `src/app/data/about.data.ts` | "Diferenciais" list and short institutional text |
| `src/app/data/gallery.data.ts` | Gym gallery photos (grid + lightbox) — currently fictitious Unsplash photos |
| `src/app/data/nav.data.ts` | Anchor navigation labels — real content, not a placeholder, but shared by header/footer so edit here only |

## Images (currently Unsplash hotlinks)

Hero background (`hero.config.ts`), testimonial photos
(`testimonials.data.ts`) and the structure gallery (`gallery.data.ts`) all
hotlink `images.unsplash.com` placeholder photos. Replace with real
photography of the gym/students/instructors when available — either swap the
URLs for another hosted image, or move files into `public/images/` and update
the paths.
