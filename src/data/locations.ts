export type ConfirmedLocationSlug = 'agaram' | 'arcot';

export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationPageData {
  slug: ConfirmedLocationSlug;
  name: string;
  region: string;
  priorityLabel: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  overview: string[];
  studioVisitNote: string;
  featuredCollections: { slug: string; label: string }[];
  faqs: LocationFaq[];
}

export const CONFIRMED_LOCATIONS: Record<ConfirmedLocationSlug, LocationPageData> = {
  agaram: {
    slug: 'agaram',
    name: 'Agaram',
    region: 'Agaram, near Arcot, Tamil Nadu',
    priorityLabel: 'Primary Studio Location',
    seoTitle: 'Amul Photography | Photography Studio in Agaram, Arcot',
    seoDescription:
      'Visit Amul Photography in Agaram, near Arcot, Tamil Nadu. Contact Pasupathi at +91 9345191767 for wedding, candid, portrait, and event photography enquiries.',
    h1: 'Photography Studio in Agaram',
    subtitle:
      'Amul Photography is based in Agaram, near Arcot, Tamil Nadu — preserving weddings, family milestones, and candid portraits with timeless elegance.',
    overview: [
      'Led by founder Pasupathi, Amul Photography serves couples, families, and celebrations in Agaram with thoughtful storytelling and natural-light artistry.',
      'Whether you are planning an intimate family ceremony or a grand wedding celebration in Agaram, you can explore our curated collection categories online or connect directly via WhatsApp, phone, or email to discuss availability.',
    ],
    studioVisitNote:
      'Use our verified Google Maps destination ("Direct Us") to navigate directly to Amul Photography in Agaram.',
    featuredCollections: [
      { slug: 'hindu_wedding', label: 'Hindu Wedding' },
      { slug: 'candid', label: 'Candid Moments' },
      { slug: 'outdoor', label: 'Outdoor Photography' },
      { slug: 'engagement', label: 'Engagement Ceremony' },
    ],
    faqs: [
      {
        question: 'Where is Amul Photography located in Agaram?',
        answer:
          'Amul Photography is located in Agaram, near Arcot, Tamil Nadu, India. You can open exact directions anytime using our verified Google Maps Direct Us link.',
      },
      {
        question: 'How do I contact Amul Photography in Agaram?',
        answer:
          'You can reach Pasupathi directly by phone or WhatsApp at +91 9345191767, or by email at amulphotography2023@gmail.com.',
      },
      {
        question: 'How can I book a photography session in Agaram?',
        answer:
          'Use the enquiry form on our homepage or message us on WhatsApp at +91 9345191767 with your event date, occasion, and location.',
      },
    ],
  },
  arcot: {
    slug: 'arcot',
    name: 'Arcot',
    region: 'Arcot & Surrounding Agaram Region, Tamil Nadu',
    priorityLabel: 'Secondary Service Area',
    seoTitle: 'Photographers in Arcot | Amul Photography (Agaram, Arcot)',
    seoDescription:
      'Looking for photographers in Arcot? Amul Photography in nearby Agaram serves Arcot for weddings, candid moments, outdoor portraits, and family celebrations.',
    h1: 'Photography Services in Arcot',
    subtitle:
      'Located just minutes away in Agaram, Amul Photography serves Arcot with wedding, candid, outdoor, and family event photography.',
    overview: [
      'Clients in Arcot can conveniently collaborate with Pasupathi and Amul Photography in neighboring Agaram for pre-event consultations, portfolio previews, and photography coverage.',
      'From traditional weddings and receptions to candid family gatherings and outdoor sessions around Arcot, every frame is crafted with care and attention to genuine emotion.',
    ],
    studioVisitNote:
      'Travelling from Arcot? Click "Direct Us" to open Google Maps directions straight to Amul Photography in Agaram.',
    featuredCollections: [
      { slug: 'reception', label: 'Reception' },
      { slug: 'christian_wedding', label: 'Christian Wedding' },
      { slug: 'maternity', label: 'Maternity Photography' },
      { slug: 'events', label: 'Events & Celebrations' },
    ],
    faqs: [
      {
        question: 'Does Amul Photography serve Arcot?',
        answer:
          'Yes. Amul Photography is based in Agaram, right near Arcot, Tamil Nadu, and serves clients across Arcot and Agaram.',
      },
      {
        question: 'How do clients in Arcot enquire or book a session?',
        answer:
          'Clients in Arcot can call or WhatsApp Pasupathi on +91 9345191767, email amulphotography2023@gmail.com, or submit the online enquiry form.',
      },
      {
        question: 'Where can I view Amul Photography’s work before booking?',
        answer:
          'Explore our interactive 3D Gallery and category collections on the website, or follow @amul__photography on Instagram.',
      },
    ],
  },
};

export const CONFIRMED_LOCATION_LIST: LocationPageData[] = [
  CONFIRMED_LOCATIONS.agaram,
  CONFIRMED_LOCATIONS.arcot,
];

/**
 * Potential future expansion towns — NOT published as routes until confirmed by owner.
 */
export const PLANNED_EXPANSION_AREAS = [
  'Kalavai',
  'Timiri',
  'Ranipet',
  'Walajapet',
  'Melvisharam',
  'Vellore',
] as const;
