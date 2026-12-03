'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import { holidayPackages } from '@/data/holidays';
import { Clock, MapPin, ArrowRight, Sparkles, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { buildWhatsAppUrl, formatHolidayEnquiryMessage } from '@/lib/whatsapp';

export default function FeaturedHolidaysSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [manualTick, setManualTick] = useState(0);
  const sliderRef = useRef(null);

  // Filter pills: All, International, Domestic, Umrah
  const filterPills = [
    { id: 'all', label: 'All Packages' },
    { id: 'international', label: 'International' },
    { id: 'domestic', label: 'Domestic' },
    { id: 'umrah', label: 'Umrah' },
  ];

  const filteredPackages = selectedCategory === 'all'
    ? holidayPackages
    : holidayPackages.filter((pkg) => pkg.category === selectedCategory);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && scrollLeft < maxScroll - 4);

    if (maxScroll <= 4 || filteredPackages.length <= 1) {
      setActiveIndex(0);
    } else {
      const progress = Math.min(1, Math.max(0, scrollLeft / maxScroll));
      setActiveIndex(Math.round(progress * (filteredPackages.length - 1)));
    }
  }, [filteredPackages.length]);

  useEffect(() => {
    const frameId = requestAnimationFrame(updateScrollState);
    window.addEventListener('resize', updateScrollState);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState, selectedCategory]);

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
  }, [isPaused, selectedCategory, manualTick]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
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
    const cardStep = firstCard
      ? firstCard.getBoundingClientRect().width + 20
      : Math.max(280, el.clientWidth * 0.75);

    el.scrollBy({
      left: direction === 'left' ? -cardStep : cardStep,
      behavior: 'smooth',
    });
  };

  const scrollToDot = (index) => {
    const el = sliderRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 0 || filteredPackages.length <= 1) return;

    setManualTick((prev) => prev + 1);
    const targetLeft = (index / (filteredPackages.length - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const handleEnquire = (pkg) => {
    const url = buildWhatsAppUrl(formatHolidayEnquiryMessage({
      packageName: pkg.title,
      destination: pkg.destination,
      duration: pkg.durationBadge || pkg.duration,
      notes: `Hi, I am interested in booking the "${pkg.title}" (${pkg.priceDisplay}). Please share hotel details, available departure dates, and best discounted quote.`
    }));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="holiday-deals" className="py-20 bg-slate-50 border-t border-slate-200/60 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-yellow/20 text-brand-dark text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-brand-yellow-dark" />
              <span>Handpicked Holiday Deals</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Featured Deals &amp; Holiday Packages
            </h2>
            <p className="text-base text-brand-muted">
              Choose from high-converting domestic getaways, international city and beach escapes, or spiritual Umrah pilgrimages with end-to-end guidance.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 self-stretch sm:self-start md:self-auto">
            <Link
              href="/holidays"
              className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-navy-light font-bold text-sm transition-colors group"
            >
              <span>Browse All Packages</span>
              <ArrowRight className="w-4 h-4 text-brand-yellow group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Left & Right Slider Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider('left')}
                disabled={!canScrollLeft}
                aria-label="Scroll holiday packages left"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('right')}
                disabled={!canScrollRight}
                aria-label="Scroll holiday packages right"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills (All, International, Domestic, Umrah) */}
        <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-2 sm:flex-wrap mb-8 sm:mb-10 border-b border-slate-200">
          {filterPills.map((pill) => {
            const isActive = selectedCategory === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => handleCategoryChange(pill.id)}
                className={`px-4 xs:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-brand-navy text-white shadow-md shadow-brand-navy/20 scale-[1.02]'
                    : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-brand-navy border border-slate-200'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Desktop Edge Overlay Controls */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollSlider('left')}
              aria-label="Previous holiday packages"
              className="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollSlider('right')}
              aria-label="Next holiday packages"
              className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div
            ref={sliderRef}
            onScroll={updateScrollState}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 no-scrollbar"
          >
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="min-w-[85%] w-[85%] sm:min-w-[46%] sm:w-[46%] md:min-w-[47%] md:w-[47%] lg:min-w-[calc(25%-15px)] lg:w-[calc(25%-15px)] snap-start shrink-0 group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-brand-yellow shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
              {/* Cover Image with Badges */}
              <div className="relative h-48 sm:h-52 w-full bg-[#0C1B33] overflow-hidden">
                <SafeImage
                  src={pkg.coverImage}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/90 via-[#142B50]/50 to-transparent" />
                
                {/* Duration Badge (e.g. 4 Nights / 5 Days) */}
                <div className="absolute top-3 left-3 bg-brand-navy/90 backdrop-blur-sm text-brand-yellow text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 border border-brand-yellow/30 shadow-sm">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{pkg.durationBadge || pkg.duration}</span>
                </div>

                {/* Starting Price Pill on Image */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-brand-dark text-xs font-black px-3 py-1 rounded-full shadow-md">
                  {pkg.priceDisplay || `From ${pkg.startingPrice}`}
                </div>

                {/* Destination */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-slate-200 text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-brand-yellow shrink-0" />
                  <span className="truncate">{pkg.destination}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-brand-dark group-hover:text-brand-navy transition-colors line-clamp-1 leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed line-clamp-2">
                    {pkg.overview}
                  </p>
                </div>

                {/* Inclusions Highlights */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">Hotel Stay with Breakfast</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">Airport Transfers & Sightseeing Cab</span>
                  </div>
                </div>

                {/* Price & Action Row */}
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Starting From</span>
                      <span className="text-lg font-black text-brand-navy">
                        {pkg.startingPrice || pkg.priceDisplay}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">/ person</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/holidays/${pkg.slug}`}
                      className="inline-flex items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-brand-navy font-semibold px-2 py-2.5 rounded-xl text-xs transition-colors text-center"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>

                    <button
                      onClick={() => handleEnquire(pkg)}
                      className="inline-flex items-center justify-center gap-1.5 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-extrabold px-3 py-2.5 rounded-xl text-xs transition-all shadow-sm active:scale-95 text-center cursor-pointer"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-brand-dark" />
                      <span>Enquire Now</span>
                    </button>
                  </div>
                </div>
              </div>
              </div>
            ))}
          </div>

          {/* Interactive Progress / Pagination Dots */}
          {filteredPackages.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-3">
              {filteredPackages.map((pkg, idx) => {
                const isDotActive = idx === activeIndex;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => scrollToDot(idx)}
                    aria-label={`Go to package ${idx + 1}: ${pkg.title}`}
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

        {/* Bottom Banner */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-brand-dark">Need a Custom Itinerary for your Group or Family?</h4>
            <p className="text-xs text-brand-muted">We customize hotel ratings, private vehicle choices, and day-wise activities according to your budget.</p>
          </div>
          <button
            onClick={() => {
              const url = buildWhatsAppUrl("Hello Horizon Tourism team, I would like to design a custom holiday itinerary for my upcoming trip.");
              window.open(url, '_blank', 'noopener,noreferrer');
            }}
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-light text-brand-yellow px-5 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-brand-yellow" />
            <span>Customize on WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
}
