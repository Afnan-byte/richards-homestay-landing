# Richard's Home Stay & Affordable AC Rooms

A modern, responsive React + Vite + Tailwind CSS website for **Richard's Home Stay & Affordable AC Rooms**, styled in a warm cream, sunset peach, timber brown, and slate roof palette matching the brand logo.

## Project Structure

```text
├── public/
│   └── images/                        # Brand logo and homestay/room photographs
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx           # About Us section with highlights
│   │   ├── CategoryGalleryPage.jsx    # Dedicated gallery view per category (/gallery/<slug>)
│   │   ├── ContactSection.jsx         # Contact info, Google Map & validated inquiry form
│   │   ├── Footer.jsx                 # Site footer with quick links & WhatsApp CTA
│   │   ├── GallerySection.jsx         # Category thumbnail grid (AC Rooms, 4BHK, 3BHK, 5BHK, 7BHK)
│   │   ├── GoogleReviewsSection.jsx   # Google Reviews showcase & review link
│   │   ├── Hero.jsx                   # Hero banner with CTAs
│   │   ├── Navbar.jsx                 # Sticky navigation bar with mobile hamburger menu
│   │   └── Reveal.jsx                 # Subtle scroll-reveal wrapper
│   ├── config/
│   │   └── siteConfig.js              # Central editable configuration for all business data
│   ├── utils/
│   │   └── whatsapp.js                # WhatsApp inquiry URL builder
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── vercel.json                        # Vercel Vite deployment configuration
└── index.html                         # SEO, JSON-LD schema & Google tag slot
```

## Editing Business Details

All editable content lives in `src/config/siteConfig.js`:

- **WhatsApp & Phone Number**: Update `contact.phoneDisplay`, `contact.phoneHref`, and `contact.whatsappNumber`.
- **Address & Google Maps**: Update `contact.addressLine1`, `contact.addressLine2`, `contact.googleMapsLink`, and `contact.googleMapsEmbedUrl`.
- **Google Reviews**: Update `googleReviews.googleProfileUrl` and `googleReviews.items` with your verified Google Business Profile reviews.
- **Category Galleries**: Edit `galleryCategories` (`AC Rooms`, `4BHK`, `3BHK`, `5BHK`, `7BHK`) and their `photos` arrays directly in `siteConfig.js`.
- **Images**: Replace files in `public/images/` or update image paths in `siteConfig.js`.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
