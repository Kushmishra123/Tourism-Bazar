'use client';

import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Zap,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { countries } from '@/data/countries';
import { buildWhatsAppUrl, formatVisaEnquiryMessage } from '@/lib/whatsapp';
import { useAutoSlider } from '@/hooks/useAutoSlider';

const TRENDING_SLUGS = [
  'uae',
  'saudi-arabia',
  'vietnam',
  'thailand',
  'malaysia',
  'singapore',
  'azerbaijan',
  'russia',
  'uzbekistan',
  'oman',
];

function getDisplayVariants(country) {
  const visas = country.visas || [];
  if (country.slug === 'uae') {
    return visas.filter((v) =>
      v.title.includes('Risk free KB') || v.title.includes('Transit Visa DXB')
    ).slice(0, 3);
  }
  if (country.slug === 'saudi-arabia') {
    return visas.slice(0, 3);
  }
  return visas.slice(0, 3);
}

export default function TrendingVisasSlider() {
  const trendingCountries = TRENDING_SLUGS
    .map((slug) => countries.find((c) => c.slug === slug))
    .filter(Boolean);

  const {
    sliderRef,
    canScrollLeft,
    canScrollRight,
    activeIndex,
    scrollSlider,
    scrollToDot,
    containerEvents,
    trackEvents,
  } = useAutoSlider(trendingCountries.length, 3200, 20);

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-navy/10 text-brand-navy text-xs font-extrabold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-brand-yellow-dark" />
              <span>FAST-TRACK &amp; MOST APPLIED</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Trending Visas
            </h2>
            <p className="text-base text-brand-muted">
              Most requested tourist e-visas, express approvals, and Umrah/visit clearances with instant WhatsApp processing.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 self-stretch sm:self-start md:self-auto">
            <Link
              href="/visas"
              className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-navy-light font-bold text-sm transition-colors group"
            >
              <span>View All 35 Countries</span>
              <ArrowRight className="w-4 h-4 text-brand-yellow group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider('left')}
                disabled={!canScrollLeft}
                aria-label="Scroll trending visas left"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('right')}
                disabled={!canScrollRight}
                aria-label="Scroll trending visas right"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Auto-Moving Carousel */}
        <div className="relative" {...containerEvents}>
          <div
            ref={sliderRef}
            {...trackEvents}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 no-scrollbar"
          >
            {trendingCountries.map((country) => {
              const variants = getDisplayVariants(country);
              const hasExpress = (country.visas || []).some((v) =>
                /express|transit|par/i.test(v.title)
              );

              const whatsappHref = buildWhatsAppUrl(
                formatVisaEnquiryMessage({
                  nationality: 'India',
                  country: country.name,
                  visaType: variants[0]?.title || `${country.name} Tourist Visa`,
                  notes: `Hi Horizon Tourism team, I would like to apply for ${country.name} Visa (${variants[0]?.title || 'Tourist Visa'}). Please share required checklist and fees.`,
                })
              );

              return (
                <div
                  key={country.id}
                  className="min-w-[85%] w-[85%] sm:min-w-[46%] sm:w-[46%] md:min-w-[47%] md:w-[47%] lg:min-w-[calc(25%-15px)] lg:w-[calc(25%-15px)] snap-start shrink-0 group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-brand-yellow shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Card Top Image & Destination Header */}
                  <div className="relative h-44 w-full bg-[#0C1B33] overflow-hidden">
                    <SafeImage
                      src={country.cardImage}
                      alt={country.name}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 47vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/90 via-[#142B50]/50 to-transparent" />

                    {/* Flag + Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="text-2xl drop-shadow">{country.flag}</span>
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm ${
                          hasExpress
                            ? 'bg-emerald-500 text-white'
                            : 'bg-[#FACC15] text-[#0C1B33]'
                        }`}
                      >
                        {hasExpress ? 'Express Available' : 'Trending'}
                      </span>
                    </div>

                    {/* Country Title & Region */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-yellow block">
                        {country.region}
                      </span>
                      <h3 className="text-xl font-black text-white group-hover:text-brand-yellow transition-colors leading-tight">
                        {country.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body: Top 2-3 Popular Visa Variants */}
                  <div className="p-4 flex flex-col flex-grow justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Popular Options
                      </p>
                      <ul className="space-y-1.5">
                        {variants.map((variant) => (
                          <li
                            key={variant.id}
                            className="flex items-start gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{variant.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dual Action Row */}
                    <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                      <Link
                        href={`/visas/${country.slug}`}
                        className="inline-flex items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold px-2.5 py-2.5 rounded-xl text-xs transition-colors text-center"
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>View Checklist</span>
                      </Link>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-extrabold px-2.5 py-2.5 rounded-xl text-xs shadow-sm active:scale-95 transition-all text-center"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-brand-dark shrink-0" />
                        <span>Apply on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Pagination Dots */}
          {trendingCountries.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-3">
              {trendingCountries.map((country, idx) => (
                <button
                  key={country.id}
                  type="button"
                  onClick={() => scrollToDot(idx)}
                  aria-label={`Go to trending visa ${idx + 1}: ${country.name}`}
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
