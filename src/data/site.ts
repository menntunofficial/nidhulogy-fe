/**
 * Everything editable on the site lives here.
 * A value left as null (or an empty list) hides the part of the site that uses it,
 * so nothing unfinished ever shows to visitors.
 */

export const site = {
  url: 'https://nidhulogy.in',
  name: 'Nidhi Dubey',
  handle: 'nidhulogy',
  roles: ['Model', 'Creator', 'Biology teacher'],
  tagline:
    'Beauty, travel and lifestyle content that explains your product the way a teacher would.',
  description:
    'Nidhi Dubey (@nidhulogy) is a model, content creator and biology teacher from India. Book her for modeling, ad shoots and Instagram and YouTube collaborations.',
  openForCollabs: 'Open for collabs · 2027',
  replyPromise: 'Replies within 48 hours.',

  contact: {
    // Digits only, with country code, e.g. '919876543210'. null hides the WhatsApp buttons.
    whatsapp: null as string | null,
    // e.g. 'collab@nidhulogy.in'. null hides the email link.
    email: null as string | null,
    whatsappGreeting: "Hi Nidhi, I'm reaching out from nidhulogy.in about a collaboration.",
  },

  social: {
    instagram: 'https://www.instagram.com/nidhulogy/',
    youtube: 'https://www.youtube.com/@nidhulogy',
  },

  // Numbers as she wants them shown, e.g. '48.2K'. null hides the stat.
  stats: {
    instagramFollowers: null as string | null,
    youtubeSubscribers: null as string | null,
    engagementRate: null as string | null, // e.g. '6.4%'
    topCities: [] as string[], // e.g. ['Delhi', 'Mumbai', 'Lucknow']
  },

  about: {
    greeting: "Hi, I'm Nidhi",
    // 2–3 short paragraphs in her own words. Empty list shows the default text below.
    paragraphs: [] as string[],
    fallback: [
      'I teach biology by day and create the rest of the time: beauty, travel and everyday stories for an audience that likes to know why things work.',
      "When a brand works with me, I don't just hold the product. I explain it, honestly and simply, the way I would to my students.",
    ],
    chips: ['Biology teacher', 'Trekker', 'Hindi · English'],
  },

  treks: ['Hampta Pass', 'Chandratal', 'Kedarnath'],

  brands: [
    { name: 'Quench Botanics', short: 'Quench' },
    { name: 'Buddha Stones', short: 'Buddha Stones' },
    { name: 'Glamveda', short: 'Glamveda' },
    { name: 'Devma Divine', short: 'Devma Divine' },
    { name: 'KAVI AI', short: 'KAVI AI' },
    { name: 'Medool', short: 'Medool' },
  ],

  services: [
    { id: 'modeling', title: 'Modeling', line: 'Editorial, catalogue, ethnic and western shoots' },
    { id: 'ad-shoot', title: 'Ad shoots', line: 'Print and video ads for product launches' },
    { id: 'instagram-collab', title: 'Instagram collabs', line: 'Reels, posts and stories with your brand' },
    { id: 'youtube-collab', title: 'YouTube collabs', line: 'Integrations, Shorts and dedicated videos' },
    { id: 'instagram-ads', title: 'Instagram ads', line: 'Creator content licensed for paid ads' },
    { id: 'brand-ads', title: 'Brand ads on YouTube and Instagram', line: 'Full campaigns across both channels' },
  ],

  budgets: ['Not sure yet', 'Under ₹25k', '₹25k – ₹75k', '₹75k – ₹2L', '₹2L+'],
  enquirerTypes: ['Brand or agency', 'Fellow creator', 'Student or parent', 'Something else'],

  // Comp card. Leave a value null to hide it; if all are null the comp card is hidden.
  measurements: {
    Height: null as string | null,
    Bust: null as string | null,
    Waist: null as string | null,
    Hips: null as string | null,
    Shoe: null as string | null,
    Hair: null as string | null,
    Eyes: null as string | null,
    Base: null as string | null,
  },

  // Instagram reel or post URLs, e.g. 'https://www.instagram.com/reel/AbC123/'.
  // Each needs a cover photo id from src/data/images.json.
  reels: [] as { url: string; title: string; cover: string }[],
  // YouTube video or Shorts ids, e.g. 'dQw4w9WgXcQ'.
  youtube: [] as { id: string; title: string }[],

  // Downloadable PDFs placed in /public, e.g. '/nidhi-dubey-media-kit.pdf'. null hides the button.
  mediaKitPdf: null as string | null,
  compCardPdf: null as string | null,
};

export type Site = typeof site;
