# Richard's Home Stay & Affordable AC Rooms

A modern, responsive React + Vite + Tailwind CSS website for **Richard's Home Stay & Affordable AC Rooms**, styled in a warm cream, sunset peach, timber brown, and slate roof palette matching the brand logo.

## Project Structure

```text
├── public/
│   └── images/                  # Brand logo and homestay/room photographs
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx     # About Us section with highlights
│   │   ├── ContactSection.jsx   # Contact info, Google Maps placeholder & validated inquiry form
│   │   ├── FaqSection.jsx       # Interactive FAQ accordion
│   │   ├── Footer.jsx           # Site footer with quick links & WhatsApp CTA
│   │   ├── GallerySection.jsx   # Filterable responsive gallery & lightbox preview
│   │   ├── Hero.jsx             # Hero banner with badge and CTAs
│   │   ├── Navbar.jsx           # Sticky navigation bar with mobile hamburger menu
│   │   ├── Reveal.jsx           # Subtle scroll-reveal wrapper
│   │   └── WhyChooseUs.jsx      # Business feature cards
│   ├── config/
│   │   └── siteConfig.js        # Central editable configuration for all business data
│   ├── utils/
│   │   └── whatsapp.js          # WhatsApp inquiry URL builder
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── index.html                   # SEO & Open Graph metadata
```

## Editing Business Details

All editable content lives in `src/config/siteConfig.js`:

- **WhatsApp Number**: Update `contact.whatsappNumber` (country code + digits only, e.g. `919876543210`).
- **Phone Number & Address**: Update `contact.phoneDisplay`, `contact.phoneHref`, `contact.addressLine1`, and `contact.addressLine2`.
- **Google Maps**: Add your `contact.googleMapsLink` and optionally `contact.googleMapsEmbedUrl` to display an embedded map.
- **FAQs & Gallery**: Edit `faqs` and `gallery` entries directly in `siteConfig.js`.
- **Images**: Replace files in `public/images/` or update image paths in `siteConfig.js`.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
