/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION – Shivam Jewellers, Jind
 *  Update all business details, links and placeholder values from this ONE file.
 *  Anything marked [PLACEHOLDER] must be replaced with real showroom information
 *  before the website goes live.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  businessName: 'Shivam Jewellers',
  announcement: 'Discover Timeless Elegance at Shivam Jewellers',
  city: 'Jind, Haryana, India',

  /* ── Contact [PLACEHOLDERS – replace before go-live] ─────────────────── */
  phoneDisplay: '+91 98765 43210', // [PLACEHOLDER] shown on the website
  phoneHref: '+919876543210', // [PLACEHOLDER] used by tel: links
  whatsappNumber: '919876543210', // [PLACEHOLDER] country code + number, digits only
  email: '', // [OPTIONAL] add an email address if required

  /* ── Address [PLACEHOLDER – replace with the exact showroom address] ──── */
  addressLines: ['[Showroom address – to be updated]', 'Jind, Haryana, India'],

  /* ── Opening hours [PLACEHOLDER – sample hours, confirm and update] ───── */
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 8:30 PM' },
    { days: 'Sunday', time: '11:00 AM – 7:00 PM' },
  ],

  /* ── Map [PLACEHOLDER – points to Jind city centre until the exact
        showroom location is added] ──────────────────────────────────────── */
  mapsEmbedUrl: 'https://www.google.com/maps?q=Jind,+Haryana,+India&output=embed',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Jind,+Haryana,+India',

  /* ── Social links [PLACEHOLDERS – add the real profile URLs] ──────────── */
  instagramUrl: '#', // e.g. https://www.instagram.com/shivamjewellers
  facebookUrl: '#', // e.g. https://www.facebook.com/shivamjewellers

  /* ── Logo [OPTIONAL – image URL; falls back to the monogram + name] ──── */
  logoUrl: '',

  /* ── Hero banner text ────────────────────────────────────────────────── */
  heroTitle: 'Elegance That Lasts',
  heroAccent: 'Forever', // rendered in italic gold after the heading
  heroSubtitle:
    'Celebrate your beautiful moments with timeless jewellery, exquisite craftsmanship and designs that become a part of your story.',
}

/** Build a WhatsApp chat link with a pre-filled message. */
export const waLink = (message) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

/** Standard enquiry messages used across the site. */
export const waMessages = {
  general: `Hello ${site.businessName}! I would like to know more about your jewellery collections.`,
  showroom: `Hello ${site.businessName}! I would like to plan a visit to your showroom in Jind.`,
  collection: (name) =>
    `Hello ${site.businessName}! I am interested in your ${name}. Please share more details.`,
  form: (name, phone, interest, message) =>
    `Hello ${site.businessName}!\n\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\n\n${message}`,
}

/** Primary navigation. `kind: 'section'` scrolls to an anchor,
 *  `kind: 'category'` filters the featured collection and scrolls to it. */
export const NAV_ITEMS = [
  { label: 'Home', target: 'home', kind: 'section' },
  { label: 'Collections', target: 'collections', kind: 'section' },
  { label: 'Gold Jewellery', target: 'Gold Jewellery', kind: 'category' },
  { label: 'Diamond Jewellery', target: 'Diamond Jewellery', kind: 'category' },
  { label: 'Bridal Jewellery', target: 'Bridal Jewellery', kind: 'category' },
  { label: 'Contact Us', target: 'contact', kind: 'section' },
]
