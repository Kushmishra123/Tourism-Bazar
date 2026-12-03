'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import SafeImage from '@/components/ui/SafeImage';
import { MapPin, ArrowRight, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function DestinationExplorerSection() {
  const [activeTab, setActiveTab] = useState('domestic');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [manualTick, setManualTick] = useState(0);
  const sliderRef = useRef(null);

  const domesticDestinations = [
    {
      id: 'kashmir',
      name: 'Kashmir Package',
      state: 'Srinagar, Gulmarg & Pahalgam',
      tag: 'Paradise on Earth',
      price: 'From ₹16,999',
      duration: '5N / 6D',
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'shimla-manali',
      name: 'Shimla – Manali',
      state: 'Himachal Pradesh',
      tag: 'Snow & Valley Escape',
      price: 'From ₹12,999',
      duration: '5N / 6D',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'goa',
      name: 'Goa',
      state: 'North & South Goa',
      tag: 'Beaches & Heritage',
      price: 'From ₹9,499',
      duration: '3N / 4D',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'kerala',
      name: 'Kerala',
      state: 'Munnar, Thekkady & Alleppey',
      tag: 'Houseboats & Hills',
      price: 'From ₹14,999',
      duration: '4N / 5D',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'mussoorie-nainital',
      name: 'Mussoorie – Nainital',
      state: 'Uttarakhand',
      tag: 'Hills & Emerald Lakes',
      price: 'From ₹13,499',
      duration: '5N / 6D',
      image: 'https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'andaman',
      name: 'Andaman & Nicobar Islands',
      state: 'Port Blair & Havelock',
      tag: 'Coral Reefs & Beaches',
      price: 'From ₹18,499',
      duration: '5N / 6D',
      image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'sikkim',
      name: 'Sikkim',
      state: 'Gangtok, Tsomgo & Lachung',
      tag: 'Himalayan Valleys',
      price: 'From ₹15,499',
      duration: '4N / 5D',
      image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?q=80&w=800&auto=format&fit=crop',
    },
  ];

  const internationalDestinations = [
    {
      id: 'dubai',
      name: 'Dubai – UAE',
      country: 'United Arab Emirates',
      tag: 'Bestseller • Express Visa',
      price: 'From ₹24,999',
      duration: '4N / 5D',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'thailand',
      name: 'Thailand',
      country: 'Phuket & Bangkok',
      tag: 'E-Visa & Island Tours',
      price: 'From ₹22,499',
      duration: '5N / 6D',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'vietnam',
      name: 'Vietnam',
      country: 'Hanoi, Halong Bay & Da Nang',
      tag: 'Trending Destination',
      price: 'From ₹28,999',
      duration: '6N / 7D',
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'singapore',
      name: 'Singapore',
      country: 'Marina Bay & Sentosa',
      tag: 'Family & Universal Studios',
      price: 'From ₹34,999',
      duration: '4N / 5D',
      image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'bali',
      name: 'Bali – Indonesia',
      country: 'Ubud & Nusa Penida',
      tag: 'Tropical Romance',
      price: 'From ₹29,999',
      duration: '5N / 6D',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'oman',
      name: 'Oman',
      country: 'Muscat & Wahiba Sands',
      tag: 'Desert & Coastal Fjords',
      price: 'From ₹32,999',
      duration: '4N / 5D',
      image: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'malaysia',
      name: 'Malaysia',
      country: 'Kuala Lumpur & Langkawi',
      tag: 'Twin Towers & Islands',
      price: 'From ₹26,499',
      duration: '5N / 6D',
      image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'maldives',
      name: 'Maldives',
      country: 'Private Island Resorts',
      tag: 'Luxury Overwater Villas',
      price: 'From ₹44,999',
      duration: '3N / 4D',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop',
    },
  ];

  const handleDestinationWhatsApp = (item) => {
    const isDomestic = activeTab === 'domestic';
    const message = `🗺️ *DESTINATION ENQUIRY: ${item.name.toUpperCase()}*
━━━━━━━━━━━━━━━━━━━━
📍 *Destination:* ${item.name} (${isDomestic ? item.state : item.country})
🏷️ *Theme:* ${item.tag}
⏳ *Recommended Duration:* ${item.duration}
💰 *Starting Budget:* ${item.price}

Hi Horizon Tourism team, I would like to explore packages, flights, and visa requirements for ${item.name}. Please share customized quotes.`;

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const destinations = activeTab === 'domestic' ? domesticDestinations : internationalDestinations;

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && scrollLeft < maxScroll - 4);

    if (maxScroll <= 4 || destinations.length <= 1) {
      setActiveIndex(0);
    } else {
      const progress = Math.min(1, Math.max(0, scrollLeft / maxScroll));
      setActiveIndex(Math.round(progress * (destinations.length - 1)));
    }
  }, [destinations.length]);

  useEffect(() => {
    const frameId = requestAnimationFrame(updateScrollState);
    window.addEventListener('resize', updateScrollState);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState, activeTab]);

  // Auto-advance slider every 3200ms (pauses on hover, touch, or focus)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      const el = sliderRef.current;
      if (!el) return;

      const { scrollLeft, scrollWidth, clientWidth } = el;
      if (scrollWidth <= clientWidth + 4) return;

      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const firstCard = el.firstElementChild;
        const cardStepWidth = firstCard
          ? firstCard.getBoundingClientRect().width + 20
          : Math.max(280, clientWidth * 0.75);
        el.scrollBy({ left: cardStepWidth, behavior: 'smooth' });
      }
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused, activeTab, manualTick]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActiveIndex(0);
    setManualTick((prev) => prev + 1);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollSlider = (direction) => {
    const el = sliderRef.current;
    if (!el) return;

    setManualTick((prev) => prev + 1);
    const firstCard = el.firstElementChild;
    const cardStepWidth = firstCard
      ? firstCard.getBoundingClientRect().width + 20
      : Math.max(280, el.clientWidth * 0.75);

    el.scrollBy({
      left: direction === 'left' ? -cardStepWidth : cardStepWidth,
      behavior: 'smooth',
    });
  };

  const scrollToDot = (index) => {
    const el = sliderRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 0 || destinations.length <= 1) return;

    setManualTick((prev) => prev + 1);
    const targetLeft = (index / (destinations.length - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/10 text-brand-navy text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Travel Inspirations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Destination Explorer
          </h2>
          <p className="text-base text-brand-muted">
            Whether you are looking for domestic hill stations and beach retreats or top international bucket-list destinations, we have got you covered.
          </p>

          {/* Interactive Toggle Pill */}
          <div className="inline-flex flex-col xs:flex-row rounded-2xl bg-slate-100 p-1 sm:p-1.5 border border-slate-200 mt-4 shadow-inner max-w-full">
            <button
              type="button"
              onClick={() => handleTabChange('domestic')}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'domestic'
                  ? 'bg-brand-navy text-white shadow-md'
                  : 'text-slate-600 hover:text-brand-navy'
              }`}
            >
              Domestic Destinations (India)
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('international')}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'international'
                  ? 'bg-brand-navy text-white shadow-md'
                  : 'text-slate-600 hover:text-brand-navy'
              }`}
            >
              International Destinations (Worldwide)
            </button>
          </div>
        </div>

        {/* Navigation Arrow Controls aligned cleanly above the slider track */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-slate-400">
            Showing {destinations.length} {activeTab === 'domestic' ? 'Domestic' : 'International'} Destinations
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlider('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll destinations left"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-md hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider('right')}
              disabled={!canScrollRight}
              aria-label="Scroll destinations right"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-md hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Auto-Moving Slider */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            ref={sliderRef}
            onScroll={updateScrollState}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 no-scrollbar"
          >
            {destinations.map((dest) => (
              <div
                key={dest.id}
                onClick={() => handleDestinationWhatsApp(dest)}
                className="min-w-[85%] w-[85%] sm:min-w-[47%] sm:w-[47%] md:min-w-[47%] md:w-[47%] lg:min-w-[calc(33.333%-14px)] lg:w-[calc(33.333%-14px)] shrink-0 snap-start group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-200"
              >
              {/* Background Photo */}
              <SafeImage
                src={dest.image}
                alt={dest.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/90 via-[#142B50]/50 to-transparent opacity-95 transition-opacity" />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="bg-brand-navy/90 backdrop-blur-md text-brand-yellow text-[11px] font-bold px-3 py-1 rounded-full border border-brand-yellow/30 shadow-sm">
                  {dest.tag}
                </span>
                <span className="bg-white/90 backdrop-blur-md text-brand-dark text-[11px] font-black px-2.5 py-1 rounded-full shadow-sm">
                  {dest.duration}
                </span>
              </div>

              {/* Bottom Card Content */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-brand-yellow shrink-0" />
                  <span>{activeTab === 'domestic' ? dest.state : dest.country}</span>
                </div>

                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-black text-white group-hover:text-brand-yellow transition-colors tracking-tight">
                    {dest.name}
                  </h3>
                  <span className="text-sm font-extrabold text-brand-yellow">
                    {dest.price}
                  </span>
                </div>

                {/* Hover CTA prompt */}
                <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs font-bold text-slate-200 group-hover:text-white transition-colors">
                  <span className="flex items-center gap-1.5">
                    <WhatsAppIcon className="w-4 h-4 text-brand-yellow" />
                    Enquire on WhatsApp
                  </span>
                  <ArrowRight className="w-4 h-4 text-brand-yellow group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              </div>
            ))}
          </div>

          {/* Interactive Pagination Dots */}
          {destinations.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-3">
              {destinations.map((dest, idx) => {
                const isDotActive = idx === activeIndex;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => scrollToDot(idx)}
                    aria-label={`Go to destination ${idx + 1}: ${dest.name}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isDotActive
                        ? 'w-6 bg-[#0C1B33]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
