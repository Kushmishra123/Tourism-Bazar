/**
 * Nationality-Wise Visa & Clearance Matrix
 * Horizon Tourism & Visas Co.
 * Supports: India (29 Countries), Bangladesh (11 Countries), Nepal (16 Countries),
 * Sri Lanka (16 Countries), and Africa (29 Countries - On Request / Embassy Assessment)
 */

export const nationalities = ['India', 'Bangladesh', 'Nepal', 'Sri Lanka', 'Africa'];

const SERVICE_KEYWORDS = ['PAR', 'Arrival Card', 'ETA', 'Extension', 'Service'];

function inferOptionDetails(slug, nationalityKey, title, idx) {
  const isService = SERVICE_KEYWORDS.some((kw) => title.includes(kw));
  let entryType = 'Single Entry';
  if (/Multiple/i.test(title)) entryType = 'Multiple Entry';
  else if (/Double/i.test(title)) entryType = 'Double Entry';
  else if (isService) entryType = 'Service / Clearance';

  let stayDuration = '';
  const durMatch = title.match(/(15-20\s*D|48\s*Hours|96\s*Hours|10\s*D(?:ays)?|14\s*D(?:ays)?|16\s*D(?:ays)?|30\/60\s*D|30\s*D(?:ays)?|60\s*D(?:ays)?|90\s*D(?:ays)?|3\s*Months|6\s*Months|1\s*Year)/i);
  if (durMatch) {
    stayDuration = durMatch[1]
      .replace(/\bD\b/i, 'Days')
      .replace(/\s+/g, ' ')
      .trim();
  }

  let type = 'Tourist Visa';
  if (/Business/i.test(title)) type = 'Business Visa';
  else if (/Umrah/i.test(title)) type = 'Umrah Visa';
  else if (/Transit/i.test(title)) type = 'Transit Visa';
  else if (/Visit/i.test(title)) type = 'Visit Visa';
  else if (isService) type = 'Clearance Service';
  else if (/E-Visa/i.test(title)) type = 'Tourist E-Visa';

  return {
    id: `${slug}-${nationalityKey.toLowerCase().replace(/\s+/g, '-')}-${idx + 1}`,
    title,
    category: isService ? 'service' : 'visa',
    type,
    entryType,
    stayDuration,
    processingTime: /Express/i.test(title) ? 'Express Priority Processing' : 'Standard Consular Turnaround',
    description: isService
      ? `${title} facilitation handled directly by our visa & clearance desk for ${nationalityKey} passport holders.`
      : `${title} assistance for ${nationalityKey} passport holders with full document verification and WhatsApp updates.`,
  };
}

const rawCountries = [
  {
    id: 'azerbaijan',
    name: 'Azerbaijan',
    slug: 'azerbaijan',
    region: 'Central Asia',
    flag: '🇦🇿',
    heroImage: 'https://images.unsplash.com/photo-1579606032824-74d32a4e4d56?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1579606032824-74d32a4e4d56?q=80&w=800&auto=format&fit=crop',
    overview: "Explore Baku's flame towers, Caspian coastline, and Silk Road heritage with Standard, Express, and Multiple Entry ASAN E-Visas.",
    highlight: 'Standard, Express & Multiple Entry E-Visas',
    popular: true,
    generalRequirements: [
      'Color scan of passport bio-page (minimum 6 months validity)',
      'Recent white-background passport photograph',
      'Confirmed return flight itinerary / void ticket and hotel reservation',
    ],
    importantNotes: 'ASAN electronic visas are delivered as PDF. Carry a printed copy alongside your original passport.',
    matrix: {
      India: [
        'Tourist Visa – Single, 30 Days',
        'Tourist Visa – Single, 30 Days, Express',
        'Tourist Visa – Multiple Entry, 30 Days',
      ],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'bahamas',
    name: 'Bahamas',
    slug: 'bahamas',
    region: 'Americas',
    flag: '🇧🇸',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    overview: 'Turquoise Caribbean waters, coral reefs, and island resorts across Nassau and Paradise Island.',
    highlight: '30-Day Tourist Visa Processing',
    popular: false,
    generalRequirements: [
      'Original passport valid for at least 6 months',
      'Confirmed return flight itinerary & hotel bookings',
      'Bank statements and employment/business proof',
    ],
    importantNotes: 'Eligible across India, Bangladesh, Nepal, and Sri Lanka passport holders.',
    matrix: {
      India: ['Tourist Visa – 30 Days'],
      Bangladesh: ['Tourist – Single, 30 D'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'bahrain',
    name: 'Bahrain',
    slug: 'bahrain',
    region: 'Middle East',
    flag: '🇧🇭',
    heroImage: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=800&auto=format&fit=crop',
    overview: 'Gateway to the Gulf offering 14-day, 30-day, and 90-day Multiple Entry Bahrain tourist visas.',
    highlight: '14 Days, 30 Days & 90 Days Multiple Entry',
    popular: false,
    generalRequirements: [
      'Passport copy with minimum 6 months validity',
      'White-background color photograph',
      'Return ticket reservation & hotel booking or host details',
    ],
    importantNotes: 'Bahrain visas require entry within the authorized visa window.',
    matrix: {
      India: [
        'Tourist Visa – 14 Days',
        'Tourist Visa – 30 Days',
        'Multiple Entry – 90 Days',
      ],
    },
  },
  {
    id: 'bangladesh',
    name: 'Bangladesh',
    slug: 'bangladesh',
    region: 'South Asia',
    flag: '🇧🇩',
    heroImage: 'https://images.unsplash.com/photo-1608958435020-e8a7109ba809?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1608958435020-e8a7109ba809?q=80&w=800&auto=format&fit=crop',
    overview: 'Tourist and Business visa options ranging from 30-day Single Entry up to 1-Year Multiple Entry for Indian passport holders.',
    highlight: 'Single & Multiple Entry Tourist/Business Visas',
    popular: false,
    generalRequirements: [
      'Original passport with minimum 6 months validity and 2 blank pages',
      'Recent white-background photographs',
      'Hotel confirmation / host invitation & travel itinerary',
    ],
    importantNotes: 'Business visa categories require an official invitation letter from the Bangladeshi host company.',
    matrix: {
      India: [
        'Tourist – 30 Days, Single Entry',
        'Tourist – 90 Days, Single Entry',
        'Tourist – 3 Months Multiple Entry',
        'Tourist – 6 Months Multiple Entry',
        'Tourist – 1 Year Multiple Entry',
        'Business – 6 Months Multiple Entry',
        'Business – 1 Year Multiple Entry',
      ],
    },
  },
  {
    id: 'cambodia',
    name: 'Cambodia',
    slug: 'cambodia',
    region: 'Southeast Asia',
    flag: '🇰🇭',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    overview: 'Discover Angkor Wat in Siem Reap and Phnom Penh with rapid 30-day E-Visa filing.',
    highlight: '30-Day Tourist E-Visa Processing',
    popular: false,
    generalRequirements: [
      'Passport scan with minimum 6 months validity',
      'Recent digital passport photograph',
      'Return flight & hotel reservation',
    ],
    importantNotes: 'Approved e-visa PDF must be printed (two copies recommended) for arrival inspection.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
      Bangladesh: ['Tourist – Single, 30 D'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'cuba',
    name: 'Cuba',
    slug: 'cuba',
    region: 'Americas',
    flag: '🇨🇺',
    heroImage: 'https://images.unsplash.com/photo-1500759285222-a95626b934cb?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1500759285222-a95626b934cb?q=80&w=800&auto=format&fit=crop',
    overview: 'Vintage Havana streets, Varadero beaches, and Caribbean heritage with 30-day Tourist E-Visa assistance.',
    highlight: 'Tourist E-Visa – 30 Days',
    popular: false,
    generalRequirements: [
      'Valid passport (min 6 months validity)',
      'Confirmed round-trip flight itinerary',
      'Travel medical insurance & accommodation details',
    ],
    importantNotes: 'Ensure D-Viajeros digital arrival declaration is completed prior to boarding.',
    matrix: {
      India: ['Tourist E-Visa – 30 D'],
    },
  },
  {
    id: 'egypt',
    name: 'Egypt',
    slug: 'egypt',
    region: 'Middle East',
    flag: '🇪🇬',
    heroImage: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=800&auto=format&fit=crop',
    overview: 'Pyramids of Giza, Luxor temples, and Red Sea resorts with Single and Multiple Entry Egypt E-Visas.',
    highlight: 'Single & Multiple Entry Tourist E-Visas',
    popular: true,
    generalRequirements: [
      'Passport copy valid for at least 6 months',
      'Confirmed round-trip airline booking',
      'Confirmed hotel accommodation vouchers',
    ],
    importantNotes: 'Carry printed color copy of the approved Egypt E-Visa alongside your passport.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days', 'Multiple Entry – 30 D'],
    },
  },
  {
    id: 'ethiopia',
    name: 'Ethiopia',
    slug: 'ethiopia',
    region: 'Africa',
    flag: '🇪🇹',
    heroImage: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800&auto=format&fit=crop',
    overview: 'Addis Ababa gateway and historic highlands with seamless 30-day Tourist E-Visa processing.',
    highlight: '30-Day Tourist E-Visa Across 4 Nationalities',
    popular: false,
    generalRequirements: [
      'Passport bio-page scan (min 6 months validity)',
      'Recent color passport photograph',
      'Flight itinerary & accommodation reservation',
    ],
    importantNotes: 'Entry via Addis Ababa Bole International Airport (ADD) accepts pre-approved e-visas.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
      Bangladesh: ['Tourist – Single, 30 D'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'hong-kong',
    name: 'Hong Kong',
    slug: 'hong-kong',
    region: 'East Asia',
    flag: '🇭🇰',
    heroImage: 'https://images.unsplash.com/photo-1506970845246-18f21d533b20?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1506970845246-18f21d533b20?q=80&w=800&auto=format&fit=crop',
    overview: '14-Day Hong Kong Tourist Visa and instant Pre-Arrival Registration (PAR) clearance service for Indian passport holders.',
    highlight: '14-Day Tourist Visa & PAR Clearance Service',
    popular: true,
    generalRequirements: [
      'Passport copy with minimum 6 months validity',
      'Confirmed return flight itinerary & hotel booking',
      'Residential address & employment details for PAR registration',
    ],
    importantNotes: 'Indian passport holders require either an approved Pre-Arrival Registration (PAR) slip or a 14-day sticker/e-visa prior to boarding.',
    matrix: {
      India: [
        'Tourist Visa – 14 Days',
        'PAR – Pre-Arrival Registration Service',
      ],
    },
  },
  {
    id: 'india-others',
    name: 'India (Others)',
    slug: 'india-others',
    region: 'South Asia',
    flag: '🇮🇳',
    heroImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop',
    overview: '30-Day Tourist Visa assistance and mandatory digital Arrival Card services for regional & international travelers.',
    highlight: 'Tourist Visa & Digital Arrival Card Service',
    popular: false,
    generalRequirements: [
      'Valid passport with minimum 6 months validity',
      'Recent white-background digital photo',
      'Flight itinerary and hotel stay details',
    ],
    importantNotes: 'Arrival Card declarations must match exact passport numbers and flight schedules.',
    matrix: {
      India: ['Tourist Visa – 30 Days', 'Arrival Card – Service'],
      Bangladesh: ['Tourist – Single, 30 D', 'Arrival Card'],
      Nepal: ['Tourist – Single, 30 D', 'Arrival Card'],
      'Sri Lanka': ['Tourist – Single, 30 D', 'Arrival Card'],
    },
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    slug: 'indonesia',
    region: 'Southeast Asia',
    flag: '🇮🇩',
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
    overview: 'Skip airport queues in Bali & Jakarta with Standard and Express 30-Day Indonesia Tourist E-Visas.',
    highlight: 'Standard & Express 30-Day Bali E-Visas',
    popular: true,
    generalRequirements: [
      'Passport bio-page scan (min 6 months validity)',
      'Digital color passport photograph',
      'Confirmed return flight booking & Bali/Jakarta hotel voucher',
    ],
    importantNotes: 'Keep printed e-visa and customs QR declaration ready before arrival in Denpasar (DPS) or Jakarta (CGK).',
    matrix: {
      India: ['Tourist E-Visa – 30 Days', 'Tourist E-Visa – 30 D, Express'],
    },
  },
  {
    id: 'jordan',
    name: 'Jordan',
    slug: 'jordan',
    region: 'Middle East',
    flag: '🇯🇴',
    heroImage: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=800&auto=format&fit=crop',
    overview: 'Explore Petra, Wadi Rum desert camps, and the Dead Sea with 30-Day Jordan Tourist E-Visa processing.',
    highlight: 'Tourist E-Visa – 30 Days',
    popular: false,
    generalRequirements: [
      'Passport bio-page copy (min 6 months validity)',
      'Round-trip flight itinerary',
      'Confirmed hotel accommodation in Amman / Petra',
    ],
    importantNotes: 'Pre-approved E-Visas streamline airport entry at Queen Alia International Airport (AMM).',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
    },
  },
  {
    id: 'kenya',
    name: 'Kenya',
    slug: 'kenya',
    region: 'Africa',
    flag: '🇰🇪',
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop',
    overview: 'Witness Maasai Mara safaris and Nairobi parks with 30-Day eTA / Tourist E-Visa filing.',
    highlight: '30-Day Tourist E-Visa Across All South Asian Passports',
    popular: true,
    generalRequirements: [
      'Passport scan valid for at least 6 months',
      'Digital photograph on light background',
      'Return flight & lodge/hotel confirmation',
    ],
    importantNotes: 'Yellow Fever vaccination certificate is required when transiting from endemic zones.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
      Bangladesh: ['Tourist – Single, 30 D'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'laos',
    name: 'Laos',
    slug: 'laos',
    region: 'Southeast Asia',
    flag: '🇱🇦',
    heroImage: 'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=800&auto=format&fit=crop',
    overview: 'Luang Prabang temples, Mekong cruises, and Vang Vieng karst peaks with 30-day Laos Tourist E-Visas.',
    highlight: '30-Day Tourist E-Visa',
    popular: false,
    generalRequirements: [
      'Passport bio-page scan (min 6 months validity)',
      'Color passport photograph',
      'Flight reservation & hotel booking',
    ],
    importantNotes: 'Laos E-Visas are accepted at Wattay (Vientiane) and Luang Prabang airports and major border checkpoints.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    slug: 'malaysia',
    region: 'Southeast Asia',
    flag: '🇲🇾',
    heroImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800&auto=format&fit=crop',
    overview: 'Kuala Lumpur Petronas Towers, Langkawi beaches, and Genting Highlands with 30-day Single & Multiple Entry E-Visas.',
    highlight: 'Single & Multiple Entry 30-Day Visas',
    popular: true,
    generalRequirements: [
      'Passport copy valid for at least 6 months',
      'Studio white-background passport photo',
      'Confirmed return flight booking & hotel reservation',
    ],
    importantNotes: 'MDAC (Malaysia Digital Arrival Card) must be submitted within 3 days before arrival.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days Stay', 'Multiple Entry – 30 Days Stay'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'morocco',
    name: 'Morocco',
    slug: 'morocco',
    region: 'Africa',
    flag: '🇲🇦',
    heroImage: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop',
    overview: 'Marrakech souks, Chefchaouen blue streets, and Sahara camps with 30-Day Morocco Tourist E-Visa processing.',
    highlight: 'Tourist E-Visa – 30 Days',
    popular: true,
    generalRequirements: [
      'Passport copy with minimum 6 months validity',
      'Recent photograph on white background',
      'Confirmed flights, hotel vouchers & bank statement',
    ],
    importantNotes: 'Electronic visas are reviewed by Moroccan authorities prior to travel.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
    },
  },
  {
    id: 'myanmar',
    name: 'Myanmar',
    slug: 'myanmar',
    region: 'Southeast Asia',
    flag: '🇲🇲',
    heroImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800&auto=format&fit=crop',
    overview: 'Ancient Bagan pagodas, Inle Lake, and Yangon temples with 30-Day Tourist E-Visa filing.',
    highlight: 'Tourist E-Visa – 30 Days',
    popular: false,
    generalRequirements: [
      'Passport scan with minimum 6 months validity',
      'Recent color photograph',
      'Return ticket reservation & hotel booking',
    ],
    importantNotes: 'Approved Myanmar e-visas are valid for arrival at Yangon, Mandalay, and Nay Pyi Taw international airports.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
    },
  },
  {
    id: 'oman',
    name: 'Oman',
    slug: 'oman',
    region: 'Middle East',
    flag: '🇴🇲',
    heroImage: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=800&auto=format&fit=crop',
    overview: 'Muscat Grand Mosque, Wahiba Sands, and coastal fjords with 10-Day, 30-Day, and 90-Day Oman Tourist Visas.',
    highlight: '10 Days, 30 Days & 90 Days Tourist Visas',
    popular: true,
    generalRequirements: [
      'Passport bio-page scan (min 6 months validity)',
      'White-background photograph',
      'Confirmed return ticket and hotel booking',
    ],
    importantNotes: 'Ensure passport has clean blank pages and valid travel insurance for Oman entry.',
    matrix: {
      India: [
        'Tourist Visa – 10 Days',
        'Tourist Visa – 30 Days',
        'Tourist Visa – 90 Days',
      ],
      Nepal: ['Tourist – Single, 10 D', '30 Days Stay'],
      'Sri Lanka': ['Tourist – Single, 10 D', '30 Days Stay'],
    },
  },
  {
    id: 'qatar',
    name: 'Qatar',
    slug: 'qatar',
    region: 'Middle East',
    flag: '🇶🇦',
    heroImage: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?q=80&w=800&auto=format&fit=crop',
    overview: 'Doha skyline, Souq Waqif, and Desert Inland Sea with 30-Day Qatar Tourist Visas across all eligible nationalities.',
    highlight: '30-Day Tourist Visa via Hayya Portal',
    popular: true,
    generalRequirements: [
      'Passport copy valid for at least 6 months',
      'Confirmed round-trip flight booking',
      'Confirmed hotel reservation (Discover Qatar / authorized property)',
    ],
    importantNotes: 'Hayya electronic entry permits are linked directly to passport numbers.',
    matrix: {
      India: ['Tourist Visa – 30 Days'],
      Bangladesh: ['Tourist – Single, 30 D'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'russia',
    name: 'Russia',
    slug: 'russia',
    region: 'East Asia / Eurasia',
    flag: '🇷🇺',
    heroImage: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop',
    overview: 'Moscow Red Square, St. Petersburg Hermitage, and Arctic expeditions with 16-Day E-Visas and 90-Day / 6-Month Sticker Visas.',
    highlight: '16D E-Visa & 90D / 6M Sticker Visas',
    popular: true,
    generalRequirements: [
      'Original passport with minimum 6 months validity beyond return',
      'White-background photographs',
      'Official tourist voucher / invitation letter & travel insurance',
    ],
    importantNotes: 'Sticker visas require original passport submission at the consular desk.',
    matrix: {
      India: [
        'Tourist E-Visa – 16 D',
        'Sticker Tourist Visa – 90 D',
        'Sticker Business Visa – 90 D',
        'Sticker Multiple Entry – 6 Months',
      ],
    },
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    slug: 'saudi-arabia',
    region: 'Middle East',
    flag: '🇸🇦',
    heroImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800&auto=format&fit=crop',
    overview: 'Sacred Makkah & Madinah Umrah visas with BRN / Iqama options plus 90-Day Multiple Entry Visit Visas.',
    highlight: 'Umrah Visas (With BRN / Iqama) & 90D Multiple Entry',
    popular: true,
    generalRequirements: [
      'Original passport with minimum 6 months validity',
      'Confirmed return flight itinerary & hotel BRN details',
      'Biometric / Nusuk registration and medical insurance compliance',
    ],
    importantNotes: 'Umrah visas with BRN include verified hotel & ground transport registration as per Ministry of Hajj guidelines.',
    matrix: {
      India: [
        'Umrah Visa 15-20 D With BRN',
        'Umrah Visa – 90 D, With Iqama',
        'Visit Visa – Multiple Entry, 90 D',
      ],
    },
  },
  {
    id: 'singapore',
    name: 'Singapore',
    slug: 'singapore',
    region: 'Southeast Asia',
    flag: '🇸🇬',
    heroImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800&auto=format&fit=crop',
    overview: 'Marina Bay Sands, Sentosa, and Jewel Changi with flexible Singapore 30-Day Visa options (With Docs or Without Docs).',
    highlight: 'Tourist Visa 30D – With Docs / Without Docs',
    popular: true,
    generalRequirements: [
      'Original passport or scan depending on selected dossier mode',
      'Matt-finish white-background passport photos (35x45mm)',
      'Confirmed return flight reservation & Singapore hotel voucher',
    ],
    importantNotes: 'Submit SG Arrival Card within 3 days prior to arrival.',
    matrix: {
      India: [
        'Tourist Visa – With Docs, 30 D',
        'Without Docs, 30 D',
      ],
    },
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    slug: 'sri-lanka',
    region: 'South Asia',
    flag: '🇱🇰',
    heroImage: 'https://images.unsplash.com/photo-1586613835341-78c143aef52c?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1586613835341-78c143aef52c?q=80&w=800&auto=format&fit=crop',
    overview: 'Colombo, Kandy, Ella, and southern beaches with rapid 30-Day Tourist Visa and ETA Electronic Travel Authorisation.',
    highlight: '30-Day Single Tourist Visa & ETA Service',
    popular: true,
    generalRequirements: [
      'Passport copy valid for minimum 6 months from arrival',
      'Return ticket confirmation & hotel address in Sri Lanka',
    ],
    importantNotes: 'ETA approval notice is electronically linked to your passport at Bandaranaike International Airport (CMB).',
    matrix: {
      India: [
        'Tourist Visa – 30 D, Single',
        'ETA – Electronic Travel Authorisation',
      ],
      Bangladesh: ['Tourist – Single, 30 D'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'tajikistan',
    name: 'Tajikistan',
    slug: 'tajikistan',
    region: 'Central Asia',
    flag: '🇹🇯',
    heroImage: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=800&auto=format&fit=crop',
    overview: 'Pamir Highway, Dushanbe, and alpine lakes with Single and Multiple Entry 30-Day Tourist E-Visas.',
    highlight: 'Single & Multiple Entry 30-Day E-Visas',
    popular: false,
    generalRequirements: [
      'Passport scan with minimum 6 months validity',
      'Digital photo & itinerary details',
    ],
    importantNotes: 'Available across India, Bangladesh, Nepal, and Sri Lanka passports.',
    matrix: {
      India: [
        'Tourist E-Visa – Single, 30 D',
        'Tourist E-Visa – Multiple Entry, 30 D',
      ],
      Bangladesh: ['Tourist – Single, 30 D', 'Multiple Entry, 30 D'],
      Nepal: ['Tourist – Single, 30 D', 'Multiple Entry, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D', 'Multiple Entry, 30 D'],
    },
  },
  {
    id: 'tanzania',
    name: 'Tanzania',
    slug: 'tanzania',
    region: 'Africa',
    flag: '🇹🇿',
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop',
    overview: 'Serengeti plains, Mount Kilimanjaro, and Zanzibar beaches with 30-Day Tourist E-Visa support.',
    highlight: '30-Day Tourist E-Visa for Zanzibar & Mainland',
    popular: true,
    generalRequirements: [
      'Passport scan valid for at least 6 months',
      'Recent photograph & return flight reservation',
      'Hotel / safari booking confirmation',
    ],
    importantNotes: 'Separate mandatory Zanzibar inbound insurance rules may apply for Zanzibar arrivals.',
    matrix: {
      India: ['Tourist E-Visa – 30 Days'],
      Bangladesh: ['Tourist – Single, 30 D'],
      Nepal: ['Tourist – Single, 30 D'],
      'Sri Lanka': ['Tourist – Single, 30 D'],
    },
  },
  {
    id: 'thailand',
    name: 'Thailand',
    slug: 'thailand',
    region: 'Southeast Asia',
    flag: '🇹🇭',
    heroImage: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop',
    overview: 'Bangkok, Phuket, Pattaya, and Krabi with Single & Multiple Entry 30-Day Tourist E-Visas and Arrival Card clearances.',
    highlight: 'Single & Multiple 30D E-Visas + Arrival Card',
    popular: true,
    generalRequirements: [
      'Passport scan with minimum 6 months validity',
      'Confirmed return flight booking & hotel voucher',
      'Proof of sufficient funds / bank statement if requested',
    ],
    importantNotes: 'Digital Arrival Card clearance ensures smooth immigration entry across Suvarnabhumi, Don Mueang, and Phuket airports.',
    matrix: {
      India: [
        'Tourist E-Visa – 30 D, Single',
        'Tourist E-Visa – 30 D, Multiple',
      ],
      Bangladesh: ['Tourist – Single, 30 D', 'Arrival Card'],
      Nepal: ['Tourist – Single, 30 D', 'Arrival Card'],
      'Sri Lanka': ['Tourist – Single, 30 D', 'Arrival Card'],
    },
  },
  {
    id: 'uae',
    name: 'UAE',
    slug: 'uae',
    region: 'Middle East',
    flag: '🇦🇪',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800&auto=format&fit=crop',
    overview: 'Full suite of UAE / Dubai visas: 48h & 96h DXB Transit, Risk-Free KB 30D/60D, Private Quota 30D, Multiple Entry 30D/60D, and Bus / A2A Extensions.',
    highlight: 'Transit, Risk-Free KB, Multiple Entry & A2A/Bus Extensions',
    popular: true,
    generalRequirements: [
      'Passport front & back color scan (min 6 months validity)',
      'Recent white-background digital photo',
      'Confirmed round-trip flight ticket & hotel/host stay proof',
    ],
    importantNotes: 'UAE Bus Extension (30/60 D) and A2A Airport-to-Airport (60 D) services allow legal inside-country visa renewals without returning home.',
    matrix: {
      India: [
        'Transit Visa DXB – 48 Hours',
        'Transit Visa DXB – 96 Hours',
        'Risk free KB Visa – 30 D',
        'Risk free KB Visa – 60 D',
        'Private Quota Visa - 30 D',
        'Multiple Entry – 30 D',
        'Multiple Entry – 60 D',
        'Extension by Bus – 30/60 D',
        'Extension by A2A – 60 D',
      ],
    },
  },
  {
    id: 'uzbekistan',
    name: 'Uzbekistan',
    slug: 'uzbekistan',
    region: 'Central Asia',
    flag: '🇺🇿',
    heroImage: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=800&auto=format&fit=crop',
    overview: 'Samarkand Registan, Bukhara, and Tashkent with Single, Double, and Multiple Entry 30-Day E-Visas.',
    highlight: 'Single, Double & Multiple Entry 30-Day E-Visas',
    popular: false,
    generalRequirements: [
      'Passport bio-page scan (min 6 months validity)',
      'White-background digital photo',
      'Return ticket reservation & hotel booking',
    ],
    importantNotes: 'Approved e-visa PDF is valid across all international airports and rail ports in Uzbekistan.',
    matrix: {
      India: [
        'Tourist E-Visa – Single, 30 D',
        'Tourist E-Visa – Double Entry, 30 D',
        'Tourist E-Visa – Multiple Entry, 30 D',
      ],
      Nepal: [
        'Tourist – Single, 30 D',
        'Double Entry, 30 D',
        'Multiple Entry, 30 D',
      ],
      'Sri Lanka': [
        'Tourist – Single, 30 D',
        'Double Entry, 30 D',
        'Multiple Entry, 30 D',
      ],
    },
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    slug: 'vietnam',
    region: 'Southeast Asia',
    flag: '🇻🇳',
    heroImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop',
    overview: 'Hanoi, Halong Bay, Da Nang, and Phu Quoc with 30-Day & 90-Day Single, Multiple Entry, and Express Vietnam E-Visas.',
    highlight: '30D & 90D Single, Multiple & Express E-Visas',
    popular: true,
    generalRequirements: [
      'Passport bio-page color scan (min 6 months validity)',
      'Clear portrait photo without spectacles',
      'Confirmed entry port & flight dates',
    ],
    importantNotes: 'Express E-Visa filing prioritizes urgent departure schedules.',
    matrix: {
      India: [
        'E-Visa – 30 Days Single Entry',
        'E-Visa – 30 Days Multiple Entry',
        'E-Visa – 30 Days Single Entry Express',
        'E-Visa – 90 Days Single Entry',
        'E-Visa – 90 Days Multiple Entry',
        'E-Visa – 90 Days Single Entry Express',
      ],
      Bangladesh: ['Tourist – Single, 30 D', 'Multiple Entry, 30 D'],
      Nepal: [
        'Tourist – Single, 30 D',
        'Multiple Entry, 30 D',
        'Single Entry, 90 D',
        'Multiple Entry, 90 D',
      ],
      'Sri Lanka': [
        'Tourist – Single, 30 D',
        'Multiple Entry, 30 D',
        'Single Entry, 90 D',
        'Multiple Entry, 90 D',
      ],
    },
  },
];

export const countries = rawCountries.map((country) => {
  const visasByNationality = {};

  ['India', 'Bangladesh', 'Nepal', 'Sri Lanka'].forEach((nat) => {
    const titles = country.matrix[nat];
    if (titles && titles.length > 0) {
      visasByNationality[nat] = titles.map((t, idx) =>
        inferOptionDetails(country.slug, nat, t, idx)
      );
    }
  });

  // Africa displays the 29 standard countries with an "On Request / Embassy Assessment" option & note
  visasByNationality.Africa = [
    {
      id: `${country.slug}-africa-assessment`,
      title: 'On Request / Embassy Assessment',
      category: 'service',
      type: 'Embassy Assessment',
      entryType: 'Case-by-Case Review',
      stayDuration: 'Assessed per Embassy',
      processingTime: 'Customized Assessment',
      description: `Visa eligibility, consular rules, and dossier requirements for African passport holders traveling to ${country.name} are assessed on request.`,
    },
  ];

  const defaultIndiaVisas = visasByNationality.India || [];

  return {
    ...country,
    visas: defaultIndiaVisas,
    visasByNationality,
  };
});

/**
 * Returns eligible countries for the chosen nationality.
 * India & Africa return all 29 standard countries; Bangladesh (11), Nepal (16), Sri Lanka (16) return their exact subsets.
 */
export function getCountriesForNationality(nationality = 'India') {
  if (nationality === 'Africa' || !nationality) {
    return countries;
  }
  return countries.filter(
    (c) => Array.isArray(c.visasByNationality?.[nationality]) && c.visasByNationality[nationality].length > 0
  );
}

/**
 * Returns visa/service options for a country given a selected nationality.
 */
export function getVisasForNationality(country, nationality = 'India') {
  if (!country) return [];
  if (nationality === 'Africa') {
    return country.visasByNationality?.Africa || [];
  }
  return country.visasByNationality?.[nationality] || [];
}
