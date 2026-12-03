'use client';

import { Plane, Hotel, RefreshCw, TicketCheck, ArrowRight, Globe2, CheckCircle2 } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { VOID_TICKET_SERVICES } from '@/data/voidServices';
import { buildWhatsAppUrl, formatVoidServiceMessage } from '@/lib/whatsapp';

const ICON_MAP = {
  'live-pnr-dummy': TicketCheck,
  'indigo-return': Plane,
  'void-return-cancellation': RefreshCw,
  'live-hotel-bookings': Hotel,
};

export default function VoidTicketServicesGrid() {
  return (
    <div className="mb-14 space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-brand-navy bg-brand-yellow/25 px-3 py-1 rounded-full">
          Choose Your Flight or Hotel Reservation Service
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
          4 Specialized PNR, Cancellation &amp; Live Hotel Offerings
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {VOID_TICKET_SERVICES.map((service) => {
          const Icon = ICON_MAP[service.id] || Plane;
          const whatsappUrl = buildWhatsAppUrl(
            formatVoidServiceMessage({
              serviceTitle: service.title,
              notes: `Interested in ${service.title} (${service.badge}). Please share lowest rates and booking process.`,
            })
          );

          return (
            <div
              key={service.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand-yellow/80 transition-all duration-300 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                {/* Top Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0C1B33] text-[#FACC15] flex items-center justify-center shadow-md shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="bg-brand-yellow/20 text-brand-dark border border-brand-yellow/40 text-xs font-extrabold px-3 py-1 rounded-full text-right">
                    {service.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-black text-brand-dark leading-snug">
                    {service.title}
                  </h3>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {service.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Region Breakdown (Card 1) */}
                {service.regions && (
                  <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
                    <p className="font-bold text-brand-navy flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5 text-brand-navy" />
                      <span>Covered Regions</span>
                    </p>
                    {service.regions.map((reg) => (
                      <div key={reg.label} className="leading-relaxed">
                        <span className="font-bold text-brand-dark">{reg.label}: </span>
                        <span className="text-slate-600">{reg.places}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Destinations (Cards 2, 3, 4) */}
                {service.destinations && (
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
                    <p className="font-bold text-brand-navy">Covered Destinations:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {service.destinations.map((dest) => (
                        <span
                          key={dest}
                          className="bg-white border border-slate-200 text-slate-700 font-semibold px-2.5 py-1 rounded-lg text-[11px]"
                        >
                          {dest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Airlines (Card 3) */}
                {service.airlines && (
                  <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-100 space-y-2 text-xs">
                    <p className="font-bold text-brand-navy">Supported Airlines:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {service.airlines.map((air) => (
                        <span
                          key={air}
                          className="bg-white border border-blue-200 text-brand-navy font-bold px-2.5 py-1 rounded-lg text-[11px]"
                        >
                          {air}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="pt-2 border-t border-slate-100">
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
          );
        })}
      </div>
    </div>
  );
}
