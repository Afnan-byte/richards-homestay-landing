/**
 * Central Business Configuration for Richards Homestay -Thiruvalla
 * ---------------------------------------------------------------------------
 * Edit this file to update phone numbers, WhatsApp number, address,
 * category galleries, Google reviews, and images across the site.
 */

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
    imageAlt: 'Bright and comfortable air-conditioned bedroom at Richards Homestay -Thiruvalla',
  },

  about: {
    eyebrow: 'About Us',
    heading: 'Welcome to Richards Homestay -Thiruvalla',
    description:
      'Richards Homestay -Thiruvalla offers comfortable and affordable accommodation for travellers, families, and guests. Enjoy a relaxing stay with essential facilities, friendly hospitality, and comfortable AC rooms.',
    highlights: [
      'Peaceful, home-like atmosphere for solo travellers & families',
      'Clean, well-maintained air-conditioned rooms',
      'Essential facilities and attentive host hospitality',
    ],
    image: '/images/about-homestay.jpg',
    imageAlt: 'Warm and welcoming reception lounge at Richards Homestay -Thiruvalla',
  },

  // Dedicated gallery sections (clicking any thumbnail opens /gallery/<slug>)
  galleryCategories: [
    {
      slug: 'ac-rooms',
      title: 'AC Rooms',
      priceLabel: 'Just ₹1,350',
      description:
        'Clean, peaceful air-conditioned rooms starting at just ₹1,350 for restful and affordable stays.',
      coverImage: '/images/room-standard-ac.jpg',
      coverAlt: 'AC Rooms cover thumbnail',
      photos: [
        {
          id: 'ac-1',
          title: 'Standard AC Room',
          image: '/images/room-standard-ac.jpg',
          alt: 'Clean Standard AC bedroom interior',
        },
        {
          id: 'ac-2',
          title: 'Deluxe AC Room',
          image: '/images/room-deluxe-ac.jpg',
          alt: 'Spacious Deluxe AC bedroom with natural light',
        },
        {
          id: 'ac-3',
          title: 'Master AC Bedroom',
          image: '/images/hero-room.jpg',
          alt: 'Comfortable air-conditioned master bedroom',
        },
        {
          id: 'ac-4',
          title: 'Fresh AC Room Details',
          image: '/images/gallery-bedroom-detail.jpg',
          alt: 'Neatly prepared AC bedroom with fresh towels',
        },
      ],
    },
    {
      slug: '4bhk',
      title: '4BHK',
      // Replace with your 4BHK rate when ready (e.g. 'Just ₹X,XXX')
      priceLabel: 'Contact for Price',
      description:
        'Spacious 4BHK homestay spaces ideal for families and medium-sized groups.',
      coverImage: '/images/about-homestay.jpg',
      coverAlt: '4BHK homestay gallery cover thumbnail',
      photos: [
        {
          id: '4bhk-1',
          title: '4BHK Lounge & Veranda',
          image: '/images/about-homestay.jpg',
          alt: '4BHK homestay living area and welcoming veranda',
        },
        {
          id: '4bhk-2',
          title: '4BHK Master Suite',
          image: '/images/hero-room.jpg',
          alt: '4BHK air-conditioned master bedroom',
        },
        {
          id: '4bhk-3',
          title: '4BHK Common Dining Area',
          image: '/images/gallery-common.jpg',
          alt: '4BHK common dining and sitting area',
        },
      ],
    },
    {
      slug: '3bhk',
      title: '3BHK',
      // Replace with your 3BHK rate when ready (e.g. 'Just ₹X,XXX')
      priceLabel: 'Contact for Price',
      description:
        'Comfortable 3BHK accommodation tailored for family trips and relaxed stays.',
      coverImage: '/images/room-family-ac.jpg',
      coverAlt: '3BHK homestay gallery cover thumbnail',
      photos: [
        {
          id: '3bhk-1',
          title: '3BHK Family Bedroom',
          image: '/images/room-family-ac.jpg',
          alt: 'Spacious 3BHK Family AC Room interior',
        },
        {
          id: '3bhk-2',
          title: '3BHK Bedroom Interior',
          image: '/images/gallery-bedroom-detail.jpg',
          alt: '3BHK neatly prepared bed with fresh linens',
        },
        {
          id: '3bhk-3',
          title: '3BHK AC Bedroom',
          image: '/images/room-standard-ac.jpg',
          alt: '3BHK clean air-conditioned bedroom',
        },
      ],
    },
    {
      slug: '5bhk',
      title: '5BHK',
      // Replace with your 5BHK rate when ready (e.g. 'Just ₹X,XXX')
      priceLabel: 'Contact for Price',
      description:
        'Generous 5BHK layout with comfortable rooms and welcoming shared spaces.',
      coverImage: '/images/gallery-common.jpg',
      coverAlt: '5BHK homestay gallery cover thumbnail',
      photos: [
        {
          id: '5bhk-1',
          title: '5BHK Dining & Lounge',
          image: '/images/gallery-common.jpg',
          alt: '5BHK bright common dining and sitting area',
        },
        {
          id: '5bhk-2',
          title: '5BHK Family Suite',
          image: '/images/room-family-ac.jpg',
          alt: '5BHK spacious air-conditioned family bedroom',
        },
        {
          id: '5bhk-3',
          title: '5BHK Deluxe AC Room',
          image: '/images/room-deluxe-ac.jpg',
          alt: '5BHK comfortable deluxe AC room',
        },
      ],
    },
    {
      slug: '7bhk',
      title: '7BHK',
      // Replace with your 7BHK rate when ready (e.g. 'Just ₹X,XXX')
      priceLabel: 'Contact for Price',
      description:
        'Full 7BHK homestay accommodation for large families, events, and group stays.',
      coverImage: '/images/gallery-exterior.jpg',
      coverAlt: '7BHK homestay gallery cover thumbnail',
      photos: [
        {
          id: '7bhk-1',
          title: '7BHK Property Exterior',
          image: '/images/gallery-exterior.jpg',
          alt: '7BHK exterior view of Richards Homestay -Thiruvalla',
        },
        {
          id: '7bhk-2',
          title: '7BHK Veranda & Reception',
          image: '/images/about-homestay.jpg',
          alt: '7BHK welcoming veranda and lounge at Richards Homestay -Thiruvalla',
        },
        {
          id: '7bhk-3',
          title: '7BHK Common Dining Area',
          image: '/images/gallery-common.jpg',
          alt: '7BHK spacious common dining and gathering area',
        },
        {
          id: '7bhk-4',
          title: '7BHK Group AC Suite',
          image: '/images/room-family-ac.jpg',
          alt: '7BHK spacious air-conditioned group bedroom',
        },
      ],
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
