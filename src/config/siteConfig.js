/**
 * Central Business Configuration for Richard's Home Stay & Affordable AC Rooms
 * ---------------------------------------------------------------------------
 * Edit this file to update phone numbers, WhatsApp number, address,
 * gallery items, Google reviews, and images across the site.
 */

export const siteConfig = {
  brand: {
    shortName: "Richard's Home Stay",
    fullName: "Richard's Home Stay & Affordable AC Rooms",
    tagline: 'Comfortable Stay, Affordable Price.',
    logo: '/images/logo.jpg',
    footerDescription:
      'Welcoming homestay offering clean, peaceful, and affordable AC rooms with warm hospitality for travellers, families, and guests.',
  },

  whatsapp: {
    defaultMessage:
      "Hello Richard's Home Stay, I would like to inquire about stay availability and room rates.",
  },

  contact: {
    // Business contact details (E.164 format, no spaces or hyphens)
    phoneDisplay: '+919187336744',
    phoneHref: 'tel:+919187336744',
    whatsappNumber: '919187336744',
    addressLine1: 'Amalloor - Manjadi Road',
    addressLine2: 'Manjadi, Kerala 689105',
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=Amalloor+Manjadi+Road,+Manjadi,+Kerala+689105',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Amalloor%20Manjadi%20Road,%20Manjadi,%20Kerala%20689105&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  hero: {
    heading: 'Comfortable Stay, Affordable Price.',
    subheading:
      "Comfortable AC rooms at just ₹1,350 — enjoy a clean, peaceful, and welcoming stay at Richard's Home Stay.",
    image: '/images/hero-room.jpg',
    imageAlt: "Bright and comfortable air-conditioned bedroom at Richard's Home Stay",
  },

  about: {
    eyebrow: 'About Us',
    heading: "Welcome to Richard's Home Stay",
    description:
      "Richard's Home Stay offers comfortable and affordable accommodation for travellers, families, and guests. Enjoy a relaxing stay with essential facilities, friendly hospitality, and comfortable AC rooms.",
    highlights: [
      'Peaceful, home-like atmosphere for solo travellers & families',
      'Clean, well-maintained air-conditioned rooms',
      'Essential facilities and attentive host hospitality',
    ],
    image: '/images/about-homestay.jpg',
    imageAlt: "Warm and welcoming reception lounge at Richard's Home Stay",
  },

  gallery: [
    {
      id: 'gal-ac-1',
      title: 'Standard AC Room',
      category: 'AC Rooms',
      image: '/images/room-standard-ac.jpg',
      alt: 'Clean Standard AC bedroom interior',
    },
    {
      id: 'gal-ac-2',
      title: 'Deluxe AC Room',
      category: 'AC Rooms',
      image: '/images/room-deluxe-ac.jpg',
      alt: 'Spacious Deluxe AC bedroom with soft natural lighting',
    },
    {
      id: 'gal-4bhk-1',
      title: '4BHK Lounge & Veranda',
      category: '4BHK',
      image: '/images/about-homestay.jpg',
      alt: '4BHK homestay living area and welcoming veranda',
    },
    {
      id: 'gal-4bhk-2',
      title: '4BHK Master Suite',
      category: '4BHK',
      image: '/images/hero-room.jpg',
      alt: '4BHK air-conditioned master bedroom',
    },
    {
      id: 'gal-3bhk-1',
      title: '3BHK Family Room',
      category: '3BHK',
      image: '/images/room-family-ac.jpg',
      alt: 'Spacious 3BHK Family AC Room interior',
    },
    {
      id: 'gal-3bhk-2',
      title: '3BHK Bedroom Interior',
      category: '3BHK',
      image: '/images/gallery-bedroom-detail.jpg',
      alt: '3BHK neatly prepared bed with fresh towels',
    },
    {
      id: 'gal-5bhk-1',
      title: '5BHK Dining & Lounge',
      category: '5BHK',
      image: '/images/gallery-common.jpg',
      alt: '5BHK bright common dining and sitting area',
    },
    {
      id: 'gal-5bhk-2',
      title: '5BHK Family Bedroom',
      category: '5BHK',
      image: '/images/room-family-ac.jpg',
      alt: '5BHK spacious air-conditioned family bedroom',
    },
    {
      id: 'gal-7bhk-1',
      title: '7BHK Full Property View',
      category: '7BHK',
      image: '/images/gallery-exterior.jpg',
      alt: "7BHK exterior view of Richard's Home Stay",
    },
    {
      id: 'gal-7bhk-2',
      title: '7BHK Veranda & Reception',
      category: '7BHK',
      image: '/images/about-homestay.jpg',
      alt: "7BHK welcoming veranda and lounge at Richard's Home Stay",
    },
  ],

  googleReviews: {
    // Direct link to your Google Business Profile reviews
    googleProfileUrl:
      'https://www.google.com/maps/search/?api=1&query=Richard%27s+Home+Stay+Manjadi+Kerala+689105',
    subtitle: 'Read verified guest feedback or share your stay experience on Google.',
    // Optional: add verified reviews copied from your Google Business Profile
    items: [],
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],
};
