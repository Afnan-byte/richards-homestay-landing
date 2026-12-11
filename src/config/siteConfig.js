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
    // Business contact details (no spaces or hyphens)
    phoneDisplay: '+919187336744',
    phoneHref: 'tel:+919187336744',
    whatsappNumber: '919187336744',
    email: 'stay@richardshomestay.example',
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
      id: 'gal-7bhk-1',
      title: '7BHK Full Property View',
      category: '7BHK',
      image: '/images/gallery-exterior.jpg',
      alt: "7BHK exterior view of Richard's Home Stay",
    },
  ],

  googleReviews: {
    // Replace with your direct Google Business Profile review link
    googleProfileUrl:
      'https://www.google.com/maps/search/?api=1&query=Richard%27s+Home+Stay+Manjadi+Kerala+689105',
    // Editable placeholder reviews — replace with your verified Google Reviews
    ratingLabel: '5.0',
    subtitle: 'Trusted hospitality for families, travellers, and group stays.',
    items: [
      {
        id: 'rev-1',
        author: 'Guest Review',
        stayType: 'Family Stay',
        rating: 5,
        timeAgo: 'Recent stay',
        text: 'Clean, peaceful AC rooms and very warm hospitality. A comfortable and affordable place to stay with family in Manjadi.',
      },
      {
        id: 'rev-2',
        author: 'Traveller Review',
        stayType: 'Weekend Visit',
        rating: 5,
        timeAgo: 'Recent stay',
        text: 'Well-maintained bedrooms, calm surroundings, and a convenient location on Amalloor - Manjadi Road. Felt right at home.',
      },
      {
        id: 'rev-3',
        author: 'Group Stay Review',
        stayType: 'Group Stay',
        rating: 5,
        timeAgo: 'Recent stay',
        text: 'Spacious rooms, spotless linens, and responsive hosts on WhatsApp. Great value for money for everyone travelling together.',
      },
    ],
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],
};
