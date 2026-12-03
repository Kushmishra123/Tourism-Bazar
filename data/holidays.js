export const holidayCategories = [
  { id: "all", label: "All Packages" },
  { id: "international", label: "International" },
  { id: "domestic", label: "Domestic" },
  { id: "umrah", label: "Umrah" },
  { id: "group-tours", label: "Group Tours" },
];

export const holidayPackages = [
  // ================= DOMESTIC TOUR PACKAGES (7) =================
  {
    id: "kashmir-paradise-on-earth",
    slug: "kashmir-paradise-on-earth",
    category: "domestic",
    title: "Kashmir Package: Srinagar, Gulmarg & Pahalgam",
    destination: "Kashmir, India",
    duration: "6 Days / 5 Nights",
    durationBadge: "5 Nights / 6 Days",
    startingPrice: "₹16,999",
    priceDisplay: "From ₹16,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Immerse yourself in Kashmir's timeless valleys: staying in handcrafted Dal Lake houseboats, riding the Gulmarg Gondola over snow peaks, and strolling along the Lidder River in Pahalgam.",
    hotelInfo: {
      srinagar: "Super Deluxe Houseboat on Dal Lake (1 Night) + 4-Star Hotel (2 Nights)",
      pahalgam: "4-Star Riverview Resort along the Lidder River (1 Night)",
      gulmarg: "Premium Boutique Mountain Resort (1 Night)"
    },
    inclusions: [
      "5 Nights premium accommodation (Houseboat + Hotels)",
      "Daily breakfast and dinner (MAP meal plan)",
      "Complimentary 1-hour Shikara ride on Dal Lake",
      "Excursions to Gulmarg Gondola, Betaab Valley & Aru Valley",
      "Srinagar Mughal Gardens tour (Nishat Bagh & Shalimar Bagh)",
      "Dedicated private sanitized vehicle for entire tour"
    ],
    exclusions: [
      "Airfare to and from Srinagar",
      "Gondola cable car tickets & pony rides",
      "Union vehicle charges in Pahalgam"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Srinagar — Dal Lake Houseboat", description: "Pickup from Srinagar Airport, check in to Dal Lake houseboat and enjoy an evening Shikara ride." },
      { day: 2, title: "Srinagar to Gulmarg — Meadow of Flowers", description: "Scenic drive to Gulmarg with optional Gondola Phase 1 & 2 cable car ride." },
      { day: 3, title: "Gulmarg to Pahalgam — Valley of Shepherds", description: "Drive via Pampore saffron fields and Awantipora ruins to riverside Pahalgam." },
      { day: 4, title: "Pahalgam Exploration — Betaab & Aru Valley", description: "Visit Betaab Valley, Aru Valley, and return to Srinagar by evening." },
      { day: 5, title: "Srinagar Mughal Gardens & Shankaracharya", description: "Tour Nishat Bagh, Shalimar Bagh, Cheshma Shahi, and hilltop Shankaracharya Temple." },
      { day: 6, title: "Departure from Srinagar", description: "Breakfast and private airport drop for onward flight." }
    ]
  },
  {
    id: "manali-solang-snow-retreat",
    slug: "manali-solang-snow-retreat",
    category: "domestic",
    title: "Shimla – Manali Snow & Valley Retreat",
    destination: "Shimla & Manali, Himachal Pradesh",
    duration: "6 Days / 5 Nights",
    durationBadge: "5 Nights / 6 Days",
    startingPrice: "₹12,999",
    priceDisplay: "From ₹12,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571536802807-30451e3955d8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1200&q=80"
    ],
    overview: "Experience Shimla's colonial Ridge and Kufri snow slopes combined with Manali's Solang Valley, Atal Tunnel, Hadimba Temple, and scenic Kullu river rafting.",
    hotelInfo: {
      shimla: "4-Star Heritage Ridge Hotel in Shimla (2 Nights)",
      manali: "4-Star Riverview Resort in Manali (3 Nights)"
    },
    inclusions: [
      "5 Nights hotel accommodation in Shimla & Manali",
      "Daily buffet breakfast & dinner (MAP plan)",
      "Kufri adventure slopes & Shimla Mall Road tour",
      "Solang Valley & Atal Tunnel snow excursion",
      "Hadimba Temple, Vashisht Springs & Kullu Valley sightseeing",
      "Private AC cab transfers from Chandigarh / Delhi"
    ],
    exclusions: [
      "Rohtang Pass NGT permit fees",
      "Adventure activities (skiing, paragliding, rafting)",
      "Personal expenses and room heaters"
    ],
    itinerary: [
      { day: 1, title: "Delhi / Chandigarh to Shimla", description: "Private pickup and scenic mountain drive to Shimla. Evening stroll on Mall Road & The Ridge." },
      { day: 2, title: "Kufri Excursion & Jakhoo Temple", description: "Visit Kufri Himalayan Nature Park, Mashobra, and Christ Church." },
      { day: 3, title: "Shimla to Manali via Kullu Valley", description: "Scenic drive along the Beas River with stopover at Pandoh Dam & Kullu shawl factories." },
      { day: 4, title: "Solang Valley & Atal Tunnel", description: "Full-day snow excursion to Solang Valley and Sissu through Atal Tunnel." },
      { day: 5, title: "Manali Heritage & Old Manali", description: "Visit Hadimba Devi Temple, Vashisht hot springs, and Tibetan Monastery." },
      { day: 6, title: "Manali Departure", description: "Breakfast and return drive to Chandigarh / Delhi." }
    ]
  },
  {
    id: "vibrant-goa-beach-getaway",
    slug: "vibrant-goa-beach-getaway",
    category: "domestic",
    title: "Goa: Beaches, Heritage & Sunset Cruise",
    destination: "Goa, India",
    duration: "4 Days / 3 Nights",
    durationBadge: "3 Nights / 4 Days",
    startingPrice: "₹9,499",
    priceDisplay: "From ₹9,499",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Relax on golden sands, explore Portuguese colonial heritage in Old Goa, sample coastal shacks, and cruise the Mandovi River at sunset.",
    hotelInfo: {
      goa: "4-Star Beachside Resort with pool in North Goa (3 Nights)"
    },
    inclusions: [
      "3 Nights resort stay with swimming pool access",
      "Daily breakfast at the resort",
      "North Goa beach tour (Calangute, Baga, Anjuna, Fort Aguada)",
      "South Goa heritage tour (Basilica of Bom Jesus & Miramar)",
      "Airport / Railway station transfers by AC vehicle"
    ],
    exclusions: [
      "Flight or train tickets to Goa",
      "Water sports charges and personal expenses"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Goa", description: "Pickup from GOI/GOX airport and transfer to beachside resort." },
      { day: 2, title: "North Goa Beaches & Forts", description: "Explore Fort Aguada, Calangute, Baga, and Anjuna cliffside views." },
      { day: 3, title: "Old Goa Heritage & Sunset Cruise", description: "Tour UNESCO churches in Old Goa and Fontainhas Latin Quarter." },
      { day: 4, title: "Goa Departure", description: "Breakfast and drop-off at Goa airport / station." }
    ]
  },
  {
    id: "kerala-backwaters-munnar",
    slug: "kerala-backwaters-munnar",
    category: "domestic",
    title: "Kerala: Munnar Hills, Thekkady & Alleppey Houseboat",
    destination: "Kerala, India",
    duration: "5 Days / 4 Nights",
    durationBadge: "4 Nights / 5 Days",
    startingPrice: "₹14,999",
    priceDisplay: "From ₹14,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Cruise emerald backwaters on a private Alleppey houseboat, walk through misty tea plantations in Munnar, and spot wildlife around Periyar Lake in Thekkady.",
    hotelInfo: {
      munnar: "4-Star Tea Estate Valley Resort (2 Nights)",
      thekkady: "4-Star Spice Garden Resort (1 Night)",
      alleppey: "Private Deluxe Air-Conditioned Houseboat (1 Night)"
    },
    inclusions: [
      "4 Nights accommodation across Munnar, Thekkady & Houseboat",
      "Daily breakfast + all traditional Kerala meals on Houseboat",
      "Munnar Tea Museum, Eravikulam Park & Mattupetty Dam tour",
      "Thekkady Periyar wildlife sanctuary & spice plantation visit",
      "Private AC sedan/SUV from Cochin Airport (COK)"
    ],
    exclusions: [
      "Flights to/from Cochin",
      "Kathakali show & Periyar boat tickets"
    ],
    itinerary: [
      { day: 1, title: "Cochin to Munnar — Waterfalls & Tea Gardens", description: "Pickup from Cochin Airport and drive through Cheeyappara waterfalls to Munnar." },
      { day: 2, title: "Munnar Sightseeing", description: "Visit Eravikulam National Park, Tea Museum, Mattupetty Dam, and Echo Point." },
      { day: 3, title: "Munnar to Thekkady", description: "Scenic drive to Periyar Wildlife Sanctuary with optional boat safari and spice tour." },
      { day: 4, title: "Thekkady to Alleppey Backwater Houseboat", description: "Board private houseboat for scenic backwater cruise through palm-fringed canals." },
      { day: 5, title: "Alleppey to Cochin Departure", description: "Disembark after breakfast and transfer to Cochin Airport." }
    ]
  },
  {
    id: "mussoorie-nainital-hills",
    slug: "mussoorie-nainital-hills",
    category: "domestic",
    title: "Mussoorie – Nainital Himalayan Lakes & Hills",
    destination: "Mussoorie & Nainital, Uttarakhand",
    duration: "6 Days / 5 Nights",
    durationBadge: "5 Nights / 6 Days",
    startingPrice: "₹13,499",
    priceDisplay: "From ₹13,499",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Explore the Queen of Hills in Mussoorie and the Lake District of India in Nainital—covering Kempty Falls, Lal Tibba, Naini Lake boating, and Bhimtal.",
    hotelInfo: {
      mussoorie: "4-Star Valley View Hotel near Mall Road (2 Nights)",
      nainital: "4-Star Lakeview Resort in Nainital (3 Nights)"
    },
    inclusions: [
      "5 Nights hill-station accommodation with breakfast & dinner",
      "Mussoorie sightseeing: Kempty Falls, Gun Hill & Company Garden",
      "Nainital Lake tour: Naini Lake, Naina Devi Temple, Snow View Point",
      "Bhimtal & Sattal excursion",
      "Private AC vehicle throughout from Delhi"
    ],
    exclusions: [
      "Ropeway / boating tickets and entry fees",
      "Personal expenses"
    ],
    itinerary: [
      { day: 1, title: "Delhi to Mussoorie", description: "Pickup from Delhi and drive to Mussoorie. Evening stroll along Camel's Back Road." },
      { day: 2, title: "Mussoorie Sightseeing", description: "Explore Kempty Falls, Company Garden, and Lal Tibba scenic viewpoint." },
      { day: 3, title: "Mussoorie to Nainital", description: "Scenic drive across Uttarakhand foothills to Nainital." },
      { day: 4, title: "Nainital Lake Tour", description: "Enjoy Naini Lake boating, Naina Devi Temple, Tiffin Top, and Mall Road." },
      { day: 5, title: "Bhimtal, Naukuchiatal & Sattal", description: "Day excursion around Kumaon's pristine emerald lakes." },
      { day: 6, title: "Nainital to Delhi Departure", description: "Breakfast and return transfer to Delhi." }
    ]
  },
  {
    id: "andaman-havelock-island-getaway",
    slug: "andaman-havelock-island-getaway",
    category: "domestic",
    title: "Andaman & Nicobar Islands: Havelock & Port Blair",
    destination: "Andaman & Nicobar Islands, India",
    duration: "6 Days / 5 Nights",
    durationBadge: "5 Nights / 6 Days",
    startingPrice: "₹18,499",
    priceDisplay: "From ₹18,499",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Witness turquoise lagoons and white coral beaches: Cellular Jail Light & Sound show, Makruzz cruise to Havelock Island, and sunset at Radhanagar Beach.",
    hotelInfo: {
      portBlair: "4-Star Sea-facing Hotel in Port Blair (3 Nights)",
      havelock: "Luxury Beachfront Cottages in Havelock Island (2 Nights)"
    },
    inclusions: [
      "5 Nights hotel & beachfront resort stay with breakfast",
      "High-speed private catamaran (Makruzz / Nautika) ferry tickets",
      "Cellular Jail Light & Sound show tickets",
      "Elephant Beach excursion & Radhanagar Beach sunset tour",
      "Private AC airport & jetty transfers"
    ],
    exclusions: [
      "Flight tickets to Port Blair (IXZ)",
      "Scuba diving and motorized water sports"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Port Blair — Cellular Jail", description: "Pickup from airport and attend evening Cellular Jail Light & Sound show." },
      { day: 2, title: "Cruise to Havelock — Radhanagar Beach", description: "Morning ferry to Havelock and sunset at world-famous Radhanagar Beach." },
      { day: 3, title: "Elephant Beach Coral Reefs", description: "Speedboat excursion to Elephant Beach for coral viewing & snorkeling." },
      { day: 4, title: "Return to Port Blair — Chidiya Tapu", description: "Cruise back to Port Blair and watch sunset at Chidiya Tapu." },
      { day: 5, title: "Ross Island Tour", description: "Explore heritage ruins and deer sanctuaries on Ross Island." },
      { day: 6, title: "Port Blair Departure", description: "Airport transfer for onward flight." }
    ]
  },
  {
    id: "sikkim-gangtok-lachung",
    slug: "sikkim-gangtok-lachung",
    category: "domestic",
    title: "Sikkim: Gangtok, Tsomgo Lake & Lachung Valley",
    destination: "Gangtok & North Sikkim, India",
    duration: "5 Days / 4 Nights",
    durationBadge: "4 Nights / 5 Days",
    startingPrice: "₹15,499",
    priceDisplay: "From ₹15,499",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Discover Eastern Himalayas: vibrant MG Marg in Gangtok, frozen alpine Tsomgo Lake, Baba Mandir, and snow-draped Yumthang Valley.",
    hotelInfo: {
      gangtok: "4-Star Boutique Mountain Hotel near MG Marg (4 Nights)"
    },
    inclusions: [
      "4 Nights accommodation in Gangtok with daily breakfast",
      "Tsomgo Lake & Baba Harbhajan Singh Mandir excursion with permits",
      "Gangtok local tour: Rumtek Monastery, Tashi View Point & Ropeway",
      "All transfers from Bagdogra Airport (IXB) / NJP Station"
    ],
    exclusions: [
      "Flights / train tickets to Bagdogra / NJP",
      "Nathula Pass special border permit (optional direct payable)"
    ],
    itinerary: [
      { day: 1, title: "Bagdogra / NJP to Gangtok", description: "Scenic Teesta River valley drive to Gangtok." },
      { day: 2, title: "Tsomgo Lake & Baba Mandir", description: "Excursion to glacial Tsomgo Lake (12,310 ft) & sacred Baba Mandir." },
      { day: 3, title: "Gangtok Monasteries & Tashi View Point", description: "Visit Rumtek Monastery, Ganesh Tok, and Namgyal Institute of Tibetology." },
      { day: 4, title: "Leisure & MG Marg Shopping", description: "Explore Tibetan crafts, organic teas, and vibrant cafes on MG Marg." },
      { day: 5, title: "Gangtok to Bagdogra Departure", description: "Morning breakfast and transfer back to IXB / NJP." }
    ]
  },

  // ================= INTERNATIONAL TOUR PACKAGES (8) =================
  {
    id: "international-group-tour-dubai-explorer",
    slug: "international-group-tour-dubai-explorer",
    category: "international",
    title: "Dubai – UAE: Desert Safari & Burj Khalifa",
    destination: "Dubai & Abu Dhabi, UAE",
    duration: "5 Days / 4 Nights",
    durationBadge: "4 Nights / 5 Days",
    startingPrice: "₹24,999",
    priceDisplay: "From ₹24,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Our bestselling tour featuring Burj Khalifa 124th floor, 4x4 Desert Safari with BBQ dinner, Dubai Marina Dhow Cruise, and Abu Dhabi Grand Mosque.",
    hotelInfo: {
      dubai: "4-Star Deluxe Hotel in Downtown / Al Barsha (4 Nights)"
    },
    inclusions: [
      "UAE Tourist Visa assistance with travel medical insurance",
      "4 Nights accommodation with daily buffet breakfast",
      "Burj Khalifa 124th floor tickets & Dubai Fountain show",
      "4x4 Desert Safari with dune bashing & BBQ dinner",
      "Dubai Marina Dhow Cruise & Abu Dhabi city tour",
      "Round-trip airport transfers in luxury coach"
    ],
    exclusions: [
      "International round-trip flights",
      "Tourism Dirham fee payable at hotel check-in"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Dubai — Marina Dhow Cruise", description: "Airport pickup and evening dinner cruise at Dubai Marina." },
      { day: 2, title: "Dubai City Tour & Burj Khalifa", description: "Half-day city orientation + Burj Khalifa At The Top." },
      { day: 3, title: "Desert Safari Extravaganza", description: "Afternoon 4x4 dune bashing, camel ride & BBQ dinner." },
      { day: 4, title: "Abu Dhabi Capital Tour", description: "Visit Sheikh Zayed Grand Mosque & Corniche." },
      { day: 5, title: "Dubai Departure", description: "Transfer to Dubai International Airport." }
    ]
  },
  {
    id: "thailand-bangkok-phuket-paradise",
    slug: "thailand-bangkok-phuket-paradise",
    category: "international",
    title: "Thailand: Phuket Island & Bangkok City",
    destination: "Phuket & Bangkok, Thailand",
    duration: "6 Days / 5 Nights",
    durationBadge: "5 Nights / 6 Days",
    startingPrice: "₹22,499",
    priceDisplay: "From ₹22,499",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Andaman island beaches and Phi Phi speedboat excursion in Phuket combined with dazzling temples and river cruises in Bangkok.",
    hotelInfo: {
      phuket: "4-Star Resort near Patong / Karon Beach (3 Nights)",
      bangkok: "4-Star Hotel in Sukhumvit / Pratunam (2 Nights)"
    },
    inclusions: [
      "Thailand E-Visa / Arrival Card documentation support",
      "5 Nights accommodation with daily breakfast",
      "Full day Phi Phi Island tour by speedboat with lunch",
      "Bangkok Temple City Tour & Chao Phraya Dinner Cruise",
      "All airport and sightseeing transfers"
    ],
    exclusions: [
      "International & domestic Phuket-Bangkok flights",
      "National Park entry fees"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Phuket", description: "Airport pickup and transfer to Patong beachfront resort." },
      { day: 2, title: "Phi Phi Islands by Speedboat", description: "Visit Maya Bay, Pileh Lagoon, and enjoy snorkeling." },
      { day: 3, title: "Phuket City & Big Buddha", description: "Explore Big Buddha, Wat Chalong, and Old Phuket Town." },
      { day: 4, title: "Fly to Bangkok — Chao Phraya Cruise", description: "Check in to Bangkok hotel and enjoy dinner cruise." },
      { day: 5, title: "Bangkok Temples & Shopping", description: "Visit Golden Buddha & Marble Temple + shopping malls." },
      { day: 6, title: "Bangkok Departure", description: "Transfer to BKK/DMK airport." }
    ]
  },
  {
    id: "vietnam-highlights-tour",
    slug: "vietnam-highlights-tour",
    category: "international",
    title: "Vietnam: Hanoi, Halong Bay & Da Nang",
    destination: "Hanoi, Halong Bay & Da Nang, Vietnam",
    duration: "7 Days / 6 Nights",
    durationBadge: "6 Nights / 7 Days",
    startingPrice: "₹28,999",
    priceDisplay: "From ₹28,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Discover Vietnam's greatest wonders: Hanoi Old Quarter, overnight cruise across emerald Halong Bay karsts, and the Golden Bridge at Ba Na Hills.",
    hotelInfo: {
      hanoi: "4-Star Hotel in Hanoi Old Quarter (2 Nights)",
      halongBay: "5-Star Overnight Halong Cruise (1 Night)",
      daNang: "4-Star Beachfront Hotel near My Khe Beach (3 Nights)"
    },
    inclusions: [
      "Vietnam E-Visa processing assistance",
      "6 Nights hotel and Halong Bay cruise stay",
      "Ba Na Hills cable car & Golden Bridge access",
      "Hanoi city tour, Water Puppet Show & Hoi An Lantern Town",
      "Private transfers & licensed guide"
    ],
    exclusions: [
      "International and internal flights",
      "Personal insurance and tips"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Hanoi", description: "Airport pickup and Hanoi Old Quarter evening cyclo tour." },
      { day: 2, title: "Hanoi Discovery", description: "Tour Hoan Kiem Lake, Temple of Literature & Water Puppetry." },
      { day: 3, title: "Halong Bay Overnight Cruise", description: "Board 5-star cruise with kayaking & cave visits." },
      { day: 4, title: "Fly to Da Nang", description: "Disembark cruise and fly to coastal Da Nang." },
      { day: 5, title: "Ba Na Hills & Golden Bridge", description: "Cable car ride to Golden Bridge & French Village." },
      { day: 6, title: "Hoi An Lantern Town", description: "Evening lantern boat tour in UNESCO Hoi An." },
      { day: 7, title: "Da Nang Departure", description: "Airport drop-off." }
    ]
  },
  {
    id: "singapore-sentosa-explorer",
    slug: "singapore-sentosa-explorer",
    category: "international",
    title: "Singapore: Marina Bay, Universal Studios & Sentosa",
    destination: "Singapore",
    duration: "5 Days / 4 Nights",
    durationBadge: "4 Nights / 5 Days",
    startingPrice: "₹34,999",
    priceDisplay: "From ₹34,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Futuristic Gardens by the Bay, thrilling Universal Studios Singapore, Sentosa Cable Car with Wings of Time, and Night Safari adventures.",
    hotelInfo: {
      singapore: "4-Star Central Hotel near Orchard / Lavender / Bugis (4 Nights)"
    },
    inclusions: [
      "Singapore Visa filing & SG Arrival Card assistance",
      "4 Nights accommodation with daily breakfast",
      "Half-day Singapore City Tour (Merlion, Marina Bay, Chinatown)",
      "Sentosa Island tour with Cable Car, SEA Aquarium & Wings of Time",
      "Universal Studios Singapore full-day pass & Gardens by the Bay"
    ],
    exclusions: [
      "International flights to Changi Airport (SIN)",
      "Personal meals and attraction upgrades"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Singapore — Night Safari", description: "Transfer to hotel and enjoy nocturnal wildlife tram at Night Safari." },
      { day: 2, title: "Singapore City Tour & Gardens by the Bay", description: "Merlion Park photo stop and Cloud Forest / Flower Dome." },
      { day: 3, title: "Universal Studios Singapore", description: "Full day of movie-themed rides and attractions on Sentosa." },
      { day: 4, title: "Sentosa Cable Car & Wings of Time", description: "Cable car ride, Madame Tussauds, and evening laser show." },
      { day: 5, title: "Jewel Changi & Departure", description: "Check out and explore Jewel Changi Waterfall before flight." }
    ]
  },
  {
    id: "bali-indonesia-island-retreat",
    slug: "bali-indonesia-island-retreat",
    category: "international",
    title: "Bali – Indonesia: Ubud Jungle, Nusa Penida & Kuta",
    destination: "Bali, Indonesia",
    duration: "6 Days / 5 Nights",
    durationBadge: "5 Nights / 6 Days",
    startingPrice: "₹29,999",
    priceDisplay: "From ₹29,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Tropical paradise combining Ubud's lush Tegalalang rice terraces and Bali Swing with Nusa Penida's Kelingking cliff beaches and Uluwatu sunset temples.",
    hotelInfo: {
      kuta: "4-Star Beach Resort in Kuta / Seminyak (3 Nights)",
      ubud: "Luxury Private Pool Villa in Ubud (2 Nights)"
    },
    inclusions: [
      "Indonesia E-Visa filing assistance",
      "5 Nights stay (Resort + Private Pool Villa in Ubud)",
      "Nusa Penida West Island day trip by fast boat with lunch",
      "Kintamani Volcano, Tegalalang Rice Terraces & Bali Swing",
      "Tanah Lot & Uluwatu Temple Kecak dance sunset tour"
    ],
    exclusions: [
      "Flights to Denpasar (DPS)",
      "Bali tourist levy and optional water sports"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Bali", description: "Warm welcome at Ngurah Rai Airport and transfer to Seminyak/Kuta." },
      { day: 2, title: "Nusa Penida Island Day Tour", description: "Speedboat to Kelingking Beach, Angel's Billabong & Crystal Bay." },
      { day: 3, title: "Water Sports & Uluwatu Sunset", description: "Tanjung Benoa beach + Uluwatu cliff temple." },
      { day: 4, title: "Transfer to Ubud Private Villa", description: "Visit Tanah Lot Temple en route to serene Ubud jungle villa." },
      { day: 5, title: "Kintamani Volcano & Bali Swing", description: "Mount Batur viewpoint, coffee plantation, and jungle swing." },
      { day: 6, title: "Bali Departure", description: "Transfer to Denpasar Airport." }
    ]
  },
  {
    id: "oman-muscat-wahiba-explorer",
    slug: "oman-muscat-wahiba-explorer",
    category: "international",
    title: "Oman: Muscat, Wadi Shab & Wahiba Desert",
    destination: "Muscat & Wahiba Sands, Oman",
    duration: "5 Days / 4 Nights",
    durationBadge: "4 Nights / 5 Days",
    startingPrice: "₹32,999",
    priceDisplay: "From ₹32,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Uncover Arabian splendor in Oman: Sultan Qaboos Grand Mosque, emerald canyons of Wadi Shab, Mutrah Souq, and desert stargazing at Wahiba Sands.",
    hotelInfo: {
      muscat: "4-Star Hotel in Muscat Al Khuwair / Qurum (3 Nights)",
      wahiba: "Luxury Desert Camp in Wahiba Sands (1 Night)"
    },
    inclusions: [
      "Oman 10-Day / 30-Day Tourist Visa filing assistance",
      "4 Nights accommodation with daily breakfast",
      "Muscat City Tour: Grand Mosque, Royal Opera House & Mutrah Souq",
      "Wadi Shab & Bimmah Sinkhole coastal excursion",
      "Wahiba Sands 4x4 dune drive & desert camp dinner"
    ],
    exclusions: [
      "Flights to Muscat International Airport (MCT)",
      "Personal expenses"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Muscat", description: "Airport pickup and evening stroll along Mutrah Corniche." },
      { day: 2, title: "Muscat Grand Mosque & Heritage", description: "Visit Sultan Qaboos Grand Mosque, Al Alam Palace & Mutrah Souq." },
      { day: 3, title: "Bimmah Sinkhole & Wadi Shab", description: "Swim in turquoise wadi canyons along the Arabian Sea coast." },
      { day: 4, title: "Wahiba Sands Desert Camp", description: "4x4 sunset dune drive and Bedouin dinner under desert stars." },
      { day: 5, title: "Departure from Muscat", description: "Return transfer to Muscat Airport." }
    ]
  },
  {
    id: "malaysia-kuala-lumpur-langkawi",
    slug: "malaysia-kuala-lumpur-langkawi",
    category: "international",
    title: "Malaysia: Kuala Lumpur, Genting & Langkawi",
    destination: "Kuala Lumpur & Langkawi, Malaysia",
    duration: "6 Days / 5 Nights",
    durationBadge: "5 Nights / 6 Days",
    startingPrice: "₹26,499",
    priceDisplay: "From ₹26,499",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Iconic Petronas Twin Towers and Genting Highlands cable car paired with tropical island hopping and SkyCab panoramas in duty-free Langkawi.",
    hotelInfo: {
      kualaLumpur: "4-Star Hotel near Bukit Bintang (3 Nights)",
      langkawi: "4-Star Beach Resort in Pantai Cenang (2 Nights)"
    },
    inclusions: [
      "Malaysia Visa & MDAC digital card filing support",
      "5 Nights accommodation with daily breakfast",
      "Kuala Lumpur city tour & Petronas Twin Towers photo stop",
      "Genting Highlands full day tour with Batu Caves & Awana SkyWay",
      "Langkawi Island Hopping tour & SkyCab cable car"
    ],
    exclusions: [
      "International and KUL-LGK domestic flights",
      "Tourism tax payable at hotels"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Kuala Lumpur", description: "Transfer from KLIA to central Bukit Bintang hotel." },
      { day: 2, title: "Batu Caves & Genting Highlands", description: "Visit rainbow Batu Caves steps and ride Awana SkyWay gondola." },
      { day: 3, title: "Kuala Lumpur City Highlights", description: "Explore KL Tower, Independence Square, and Twin Towers." },
      { day: 4, title: "Fly to Langkawi", description: "Short flight to Langkawi and relax on Pantai Cenang Beach." },
      { day: 5, title: "Langkawi SkyCab & Island Hopping", description: "Ride Langkawi SkyBridge & visit Pregnant Maiden Island." },
      { day: 6, title: "Malaysia Departure", description: "Transfer to airport for return flight." }
    ]
  },
  {
    id: "maldives-overwater-resort-escape",
    slug: "maldives-overwater-resort-escape",
    category: "international",
    title: "Maldives: Luxury Beach & Overwater Villa Escape",
    destination: "Maldives",
    duration: "4 Days / 3 Nights",
    durationBadge: "3 Nights / 4 Days",
    startingPrice: "₹44,999",
    priceDisplay: "From ₹44,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Crystal-clear turquoise atolls, private beach & overwater villas, speed boat transfers from Male, all-inclusive dining, and sunset dolphin cruises.",
    hotelInfo: {
      maldives: "4-Star / 5-Star Private Island Resort (Beach Villa + Overwater Split Option)"
    },
    inclusions: [
      "3 Nights private island resort stay (Full Board / All-Inclusive options)",
      "Return speedboat / seaplane airport transfers from Male (MLE)",
      "IMUGA Traveler Declaration assistance",
      "Complimentary non-motorized water sports & snorkeling gear",
      "Green Tax and Maldivian resort taxes included"
    ],
    exclusions: [
      "International flights to Male (MLE)",
      "Spa treatments & scuba excursions"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Male — Speedboat to Island Resort", description: "Greet at Male Airport and speedboat across turquoise lagoons to your island resort." },
      { day: 2, title: "Lagoon Snorkeling & Beachfront Bliss", description: "Explore vibrant house reefs, relax by the infinity pool, and enjoy candlelit beach dining." },
      { day: 3, title: "Water Villa Experience & Sunset Cruise", description: "Optional upgrade to overwater pool villa and sunset dolphin spotting." },
      { day: 4, title: "Maldives Departure", description: "Morning island breakfast and speedboat return to Male Airport." }
    ]
  },

  // ================= UMRAH & CHARDHAM PACKAGES =================
  {
    id: "premium-umrah-package",
    slug: "premium-umrah-package",
    category: "umrah",
    title: "15 Days Executive Umrah Package",
    destination: "Makkah & Madinah, Saudi Arabia",
    duration: "15 Days / 14 Nights",
    durationBadge: "14 Nights / 15 Days",
    startingPrice: "₹74,999",
    priceDisplay: "From ₹74,999",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "A spiritually enriching Umrah experience designed with comfort, proximity to the Holy Harams, guided Ziyarat tours, and personalized ground assistance.",
    hotelInfo: {
      makkah: "5-Star Hotel within 250m of Masjid Al Haram",
      madinah: "5-Star Hotel facing Masjid An Nabawi"
    },
    inclusions: [
      "Umrah Visa with BRN & comprehensive medical insurance",
      "7 Nights Makkah + 7 Nights Madinah near Holy Harams",
      "Daily buffet breakfast & dinner",
      "VIP AC coach transfers & guided Makkah/Madinah Ziyarat tours",
      "Complimentary 5 Litre Zamzam water can per pilgrim"
    ],
    exclusions: [
      "Round-trip flights (group airfare quotes available on request)",
      "Personal laundry and excess baggage charges"
    ],
    itinerary: [
      { day: 1, title: "Arrive in Jeddah & Transfer to Makkah", description: "Airport welcome, VIP coach transfer to Makkah, and guided Umrah." },
      { day: 2, title: "Ibadah & Makkah Ziyarat", description: "Prayers in Masjid Al Haram and historical Ziyarat to Jabal Al-Noor, Mina & Arafat." },
      { day: 8, title: "Transfer to Madinah Al Munawwarah", description: "Haramain high-speed rail / VIP coach to Madinah & Rawdah Sharif assistance." },
      { day: 15, title: "Departure from Madinah / Jeddah", description: "Transfer to airport with Zamzam and cherished memories." }
    ]
  },
  {
    id: "chardham-yatra-package",
    slug: "chardham-yatra-package",
    category: "domestic",
    title: "CharDham Yatra Package: Yamunotri, Gangotri, Kedarnath & Badrinath",
    destination: "Uttarakhand, India",
    duration: "10 Days / 9 Nights",
    durationBadge: "9 Nights / 10 Days",
    startingPrice: "₹28,999",
    priceDisplay: "From ₹28,999",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1616606484004-5ef3cc46e39d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616606484004-5ef3cc46e39d?auto=format&fit=crop&w=1200&q=80"
    ],
    overview: "Sacred Himalayan CharDham pilgrimage covering Yamunotri, Gangotri, Kedarnath, and Badrinath with Yatra registration, deluxe stays, and helicopter assistance.",
    hotelInfo: {
      route: "Deluxe Hotels / Mountain Camps across Barkot, Uttarkashi, Guptkashi & Badrinath"
    },
    inclusions: [
      "9 Nights comfortable accommodation with pure veg breakfast & dinner",
      "Mandatory CharDham Yatra biometric registration support",
      "Dedicated mountain Tempo Traveller / Innova from Haridwar / Delhi"
    ],
    exclusions: [
      "Kedarnath helicopter / pony / doli charges",
      "VIP Darshan slips and personal expenses"
    ],
    itinerary: [
      { day: 1, title: "Haridwar to Barkot", description: "Pickup and scenic drive to Barkot base for Yamunotri." },
      { day: 2, title: "Yamunotri Darshan", description: "Trek / pony to sacred Yamunotri Temple and Surya Kund." },
      { day: 4, title: "Gangotri Darshan", description: "Bhagirathi riverside prayers at Gangotri Dham." },
      { day: 6, title: "Kedarnath Dham", description: "Trek or helicopter darshan at Shri Kedarnath Ji." },
      { day: 8, title: "Badrinath Dham & Mana Village", description: "Darshan at Shri Badrinath Temple & Mana, India's last village." },
      { day: 10, title: "Return to Haridwar / Delhi", description: "Conclude blessed yatra with evening drop." }
    ]
  }
];
