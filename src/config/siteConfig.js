/**
 * Central Business Configuration for Richard's Home Stay & Affordable AC Rooms
 * ---------------------------------------------------------------------------
 * Edit this file to update phone numbers, WhatsApp number, address,
 * gallery items, FAQs, and images across the site.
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
    // Business contact details
    phoneDisplay: '+91 70120 45736',
    phoneHref: 'tel:+917012045736',
    whatsappNumber: '917012045736',
    email: 'stay@richardshomestay.example',
    addressLine1: 'Amalloor - Manjadi Road',
    addressLine2: 'Manjadi, Kerala 689105',
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=Amalloor+Manjadi+Road,+Manjadi,+Kerala+689105',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Amalloor%20Manjadi%20Road,%20Manjadi,%20Kerala%20689105&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  hero: {
    badge: 'Affordable AC Rooms Available',
    heading: 'Comfortable Stay, Affordable Price.',
    subheading:
      "Experience comfort, convenience, and warm hospitality at Richard's Home Stay. Your perfect place to relax and stay.",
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
      id: 'gal-1',
      title: 'Standard AC Room',
      category: 'AC Rooms',
      image: '/images/room-standard-ac.jpg',
      alt: 'Clean Standard AC bedroom interior',
    },
    {
      id: 'gal-2',
      title: 'Deluxe AC Room',
      category: 'Bedroom Interiors',
      image: '/images/room-deluxe-ac.jpg',
      alt: 'Spacious Deluxe AC bedroom with soft natural lighting',
    },
    {
      id: 'gal-3',
      title: 'Homestay Exterior',
      category: 'Exterior View',
      image: '/images/gallery-exterior.jpg',
      alt: "Exterior view of Richard's Home Stay with green garden",
    },
    {
      id: 'gal-4',
      title: 'Common Lounge & Dining',
      category: 'Common Areas',
      image: '/images/gallery-common.jpg',
      alt: 'Bright and tidy common lounge and dining area',
    },
    {
      id: 'gal-5',
      title: 'Family AC Room',
      category: 'AC Rooms',
      image: '/images/room-family-ac.jpg',
      alt: 'Spacious Family AC Room interior',
    },
    {
      id: 'gal-6',
      title: 'Fresh Bedroom Details',
      category: 'Bedroom Interiors',
      image: '/images/gallery-bedroom-detail.jpg',
      alt: 'Neatly prepared bed with fresh towels and bedside lamp',
    },
  ],

  features: [
    {
      id: 'affordable',
      title: 'Affordable Room Rates',
      description:
        'Honest, budget-friendly pricing without compromising on comfort or cleanliness.',
      icon: 'Wallet',
    },
    {
      id: 'ac-rooms',
      title: 'Comfortable AC Rooms',
      description:
        'Cool, quiet air-conditioned rooms designed for restful nights in any season.',
      icon: 'Snowflake',
    },
    {
      id: 'cleanliness',
      title: 'Clean & Well-Maintained Rooms',
      description:
        'Fresh linens and carefully maintained spaces prepared before every arrival.',
      icon: 'Sparkles',
    },
    {
      id: 'hospitality',
      title: 'Friendly Hospitality',
      description:
        'Warm, attentive personal care so you always feel welcomed and at ease.',
      icon: 'HeartHandshake',
    },
    {
      id: 'location',
      title: 'Convenient Location',
      description:
        'Easy access for travellers, families, and guests visiting the area.',
      icon: 'MapPin',
    },
  ],

  faqs: [
    {
      id: 'faq-1',
      question: "What type of rooms are available at Richard's Home Stay?",
      answer:
        'We offer clean, comfortable, and affordable air-conditioned (AC) rooms suitable for solo travellers, couples, and families seeking a peaceful stay.',
    },
    {
      id: 'faq-2',
      question: 'How can I check room availability and current rates?',
      answer:
        'You can fill out the Stay Inquiry Form in the Contact section or message us directly on WhatsApp with your dates and number of guests, and we will share availability and rates promptly.',
    },
    {
      id: 'faq-3',
      question: "Is Richard's Home Stay suitable for families and travellers?",
      answer:
        "Yes. Richard's Home Stay is designed to provide a welcoming, quiet, and home-like environment for families, solo travellers, and visiting guests.",
    },
    {
      id: 'faq-4',
      question: 'Are the rooms air-conditioned and well-maintained?',
      answer:
        'Yes. Every featured room is air-conditioned, cleanly maintained, and prepared with fresh linens and essential facilities before guest arrival.',
    },
    {
      id: 'faq-5',
      question: 'How do I reach the homestay or get directions?',
      answer:
        'Our address and Google Maps link are listed in the Contact section below. Feel free to call or message us on WhatsApp if you need help with directions.',
    },
  ],

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
};
