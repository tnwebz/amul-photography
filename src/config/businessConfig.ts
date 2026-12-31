/**
 * Centralized Business Configuration for Amul Photography
 * All verified client details, links, branding assets, and theme tokens.
 */
export const BUSINESS_CONFIG = {
  businessName: 'Amul Photography',
  shortName: 'Amul',
  tagline: 'Every Frame, A Forever Memory',
  subTagline:
    'Capturing the beauty of your special moments in Agaram, near Arcot, with timeless photography and meaningful storytelling.',
  ownerName: 'Pasupathi',
  ownerRole: 'Founder, Amul Photography',
  city: 'Agaram',
  nearbyTown: 'Arcot',
  state: 'Tamil Nadu',
  country: 'India',
  locationLabel: 'Agaram, near Arcot, Tamil Nadu',
  confirmedServiceAreas: ['Agaram', 'Arcot'] as const,
  email: 'amulphotography2023@gmail.com',
  emailHref: 'mailto:amulphotography2023@gmail.com',
  phoneDisplay: '+91 9345191767',
  phoneHref: 'tel:+919345191767',
  whatsappNumber: '919345191767',
  whatsappHref: 'https://wa.me/919345191767',
  instagramHandle: '@amul__photography',
  instagramHref: 'https://www.instagram.com/amul__photography/',
  googleMapsHref: 'https://maps.app.goo.gl/jFqMyweDwoGWdqTN7?g_st=aw',
  logoPath: '/textures/Amul_Photography_Logo.png',
  // Production domain is pending finalization; update VITE_SITE_URL before indexing/deployment
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://amul-photography.example.com',
  cloudinaryFolder: 'amul-photography',
  developer: {
    name: 'TNWebz',
    url: 'https://tnwebz.com/',
  },
} as const;

/**
 * Approved Texture Collection 2 (public/textures/)
 */
export const TEXTURES = {
  botanicalEmbossed: '/textures/white-botanical-embossed.webp',
  crushedPaper: '/textures/white-sculptural-crushed-paper.webp',
  venetianPlaster: '/textures/ivory-venetian-plaster.webp',
  pearlSilk: '/textures/pearl-white-silk.webp',
  champagneWatercolor: '/textures/champagne-watercolor-paper.webp',
  orangeSuede: '/textures/orange-suede-paper.webp',
} as const;

/**
 * Amul Soft Paper Luxury Color Palette
 */
export const THEME_COLORS = {
  paperWhite: '#FAF9F6',
  ivory: '#F0EAE2',
  pearlSilver: '#AEAEAA',
  burntOrange: '#E85A0C',
  goldenOrange: '#FF9A00',
  graphite: '#292929',
} as const;
