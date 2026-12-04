import type { GalleryPhotoItem } from '../utils/enquiry';

export const IMAGES = {
  // Authentic client photographs of Mithila Marriage Resort, Saharsa, Bihar (converted from HEIC for universal browser display)
  heroPalace: '/assets/aistudio/IMG_6458_4a88ca24.jpg', // Full palace facade at night with मिथिला मैरेज रिसॉर्ट (9142084602) signage & triple floral entry gates
  courtyardArch: '/assets/aistudio/IMG_6466_90668eff.jpg', // Close-up of the illuminated palace entrance, crimson rose floral arch, glowing butterfly accents, and golden shimmer pillar
  banquetTable: '/assets/aistudio/IMG_6459_3333ccca.jpg', // Covered cutwork dining pavilion and celebratory lawn gathering in front of the palace building
  eveningLawn: '/assets/aistudio/IMG_6467_9419c4a2.jpg', // Open-air evening lawn with illuminated palm trees, purple-draped pavilion, and red-carpeted guest seating
  receptionStage: '/assets/aistudio/IMG_6470_2831745a.jpg', // Aerial view of the grand crimson & white floral reception stage, royal carved sofas, and floral walkway
  weddingMandap: '/assets/aistudio/IMG_6468_9472be47.jpg', // Aerial overview of the sprawling Mithila Marriage Resort celebration lawn, covered pavilion, and guest seating
  coupleStage: '/assets/aistudio/IMG_6639_1deff74c.jpg', // Bride and groom in traditional wedding attire on the royal reception stage (with staff wearing MITHILA uniform badge)
  guestSuite: '/assets/aistudio/IMG_6466_90668eff.jpg', // Multi-storey palace building housing on-site guest & bridal rooms
};

export const GALLERY_CATEGORIES = [
  'All Photos',
  'Resort Exterior',
  'Weddings',
  'Receptions',
  'Decorations',
  'Guest Rooms',
  'Evening Views',
] as const;

export const GALLERY_ITEMS: GalleryPhotoItem[] = [
  {
    id: 'gal-01',
    title: 'Mithila Marriage Resort Palace Facade & Floral Welcome Arches',
    category: 'Resort Exterior',
    caption:
      'Authentic evening view of the two-storey castle-inspired resort facade in Saharsa with illuminated मिथिला मैरेज रिसॉर्ट signage, festive lighting, and triple floral welcome corridors.',
    aspect: 'portrait',
    image: IMAGES.heroPalace,
    locationNote: 'Actual Resort Photograph · Main Courtyard & Palace Facade, Saharsa',
  },
  {
    id: 'gal-02',
    title: 'Crimson Rose Entrance Arch & Golden Shimmer Pillar',
    category: 'Decorations',
    caption:
      'Grand entrance doorway adorned with lush red rose floral garlands, glowing butterfly light sculptures, and a shimmering golden architectural pillar leading into the palace.',
    aspect: 'portrait',
    image: IMAGES.courtyardArch,
    locationNote: 'Actual Resort Photograph · Palace Entrance Gate, Saharsa',
  },
  {
    id: 'gal-03',
    title: 'Grand Crimson & Ivory Floral Reception Stage & Walkway',
    category: 'Receptions',
    caption:
      'Elevated reception stage featuring bespoke red-and-white floral arches, carved golden royal armchairs and sofa, and a flower-lined yellow carpet ceremonial ramp.',
    aspect: 'portrait',
    image: IMAGES.receptionStage,
    locationNote: 'Actual Resort Photograph · Main Reception Stage, Saharsa',
  },
  {
    id: 'gal-04',
    title: 'Aerial View of Celebration Lawn, Covered Pavilion & Seating',
    category: 'Evening Views',
    caption:
      'Expansive bird’s-eye perspective of Mithila Marriage Resort showcasing the patterned red-and-gold carpeted lawn, hundreds of banquet seats, covered canopy pavilion, and illuminated palm trees.',
    aspect: 'portrait',
    image: IMAGES.weddingMandap,
    locationNote: 'Actual Resort Photograph · Aerial Lawn Overview, Saharsa',
  },
  {
    id: 'gal-05',
    title: 'Traditional Bride & Groom Blessing on the Royal Stage',
    category: 'Weddings',
    caption:
      'Newlywed couple dressed in traditional Mithila crimson and ivory wedding attire with fresh jaimala garlands on our carved golden stage, accompanied by Mithila Marriage Resort hospitality staff.',
    aspect: 'portrait',
    image: IMAGES.coupleStage,
    locationNote: 'Actual Resort Photograph · Couple Blessing Stage, Saharsa',
  },
  {
    id: 'gal-06',
    title: 'Festive Banquet Dining Pavilion & Family Gathering',
    category: 'Weddings',
    caption:
      'Guests enjoying warm wedding hospitality and dining beneath the intricately cutwork white-and-crimson side pavilion alongside the illuminated main resort building.',
    aspect: 'portrait',
    image: IMAGES.banquetTable,
    locationNote: 'Actual Resort Photograph · Dining Pavilion & Courtyard, Saharsa',
  },
  {
    id: 'gal-07',
    title: 'Starlit Open-Air Celebration Lawn & Illuminated Palm Trees',
    category: 'Evening Views',
    caption:
      'Evening celebration ambience with fairy-lit tall palm trees, draped ceremony pavilion, and comfortable red-covered banquet chairs arranged across the grand lawn.',
    aspect: 'portrait',
    image: IMAGES.eveningLawn,
    locationNote: 'Actual Resort Photograph · Evening Lawn & Pavilion, Saharsa',
  },
  {
    id: 'gal-08',
    title: 'Multi-Storey Palace Wing for Bridal & Family Accommodation',
    category: 'Guest Rooms',
    caption:
      'Our crenellated multi-storey palace building overlooking the main lawn provides convenient on-site rooms and balconies for the bridal party and visiting family elders.',
    aspect: 'portrait',
    image: IMAGES.courtyardArch,
    locationNote: 'Actual Resort Photograph · Palace Hospitality Building, Saharsa',
  },
];

export const EXPERIENCE_CARDS = [
  {
    id: 'wedding-celebrations',
    title: 'Wedding Celebrations',
    description:
      'Expansive red-and-gold carpeted celebration lawns, multi-arch floral entryways, and covered ceremonial pavilions for vibrant baraat welcomes and sacred wedding rituals.',
    surface: 'clay-ivory',
    link: '/weddings',
    iconType: 'mandap' as const,
  },
  {
    id: 'reception-events',
    title: 'Reception Events',
    description:
      'Grand elevated crimson-and-white floral reception stage with carved golden royal sofas and a flower-bordered ceremonial ramp for unforgettable couple blessings.',
    surface: 'clay-porcelain',
    link: '/receptions',
    iconType: 'sparkles' as const,
  },
  {
    id: 'guest-accommodation',
    title: 'Guest Accommodation',
    description:
      'On-site rooms and upper-level balcony suites inside our main castle-facade palace building for bridal dressing, groom preparation, and family stays.',
    surface: 'clay-rose',
    link: '/rooms',
    iconType: 'bed' as const,
  },
  {
    id: 'event-decoration',
    title: 'Event Decoration',
    description:
      'Signature crimson and blue floral gates, glowing butterfly light motifs, fairy-lit tall palm trees, and cutwork dining canopies tailored for festive elegance.',
    surface: 'clay-gold',
    link: '/venue',
    iconType: 'flower' as const,
  },
  {
    id: 'venue-facilities',
    title: 'Venue Facilities',
    description:
      'Sprawling open-air carpeted lawns, covered side dining pandals, hundreds of cushioned banquet chairs, and full evening architectural lighting.',
    surface: 'clay-sand',
    link: '/facilities',
    iconType: 'building' as const,
  },
  {
    id: 'guest-hospitality',
    title: 'Guest Hospitality',
    description:
      'Dedicated uniform-clad Mithila Marriage Resort staff (with walkie-talkie coordination) ensuring attentive service and smooth event execution in Saharsa.',
    surface: 'clay-porcelain',
    link: '/about',
    iconType: 'heart' as const,
  },
];

export const CELEBRATION_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Share Your Event Details',
    description:
      'Connect with us via WhatsApp or call +91 91420 84602 with your preferred celebration dates, event type, and estimated guest count.',
  },
  {
    step: '02',
    title: 'Explore the Venue',
    description:
      'Visit Mithila Marriage Resort in Saharsa to walk through our palace building, open-air lawn, covered dining pavilion, and reception stage.',
  },
  {
    step: '03',
    title: 'Discuss Your Requirements',
    description:
      'Collaborate with our on-ground team on floral gate colours, stage sofa setup, covered canopy arrangements, and dining layout.',
  },
  {
    step: '04',
    title: 'Confirm Your Arrangements',
    description:
      'Finalize your dates and personalized celebration plan directly with the resort management team for a seamless experience.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How can we check date availability for a wedding or reception?',
    answer:
      'You can check availability by submitting an enquiry through our WhatsApp enquiry form or calling +91 91420 84602 directly (as displayed on our main palace signboard in Saharsa). Our resort team will verify your preferred dates immediately.',
  },
  {
    question: 'What celebration spaces are seen in the resort photographs?',
    answer:
      'Mithila Marriage Resort features our signature two-storey castle-crowned palace building, a large red-and-gold carpeted open-air celebration lawn surrounded by fairy-lit palm trees, an elevated crimson floral reception stage with carved golden armchairs, and covered dining pavilions.',
  },
  {
    question: 'Can we visit Mithila Marriage Resort in person before deciding?',
    answer:
      'Yes, we warmly welcome families to schedule a personal site visit in Saharsa, Bihar. Walking through the celebration lawn, stage, and palace rooms in person helps you plan your event with complete confidence.',
  },
  {
    question: 'Do you host events other than weddings and receptions?',
    answer:
      'Yes. In addition to weddings and evening receptions, our lawn and covered pavilions host engagement ceremonies (Ring Ceremony / Tilak), wedding anniversaries, milestone birthday celebrations, and large family gatherings.',
  },
  {
    question: 'Is on-ground staff coordination available during events?',
    answer:
      'Yes. Our dedicated Mithila Marriage Resort team coordinates guest seating, stage lighting, dining pavilion flow, and event hospitality throughout your celebration.',
  },
];
