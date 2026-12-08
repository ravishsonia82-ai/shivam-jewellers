# Shivam Jewellers — Premium Jewellery Website

A premium, fully responsive single-page showroom website for **Shivam Jewellers, Jind, Haryana, India**. Built with React + Vite + Tailwind CSS, Lucide icons and Framer Motion.

## Quick start

```bash
npm install
npm run dev        # local development
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Before going live — replace the placeholders

All business information is configured in **one file**: `src/data/siteConfig.js`

| Item | What to update |
| --- | --- |
| Phone number | `phoneDisplay` (shown on the site) + `phoneHref` (used by `tel:` links) |
| WhatsApp number | `whatsappNumber` — country code + number, digits only (e.g. `919876543210`) |
| Showroom address | `addressLines` |
| Opening hours | `hours` |
| Google Maps | `mapsEmbedUrl` + `mapsDirectionsUrl` — paste the exact showroom location |
| Instagram / Facebook | `instagramUrl`, `facebookUrl` |

Other content files:

- `src/data/products.js` — sample jewellery pieces (no prices/weights/purity shown by design). Replace with real inventory.
- `src/data/collections.js` — the six collection categories and their imagery.
- `src/data/gallery.js` — gallery, hero, about and bridal banner images.
- `src/data/testimonials.js` — **placeholder testimonials**; replace with genuine customer reviews.

All jewellery imagery is royalty-free placeholder photography re-hosted on a CDN —
swap in real showroom photography by replacing the image URLs in the data files.

## Project structure

```
src/
├── App.jsx                  # page composition & shared UI state
├── main.jsx                 # entry point
├── index.css                # Tailwind layers + design tokens
├── data/                    # ALL editable content & configuration
│   ├── siteConfig.js        # business info, WhatsApp/phone/map links
│   ├── collections.js       # collection categories + filter list
│   ├── products.js          # sample products
│   ├── gallery.js           # gallery & feature imagery
│   └── testimonials.js      # placeholder testimonials
└── components/              # one reusable component per section
    ├── Navbar.jsx           # announcement bar, sticky header, mobile drawer
    ├── Hero.jsx
    ├── Collections.jsx
    ├── FeaturedProducts.jsx # + ProductCard.jsx + ProductModal.jsx
    ├── About.jsx
    ├── WhyChooseUs.jsx
    ├── BridalBanner.jsx
    ├── Gallery.jsx          # masonry grid + lightbox
    ├── Testimonials.jsx     # auto-playing slider
    ├── Contact.jsx          # details + form (opens WhatsApp) + map
    ├── Footer.jsx
    ├── WhatsAppFloat.jsx     # fixed enquiry button
    ├── SearchOverlay.jsx    # live product/collection search
    └── SectionHeading.jsx / Reveal.jsx / WhatsAppIcon.jsx
```

## Notes

- The enquiry form does not need a backend: it opens WhatsApp with a pre-filled message.
- Every WhatsApp button, collection link, nav item and CTA is wired up.
- Design tokens (maroon, champagne gold, ivory, charcoal, beige) are defined in
  `tailwind.config.js`.
