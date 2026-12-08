'use client';

import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Plane,
  Hotel,
  RefreshCw,
  TicketCheck,
  ShieldCheck,
  CheckCircle2,
  Globe2,
} from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import SafeImage from '@/components/ui/SafeImage';
import { VOID_TICKET_SERVICES } from '@/data/voidServices';
import { buildWhatsAppUrl, formatVoidServiceMessage } from '@/lib/whatsapp';
import { useAutoSlider } from '@/hooks/useAutoSlider';

const SERVICE_ICONS = {
  'live-pnr-dummy': TicketCheck,
  'indigo-return': Plane,
  'void-return-cancellation': RefreshCw,
  'live-hotel-bookings': Hotel,
};

export default function VoidTicketsSlider() {
  const {
    sliderRef,
    canScrollLeft,
    canScrollRight,
    activeIndex,
    scrollSlider,
    scrollToDot,
    containerEvents,
    trackEvents,
  } = useAutoSlider(VOID_TICKET_SERVICES.length, 3200, 20);

  return (
    <section className="py-16 sm:py-20 bg-slate-100/70 border-t border-slate-200/80 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-navy/10 text-brand-navy text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-navy" />
              <span>VERIFIABLE GDS &amp; EMBASSY CLEARANCES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Void Tickets, Return Cancellations &amp; Live Hotel Bookings
            </h2>
            <p className="text-base text-brand-muted">
              Instant verifiable flight itineraries, airline return cancellation tickets, and live hotel vouchers for visa submissions and immigration.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 self-stretch sm:self-start md:self-auto">
            <Link
              href="/void-ticket"
              className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-navy-light font-bold text-sm transition-colors group"
            >
              <span>Explore Void Tickets</span>
              <ArrowRight className="w-4 h-4 text-brand-yellow group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider('left')}
                disabled={!canScrollLeft}
                aria-label="Scroll void ticket services left"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('right')}
                disabled={!canScrollRight}
                aria-label="Scroll void ticket services right"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-[#0C1B33] border border-slate-200 shadow-lg hover:bg-[#0C1B33] hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#0C1B33] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Auto-Moving 4-Card Horizontal Slider */}
        <div className="relative" {...containerEvents}>
          <div
            ref={sliderRef}
            {...trackEvents}
            className="flex items-stretch gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 no-scrollbar"
          >
            {VOID_TICKET_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] || Plane;
              const whatsappUrl = buildWhatsAppUrl(
                formatVoidServiceMessage({
                  serviceTitle: service.title,
                  notes: `Hi Horizon Tourism team, please share quote & booking details for ${service.title} (${service.badge}).`,
                })
              );

              return (
                <div
                  key={service.id}
                  className="group min-w-[88%] w-[88%] md:min-w-[48%] md:w-[48%] lg:min-w-[calc(50%-10px)] lg:w-[calc(50%-10px)] shrink-0 snap-start bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-brand-yellow shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between self-stretch h-auto min-h-[470px] sm:min-h-[490px]"
                >
                  {/* Fixed-Height Image Header + Dark Navy Gradient Overlay */}
                  <div className="h-48 shrink-0 flex flex-col justify-between relative overflow-hidden p-5 sm:p-6 bg-[#0C1B33] text-white border-b-2 border-[#FACC15]/70">
                    <SafeImage
                      src={service.coverImage}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 88vw, 50vw"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/95 via-[#0C1B33]/75 to-[#0C1B33]/45" />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#FACC15] text-[#0C1B33] flex items-center justify-center shadow-md shrink-0">
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </div>
                      <span className="bg-[#FACC15] text-[#0C1B33] text-[11px] font-black uppercase tracking-wide px-3 py-1 rounded-full shadow-sm text-right">
                        {service.badge}
                      </span>
                    </div>

                    <div className="relative z-10 space-y-1">
                      <h3 className="text-lg sm:text-xl font-black text-white tracking-tight leading-snug line-clamp-1 drop-shadow-sm">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-2">
                        {service.highlights[0]}
                      </p>
                    </div>
                  </div>

                  {/* Crisp White Body */}
                  <div className="flex-1 flex flex-col justify-between p-5 sm:p-6">
                    <div className="space-y-4">
                      {/* Secondary Highlights if multiple */}
                      {service.highlights.length > 1 && (
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {service.highlights.slice(1).map((hl, i) => (
                            <li key={i} className="flex items-start gap-2 font-semibold">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Grouped Regions (Card 1) */}
                      {service.regions && (
                        <div className="space-y-2 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-xs">
                          <p className="font-bold text-brand-navy flex items-center gap-1.5">
                            <Globe2 className="w-3.5 h-3.5" />
                            <span>Available Regions:</span>
                          </p>
                          {service.regions.map((reg) => (
                            <div key={reg.label} className="leading-relaxed">
                              <span className="font-bold text-brand-dark">{reg.label}: </span>
                              <span className="text-slate-600">{reg.places}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Destination Pills (Cards 2, 3, 4) */}
                      {service.destinations && (
                        <div className="space-y-2">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Available Destinations
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {service.destinations.map((dest) => (
                              <span
                                key={dest}
                                className="bg-slate-100 text-slate-700 border border-slate-200/80 text-[11px] font-semibold px-2.5 py-1 rounded-lg"
                              >
                                {dest}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Available Airlines Badges (Card 3) */}
                      {service.airlines && (
                        <div className="space-y-2 pt-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                            Available Airlines
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {service.airlines.map((airline) => (
                              <span
                                key={airline}
                                className="bg-blue-50 text-[#0C1B33] border border-blue-200 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                              >
                                {airline}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Bottom WhatsApp CTA */}
                    <div className="mt-auto pt-4">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-extrabold py-3.5 px-5 rounded-xl text-sm shadow-md hover:shadow-brand-yellow/25 active:scale-[0.99] transition-all"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-brand-dark" />
                        <span>Get Quote on WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Pagination Dots */}
          {VOID_TICKET_SERVICES.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-3">
              {VOID_TICKET_SERVICES.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => scrollToDot(idx)}
                  aria-label={`Go to void ticket service ${idx + 1}: ${svc.title}`}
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
