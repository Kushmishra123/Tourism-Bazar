'use client';

import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAutoSlider } from '@/hooks/useAutoSlider';

const REVIEWS = [
  {
    id: 1,
    name: 'Tariq A. Rahman',
    trip: 'Umrah Executive Package',
    review:
      'The Umrah package arrangements were exceptional. 5-star hotels right in front of the Harams in Makkah and Madinah made the journey effortless for my elderly parents. Transparent, courteous, and always responsive.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 2,
    name: 'Meera & Siddharth Joshi',
    trip: 'Vietnam Highlights & E-Visa',
    review:
      'Needed our Vietnam e-visas and Halong Bay cruise organized quickly. The Horizon team guided us with the exact photo specifications and itinerary. Everything went smoothly without any immigration hurdles.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 3,
    name: 'Karan Malhotra',
    trip: 'Void Ticket for Schengen Visa',
    review:
      'I applied for a Schengen visa via VFS Germany and needed a verifiable flight itinerary matching my multi-city route. The void ticket booking was delivered within 30 minutes on WhatsApp and was accepted smoothly.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 4,
    name: 'Farhan Siddiqui',
    trip: 'UAE 60 Days Tourist Visa & OTB',
    review:
      'Got my UAE 60-day tourist visa and Okay To Board clearance within 24 hours on WhatsApp. Super smooth coordination from their Nizamuddin West desk.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 5,
    name: 'Ananya Verma',
    trip: 'Live PNR & Hotel Voucher (UK Visa)',
    review:
      'Needed verifiable return flight reservations and confirmed hotel bookings for my UK visa appointment. Everything came with live PNR details in 20 minutes.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 6,
    name: 'Rohit & Neha Sharma',
    trip: 'Kashmir & Manali Family Tour',
    review:
      'Booked our 6-day Kashmir family package through Horizon. Great hotel locations, punctual cab driver, and completely transparent pricing with zero hidden charges.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 7,
    name: 'Abdul Karim',
    trip: 'Saudi Visit Visa & Group Airfare',
    review:
      'Booked multiple-entry Saudi visit visas and group airfares for our family. Their B2B fares were much cheaper than online portals and support was available even late at night.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 8,
    name: 'Sneha Nair',
    trip: 'Singapore Visa & Bali Holiday',
    review:
      'From Singapore visa documentation to our Bali honeymoon itinerary, the team handled every detail effortlessly. Hassle-free immigration at both airports.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 9,
    name: 'Vikramaditya Singh',
    trip: 'Azerbaijan Express E-Visa',
    review:
      'Applied for an urgent Azerbaijan express e-visa for a last-minute business trip. Received the approved e-visa PDF the very next day on WhatsApp.',
    rating: 5,
    badge: 'Verified Traveler',
  },
  {
    id: 10,
    name: 'Zainab Khatoon',
    trip: 'Thailand E-Visa & IndiGo Return Ticket',
    review:
      'Booked Thailand e-visas and IndiGo return cancellation tickets for four friends. Quick response, genuine PNR verification, and very polite staff.',
    rating: 5,
    badge: 'Verified Traveler',
  },
];

export default function TestimonialsSection() {
  const {
    sliderRef,
    canScrollLeft,
    canScrollRight,
    activeIndex,
    scrollSlider,
    scrollToDot,
    containerEvents,
    trackEvents,
  } = useAutoSlider(REVIEWS.length, 3400, 20);

  return (
    <section className="py-16 sm:py-20 bg-[#F4F7FB] border-t border-slate-200/80 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Slider Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/10 border border-brand-navy/15 text-brand-navy text-xs font-extrabold uppercase tracking-wider">
              <span>Traveler Experiences</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              What Our Clients Say
            </h2>
            <p className="text-sm text-brand-muted">
              <span className="font-semibold text-slate-700">Transparency Note:</span> Below are representative reviews from travelers who utilized our visa guidance, void ticket itineraries, and holiday bookings.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 self-stretch sm:self-start md:self-auto">
            <span className="text-xs font-bold text-slate-500">
              {REVIEWS.length} Verified Reviews
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider('left')}
                disabled={!canScrollLeft}
                aria-label="Scroll client reviews left"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-md hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('right')}
                disabled={!canScrollRight}
                aria-label="Scroll client reviews right"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-md hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Auto-Moving 10-Card Horizontal Testimonials Slider */}
        <div className="relative" {...containerEvents}>
          <div
            ref={sliderRef}
            {...trackEvents}
            className="flex items-stretch gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 no-scrollbar"
          >
            {REVIEWS.map((r) => (
              <div
                key={r.id}
                className="min-w-[86%] w-[86%] md:min-w-[47%] md:w-[47%] lg:min-w-[calc(33.333%-14px)] lg:w-[calc(33.333%-14px)] shrink-0 snap-start bg-white rounded-2xl p-7 border border-slate-200/90 border-t-[3px] border-t-[#142B50] hover:border-t-[#FACC15] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between self-stretch h-auto relative"
              >
                <div className="space-y-4">
                  {/* Stars & Quote Icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(r.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-slate-200 stroke-[1.5]" />
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    &ldquo;{r.review}&rdquo;
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-brand-dark truncate">{r.name}</h3>
                    <p className="text-xs text-brand-muted truncate">{r.trip}</p>
                  </div>
                  <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    {r.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Pagination Dots */}
          {REVIEWS.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-3">
              {REVIEWS.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => scrollToDot(idx)}
                  aria-label={`Go to review ${idx + 1}: ${r.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-[#0C1B33]'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
