/**
 * Everything editable on the site lives here.
 * A value left as null (or an empty list) hides the part of the site that uses it,
 * so nothing unfinished ever shows to visitors.
 */

export const site = {
  // Filled in at build time from Netlify's primary address (see next.config.mjs).
  url: process.env.SITE_URL || 'https://nidhulogy.in',
  name: 'Nidhi Dubey',
  handle: 'nidhulogy',
  roles: ['Model', 'Creator', 'Biology teacher'],
  tagline: 'Beauty, travel and lifestyle content that explains your product the way a teacher would.',
  description:
    'Nidhi Dubey (@nidhulogy) is a model, content creator and biology teacher from India. Book her for modeling, ad shoots and Instagram and YouTube collaborations.',
  openForCollabs: 'Open for collabs · 2027',
  // Google Search Console → Add property → HTML tag: paste only the content="…" value here.
  googleSiteVerification: null as string | null,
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

  nav: [
    { href: '/', label: 'Home' },
    { href: '/portfolio/', label: 'Portfolio' },
    { href: '/about/', label: 'About' },
    { href: '/collaborate/', label: 'Collaborate' },
    { href: '/contact/', label: 'Contact' },
    { href: '/notes/', label: 'Fan notes' },
    { href: '/treat/', label: 'Send a treat' },
  ],

  // Numbers as she wants them shown, e.g. '48.2K'. null hides the stat.
  stats: {
    instagramFollowers: null as string | null,
    youtubeSubscribers: null as string | null,
    engagementRate: null as string | null, // e.g. '6.4%'
    topCities: [] as string[], // e.g. ['Delhi', 'Mumbai', 'Lucknow']
  },

  /* ---------------- Home ---------------- */
  home: {
    intro: {
      kicker: 'The study of Nidhi',
      title: 'Part teacher, part traveller, fully on camera.',
      body: [
        'Nidhulogy is Nidhi Dubey’s corner of the internet: a biology teacher who models, creates and travels, and who still explains things like she’s in front of a class.',
        'Her audience follows her from skincare shelves to Himalayan passes, from café tables to festive evenings. Brands get a face people trust and a voice that makes the product make sense.',
      ],
    },
    pillars: [
      { title: 'Beauty and skincare', line: 'Honest routines, ingredient talk that people actually understand.' },
      { title: 'Travel and treks', line: 'Hampta Pass, Chandratal, Kedarnath, and the hill roads in between.' },
      { title: 'Teaching', line: 'A biology teacher’s habit: explain the why before the wow.' },
      { title: 'Everyday and food', line: 'Food challenges, café finds and the little moments of a day.' },
    ],
    featured: [
      'denim-dress-mountain-smile',
      'pink-maxi-arch',
      'ghat-boat-ethnic-portrait',
      'red-anarkali-car-sunglasses',
      'night-city-lights-portrait',
      'brick-wall-golden-hour',
      'snow-peaks-rock',
      'orange-set-armchair-cafe',
    ],
  },

  /* ---------------- Portfolio ---------------- */
  series: [
    {
      id: 'mountains',
      title: 'Mountain diaries',
      intro:
        'Thin air, big skies and a lot of walking. From Kedarnath to Hampta Pass and Chandratal, the mountains are where Nidhi feels most herself, and it shows in front of the lens.',
      photos: ['snow-peaks-rock', 'denim-dress-mountain-smile', 'kedarnath-beanie-smile', 'denim-dress-balcony-full', 'mountain-river-road', 'open-road-arms-wide-tall', 'pine-forest-wall', 'heritage-stairs', 'open-road-arms-wide'],
    },
    {
      id: 'street',
      title: 'City, street and style',
      intro:
        'Western looks with an easy confidence: arches and brick walls, golden hour and lantern light. Clean, fashion-forward frames that sit naturally in a brand’s feed.',
      photos: ['pink-maxi-arch', 'brick-wall-golden-hour', 'floral-dress-sky-balcony', 'orange-fringe-dress-night', 'pink-maxi-arch-side', 'bakehouse-hair-flip', 'teal-top-skirt-sky', 'green-top-skirt-hill-view', 'brick-wall-flatlay'],
    },
    {
      id: 'festive',
      title: 'Festive and ethnic',
      intro:
        'Anarkalis, lehengas and prints with personality. Ethnic wear photographed the way it’s really worn: on the road, on a balcony, against carved stone.',
      photos: ['red-anarkali-car-sunglasses', 'orange-lehenga-lattice', 'red-anarkali-balcony', 'red-anarkali-sunglasses-peek'],
    },
    {
      id: 'cafe',
      title: 'Café moments',
      intro:
        'Chai in the hills, flowers on the table, a swing chair by the window. Warm, unhurried lifestyle frames that make products feel like part of a real day.',
      photos: ['chai-cafe-pink', 'orange-set-armchair-cafe', 'bw-flowers-cafe', 'cafe-swing-chair', 'cafe-window-valley', 'pink-coord-chai-balcony'],
    },
    {
      id: 'rivers',
      title: 'Rivers and ghats',
      intro: 'Boats, bridges and cold mountain water. A softer, storytelling side of her travel work.',
      photos: ['ghat-boat-ethnic-portrait', 'standing-in-river', 'river-blue-dress'],
    },
    {
      id: 'night',
      title: 'After dark',
      intro: 'Close portraits lit by city lights and street lamps: the beauty side of Nidhulogy.',
      photos: ['night-city-lights-portrait', 'autumn-leaf-night-portrait'],
    },
  ],

  /* ---------------- About ---------------- */
  about: {
    title: 'Hi, I’m Nidhi.',
    lead:
      'I teach biology, I model, I make videos, and I go up mountains whenever I can. Nidhulogy is where all of that lives together.',
    chapters: [
      {
        kicker: 'Teacher first',
        title: 'I explain things for a living.',
        body: [
          'Before the camera, there was a classroom. Teaching biology taught me to take something complicated and make it clear, kind and memorable.',
          'That habit follows me into every collaboration. When I talk about a serum, a supplement or an app, I want my audience to understand why it works, not just that it exists.',
        ],
        photo: 'ghat-boat-ethnic-portrait',
      },
      {
        kicker: 'Creator',
        title: 'Real days, shared honestly.',
        body: [
          'On Instagram and YouTube I share travel vlogs, trekking clips, everyday moments, food challenges and live sessions where I answer whatever my audience throws at me.',
          'The style is simple: warm, curious and never over-sold. People come back because it feels like a friend telling them about something good.',
        ],
        photo: 'chai-cafe-pink',
      },
      {
        kicker: 'Traveller',
        title: 'Happiest above the tree line.',
        body: [
          'Hampta Pass, Chandratal, Kedarnath, the road from Delhi to Mussoorie: some of my favourite content was shot with cold hands and a full heart.',
          'Travel keeps the work fresh. It also means brands get content in real places, not just studios.',
        ],
        photo: 'snow-peaks-rock',
      },
      {
        kicker: 'Model',
        title: 'Comfortable in front of the lens.',
        body: [
          'Editorial, ethnic, western, beauty close-ups or a fast-paced ad shoot: I enjoy the craft of modeling and I take direction well.',
          'I come prepared, I’m on time, and I care about the final frame as much as the team behind it.',
        ],
        photo: 'pink-maxi-arch',
      },
    ],
    values: [
      { title: 'Honest', line: 'I only say what I believe about a product.' },
      { title: 'Clear', line: 'Explained simply, the way a good teacher would.' },
      { title: 'Prepared', line: 'Briefs read, scripts ready, deadlines kept.' },
      { title: 'Warm', line: 'Content that feels human, never hard-sell.' },
    ],
    chips: ['Biology teacher', 'Trekker', 'Hindi · English', 'Based in India'],
  },

  treks: ['Hampta Pass', 'Chandratal', 'Kedarnath'],

  /* ---------------- Collaborate ---------------- */
  brands: [
    { name: 'Quench Botanics', short: 'Quench', line: 'Korean skincare made for Indian skin' },
    { name: 'Buddha Stones', short: 'Buddha Stones', line: 'Mindful jewellery and healing stones' },
    { name: 'Glamveda', short: 'Glamveda', line: 'Ayurveda-inspired skincare' },
    { name: 'Devma Divine', short: 'Devma Divine', line: null as string | null },
    { name: 'KAVI AI', short: 'KAVI AI', line: 'AI app' },
    { name: 'Medool', short: 'Medool', line: null as string | null },
  ],

  services: [
    {
      id: 'modeling',
      title: 'Modeling',
      line: 'Editorial, catalogue, ethnic and western shoots',
      detail: 'Studio or on location, for lookbooks, catalogues, e-commerce and editorial stories. Comfortable across ethnic and western styling.',
      deliverables: ['Lookbook and catalogue shoots', 'E-commerce and product modeling', 'Editorial and campaign shoots'],
      photo: 'pink-maxi-arch-side',
    },
    {
      id: 'ad-shoot',
      title: 'Ad shoots',
      line: 'Print and video ads for product launches',
      detail: 'On-camera talent for launch films, print ads and social-first video, with the ease of someone who also creates her own content.',
      deliverables: ['Launch films and TVC-style ads', 'Print and outdoor campaigns', 'Short social ads'],
      photo: 'orange-set-armchair-cafe',
    },
    {
      id: 'instagram-collab',
      title: 'Instagram collabs',
      line: 'Reels, posts and stories with your brand',
      detail: 'Native content made for her audience: reels that explain, carousels that teach, and stories that drive action.',
      deliverables: ['Reels', 'Carousels and posts', 'Story sets with links'],
      photo: 'chai-cafe-pink',
    },
    {
      id: 'youtube-collab',
      title: 'YouTube collabs',
      line: 'Integrations, Shorts and dedicated videos',
      detail: 'Integrated mentions inside travel and lifestyle vlogs, dedicated reviews, Shorts and live-session features.',
      deliverables: ['Integrated segments', 'Dedicated videos and reviews', 'Shorts and live mentions'],
      photo: 'kedarnath-beanie-smile',
    },
    {
      id: 'instagram-ads',
      title: 'Instagram ads',
      line: 'Creator content licensed for paid ads',
      detail: 'Creator-style content made to run as paid ads, from your account or as partnership ads from hers.',
      deliverables: ['Ad-ready creator videos', 'Partnership (whitelisted) ads', 'Hooks and variations for testing'],
      photo: 'brick-wall-golden-hour',
    },
    {
      id: 'brand-ads',
      title: 'Brand ads on YouTube and Instagram',
      line: 'Full campaigns across both channels',
      detail: 'One plan, both platforms: launch reels, a YouTube feature and paid amplification, built as a single campaign.',
      deliverables: ['Campaign planning', 'Content for both platforms', 'Paid amplification'],
      photo: 'red-anarkali-car-sunglasses',
    },
  ],

  process: [
    { title: 'Share your brief', line: 'Tell us the product, goal, deliverables, dates and budget through the enquiry form or WhatsApp.' },
    { title: 'Plan and quote', line: 'You get a clear plan and quote. Usage rights and timelines are agreed up front.' },
    { title: 'Create', line: 'Scripts or shoot plans first, then content. Drafts come to you for approval before anything goes live.' },
    { title: 'Publish and share results', line: 'Content goes live on schedule, and we share the performance numbers with you afterwards.' },
  ],

  faqs: [
    { q: 'How far ahead should we book?', a: 'A few weeks ahead is ideal for shoots and campaigns. Reels can sometimes move faster. Share your dates and we’ll tell you honestly what’s possible.' },
    { q: 'What should our brief include?', a: 'The product, what you want people to feel or do, the deliverables, timelines, any must-say points, and your budget range. Samples or product links help too.' },
    { q: 'Can we use the content in our own ads?', a: 'Yes. Paid usage and partnership ads are agreed per project, including the platforms and duration. Mention it in your brief so it’s part of the quote.' },
    { q: 'Do you only work with beauty brands?', a: 'No. Beauty and skincare are a big part of the work, but travel, fashion, jewellery, wellness, food and education or tech products fit naturally too.' },
    { q: 'Is travel for shoots possible?', a: 'Location shoots are welcome. Share the place and dates in your enquiry and we’ll confirm availability and any travel costs.' },
    { q: 'How are rates decided?', a: 'Rates depend on the deliverables, usage rights and timeline. Once we have your brief, you get a clear quote with no surprises.' },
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


/** The anonymous fan-notes page (/notes/). Edit the wording here. */
export const fanNotes = {
  vibes: ['💖 Love', '🌸 Compliment', '💡 Video idea', '🙋 Question', '📚 Biology doubt'],
  // Sticky-note prompts. Tapping one picks its vibe and starts the note.
  prompts: [
    { vibe: '🌸 Compliment', label: 'a video you loved', start: 'The video I loved most was ' },
    { vibe: '💡 Video idea', label: 'a place she should visit', start: 'You should visit ' },
    { vibe: '📚 Biology doubt', label: 'a biology doubt', start: 'I never understood ' },
    { vibe: '💡 Video idea', label: 'an idea for a reel', start: 'Reel idea: ' },
  ],
  maxLength: 1000,
  cooldownSeconds: 45,
  // Netlify accepts up to 8 MB per submission; keep a margin for the text fields.
  maxVideoMB: 7.5,
  photoMaxEdge: 1800,
};

/**
 * "Send a treat" (/treat/): fans send Nidhi a small gift over UPI.
 * upiId comes from her own payment QR. Edit amounts and wording freely.
 */
export const treats = {
  upiId: 'nidhidubey15@ptyes',
  payeeName: 'NIDHI DUBEY', // what UPI apps show, so fans know it's really her
  note: 'A treat for Nidhi', // pre-filled payment note
  menu: [
    { id: 'chai', emoji: '☕', name: 'A cutting chai', line: 'for the next late-night edit', amount: 51 },
    { id: 'cake', emoji: '🍰', name: 'Chai and cake', line: 'for a video that made your day', amount: 151 },
    { id: 'book', emoji: '📚', name: 'A book for class', line: 'for her biology students', amount: 501 },
    { id: 'trip', emoji: '🏔️', name: 'Towards the next trip', line: 'the next mountain vlog starts here', amount: 1100 },
  ],
  // Set to an Amazon or other wishlist link to let fans send physical gifts (her address stays private). null hides it.
  wishlistUrl: null as string | null,
};
