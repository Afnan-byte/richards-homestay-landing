/**
 * Central Business Configuration for Richards Homestay -Thiruvalla
 * ---------------------------------------------------------------------------
 * Edit this file to update phone numbers, WhatsApp number, address,
 * category galleries, Google reviews, and images across the site.
 */

const buildFolderPhotos = (folder, files, titlePrefix) =>
  files.map((file, idx) => ({
    id: `${folder.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx + 1}`,
    title: `${titlePrefix} — Photo ${idx + 1}`,
    image: encodeURI(`/images/gallery/${folder}/${file}`),
    alt: `${titlePrefix} photo ${idx + 1} at Richards Homestay -Thiruvalla`,
  }));

const AC_ROOM_FILES = [
  'WhatsApp Image 2026-12-12 at 4.14.54 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.14.55 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.14.55 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.14.55 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.14.56 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.14.57 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.14.57 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.14.57 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.14.58 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.14.58 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.14.58 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.14.58 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.14.59 PM.webp',
];

const TWO_THREE_BHK_FILES = [
  'WhatsApp Image 2026-12-12 at 4.24.08 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.24.08 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.24.08 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.24.08 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.24.09 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.24.09 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.24.09 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.24.09 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.24.10 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.24.10 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.24.10 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.24.10 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.24.11 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.24.11 PM (1).webp',
];

const FOUR_BHK_FILES = [
  'WhatsApp Image 2026-12-12 at 4.28.15 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.28.15 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.28.16 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.28.16 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.28.16 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.28.16 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.28.17 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.28.17 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.28.17 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.28.18 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.28.18 PM (1).webp',
];

const SEVEN_BHK_FILES = [
  'WhatsApp Image 2026-12-12 at 4.32.00 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.00 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.00 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.32.00 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.32.01 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.01 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.01 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.32.01 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.32.02 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.02 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.03 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.04 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.04 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.04 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.32.04 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.32.05 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.05 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.05 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.32.06 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.06 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.06 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.32.06 PM (3).webp',
  'WhatsApp Image 2026-12-12 at 4.32.07 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.07 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.08 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.08 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.08 PM (2).webp',
  'WhatsApp Image 2026-12-12 at 4.32.09 PM.webp',
  'WhatsApp Image 2026-12-12 at 4.32.09 PM (1).webp',
  'WhatsApp Image 2026-12-12 at 4.32.09 PM (2).webp',
];

export const siteConfig = {
  brand: {
    shortName: 'Richards Homestay -Thiruvalla',
    navbarName: 'Richards Homestay -Thiruvalla',
    fullName: 'Richards Homestay -Thiruvalla',
    tagline: 'Comfortable Stay, Affordable Price.',
    logo: '/images/logo.jpg',
    footerDescription:
      'Welcoming homestay offering clean, peaceful, and affordable AC rooms with warm hospitality for travellers, families, and guests.',
  },

  whatsapp: {
    defaultMessage:
      'Hello Richards Homestay -Thiruvalla, I would like to inquire about stay availability and room rates.',
  },

  contact: {
    // Business contact details (E.164 format, no spaces or hyphens)
    phoneDisplay: '+919187336744',
    phoneHref: 'tel:+919187336744',
    whatsappNumber: '919187336744',
    addressLine1:
      'Amaloor Residents Association Housing Colony, Amalloor- Manjadi Rd',
    addressLine2: 'Manjadi, Thiruvalla, Keralam 689105',
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=Amaloor+Residents+Association+Housing+Colony,+Amalloor-+Manjadi+Rd,+Manjadi,+Thiruvalla,+Keralam+689105',
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3936.361996276638!2d76.5898967!3d9.3895917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0627d69a52f35b%3A0x5ca600b2818264d6!2sRichard's%20Home%20Stay%20%26%20Affordable%20AC%20Rooms!5e0!3m2!1sen!2sin!4v1797048745506!5m2!1sen!2sin",
  },

  hero: {
    heading: 'Comfortable Stay, Affordable Price.',
    subheading:
      'Comfortable AC rooms at just ₹1,350 — enjoy a clean, peaceful, and welcoming stay at Richards Homestay -Thiruvalla.',
    image: '/images/hero-room.jpg',
    imageAlt:
      'Bright and comfortable air-conditioned bedroom at Richards Homestay -Thiruvalla',
  },

  about: {
    eyebrow: 'About Us',
    heading: 'Welcome to Richards Homestay -Thiruvalla',
    description:
      'Richards Homestay -Thiruvalla offers comfortable and affordable accommodation for travellers, families, and guests. Enjoy a relaxing stay with essential facilities, friendly hospitality, and comfortable AC rooms.',
    highlights: [
      'Peaceful, home-like atmosphere for solo travellers & families',
      'Affordable AC rooms, clean and well-maintained',
      'Essential facilities and attentive host hospitality',
    ],
    image: '/images/about-homestay.jpg',
    imageAlt:
      'Warm and welcoming reception lounge at Richards Homestay -Thiruvalla',
  },

  // Dedicated gallery sections powered by public/images/gallery folders
  galleryCategories: [
    {
      slug: 'ac-rooms',
      title: 'AC Rooms',
      priceLabel: '₹1,350 / day',
      description:
        'Affordable AC rooms at ₹1,350 per day — clean, peaceful, and designed for restful stays.',
      coverImage: encodeURI(
        '/images/gallery/AC Rooms/WhatsApp Image 2026-12-12 at 4.14.54 PM.webp'
      ),
      coverAlt: 'AC Rooms cover photo at Richards Homestay -Thiruvalla',
      photos: buildFolderPhotos('AC Rooms', AC_ROOM_FILES, 'AC Rooms'),
    },
    {
      slug: '2bhk',
      title: '2BHK',
      priceLabel: '₹2,950 / day',
      description:
        'Cozy, well-maintained 2BHK accommodation at ₹2,950 per day, ideal for couples and small families.',
      coverImage: encodeURI(
        '/images/gallery/2bhk-3bhk/WhatsApp Image 2026-12-12 at 4.24.08 PM.webp'
      ),
      coverAlt: '2BHK cover photo at Richards Homestay -Thiruvalla',
      photos: buildFolderPhotos('2bhk-3bhk', TWO_THREE_BHK_FILES, '2BHK'),
    },
    {
      slug: '3bhk',
      title: '3BHK',
      priceLabel: '₹3,450 / day',
      description:
        'Comfortable 3BHK accommodation at ₹3,450 per day, tailored for family trips and relaxed stays.',
      coverImage: encodeURI(
        '/images/gallery/2bhk-3bhk/WhatsApp Image 2026-12-12 at 4.24.09 PM.webp'
      ),
      coverAlt: '3BHK cover photo at Richards Homestay -Thiruvalla',
      photos: buildFolderPhotos('2bhk-3bhk', TWO_THREE_BHK_FILES, '3BHK'),
    },
    {
      slug: '4bhk',
      title: '4BHK',
      priceLabel: '₹4,950 / day',
      description:
        'Spacious 4BHK homestay spaces at ₹4,950 per day, ideal for families and medium-sized groups.',
      coverImage: encodeURI(
        '/images/gallery/4bhk/WhatsApp Image 2026-12-12 at 4.28.15 PM.webp'
      ),
      coverAlt: '4BHK cover photo at Richards Homestay -Thiruvalla',
      photos: buildFolderPhotos('4bhk', FOUR_BHK_FILES, '4BHK'),
    },
    {
      slug: '5bhk',
      title: '5BHK',
      priceLabel: '₹5,950 / day',
      description:
        'Generous 5BHK layout at ₹5,950 per day with comfortable rooms and welcoming shared spaces.',
      coverImage: encodeURI(
        '/images/gallery/4bhk/WhatsApp Image 2026-12-12 at 4.28.17 PM.webp'
      ),
      coverAlt: '5BHK cover photo at Richards Homestay -Thiruvalla',
      photos: buildFolderPhotos('4bhk', FOUR_BHK_FILES, '5BHK'),
    },
    {
      slug: '7bhk',
      title: '7BHK',
      priceLabel: '₹7,950 / day',
      description:
        'Spacious 7BHK homestay accommodation at ₹7,950 per day for large families, events, and group stays.',
      coverImage: encodeURI(
        '/images/gallery/7bhk/WhatsApp Image 2026-12-12 at 4.32.00 PM.webp'
      ),
      coverAlt: '7BHK cover photo at Richards Homestay -Thiruvalla',
      photos: buildFolderPhotos('7bhk', SEVEN_BHK_FILES, '7BHK'),
    },
    {
      slug: '11bhk',
      title: '11BHK',
      priceLabel: '₹16,000 / day',
      description:
        'Complete 11BHK homestay property at ₹16,000 per day for weddings, family gatherings, and large group stays.',
      coverImage: encodeURI(
        '/images/gallery/7bhk/WhatsApp Image 2026-12-12 at 4.32.04 PM.webp'
      ),
      coverAlt: '11BHK cover photo at Richards Homestay -Thiruvalla',
      photos: buildFolderPhotos('7bhk', SEVEN_BHK_FILES, '11BHK'),
    },
  ],

  googleReviews: {
    // Direct link to your Google Business Profile reviews
    googleProfileUrl:
      "https://www.google.com/maps/search/?api=1&query=Richard's+Home+Stay+%26+Affordable+AC+Rooms,+Manjadi,+Thiruvalla,+Keralam+689105",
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
