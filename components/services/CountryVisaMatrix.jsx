'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { nationalities, getVisasForNationality } from '@/data/countries';
import VisaApplyCard from '@/components/services/VisaApplyCard';
import { Flag, ShieldCheck } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { buildWhatsAppUrl, formatVisaEnquiryMessage } from '@/lib/whatsapp';

export default function CountryVisaMatrix({ country }) {
  const searchParams = useSearchParams();
  const natParam = searchParams.get('nationality');
  const initialNat = nationalities.includes(natParam) ? natParam : 'India';

  const [selectedNationality, setSelectedNationality] = useState(initialNat);

  useEffect(() => {
    if (natParam && nationalities.includes(natParam)) {
      setSelectedNationality(natParam);
    }
  }, [natParam]);

  const options = getVisasForNationality(country, selectedNationality);
  const regularVisas = options.filter((v) => v.category !== 'service');
  const specialServices = options.filter((v) => v.category === 'service');

  const handleAssessmentRequest = () => {
    const message = formatVisaEnquiryMessage({
      nationality: selectedNationality,
      country: country.name,
      visaType: 'On Request / Embassy Assessment',
      notes: `Hello Horizon Tourism, I hold a ${selectedNationality} passport and would like an Embassy Assessment for visiting ${country.name}. Please advise on eligibility, documents, and fees.`,
    });
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-6">
      {/* Passport Nationality Switcher */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
          <Flag className="w-3.5 h-3.5 text-brand-navy" />
          <span>Select Passport Nationality for {country.name}:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {nationalities.map((nat) => {
            const isSelected = selectedNationality === nat;
            return (
              <button
                key={nat}
                type="button"
                onClick={() => setSelectedNationality(nat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {nat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Africa Advisory Note */}
      {selectedNationality === 'Africa' && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-amber-900">
          <div className="space-y-1">
            <p className="font-bold text-sm flex items-center gap-2 text-amber-800">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>On Request / Embassy Assessment</span>
            </p>
            <p className="leading-relaxed">
              Visa rules and supporting document checklists for African passport holders traveling to {country.name} are assessed individually based on country of issuance and residence status.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAssessmentRequest}
            className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-extrabold px-4 py-2.5 rounded-xl shrink-0 inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-brand-dark" />
            <span>Request Assessment</span>
          </button>
        </div>
      )}

      {/* Fallback when Nationality doesn't have direct pre-configured options for this country */}
      {options.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4">
          <h3 className="text-xl font-bold text-brand-dark">
            Direct Online Matrix Not Listed for {selectedNationality} → {country.name}
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted max-w-lg mx-auto leading-relaxed">
            Our visa desk evaluates {country.name} applications for {selectedNationality} passport holders on an individual embassy-assessment basis. Reach out on WhatsApp for exact eligibility &amp; turnaround details.
          </p>
          <button
            type="button"
            onClick={handleAssessmentRequest}
            className="inline-flex items-center gap-2 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-extrabold px-6 py-3 rounded-xl text-sm shadow-md cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-brand-dark" />
            <span>Check Eligibility on WhatsApp</span>
          </button>
        </div>
      ) : (
        <>
          {/* Section: Available Visa Types */}
          {regularVisas.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-brand-dark">
                    Available Visa Categories ({selectedNationality})
                  </h2>
                  <p className="text-xs text-brand-muted">
                    Select the visa category matching your travel intent to apply.
                  </p>
                </div>
                <span className="text-xs font-bold text-brand-navy bg-slate-200/80 px-2.5 py-1 rounded-full">
                  {regularVisas.length} {regularVisas.length === 1 ? 'Option' : 'Options'}
                </span>
              </div>

              <div className="space-y-5">
                {regularVisas.map((visa) => (
                  <VisaApplyCard
                    key={visa.id}
                    country={country}
                    visa={visa}
                    nationality={selectedNationality}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Section: Special Clearances & Facilitation Services */}
          {specialServices.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-bold uppercase tracking-wider mb-1">
                    <span>⚡ Special Services</span>
                  </div>
                  <h2 className="text-2xl font-bold text-brand-dark">
                    {selectedNationality === 'Africa'
                      ? 'Embassy Assessment Service'
                      : 'Clearances, Arrival Cards & Extensions'}
                  </h2>
                  <p className="text-xs text-brand-muted">
                    Pre-arrival registrations, arrival cards, ETA authorizations &amp; extensions.
                  </p>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-2.5 py-1 rounded-full">
                  {specialServices.length} {specialServices.length === 1 ? 'Service' : 'Services'}
                </span>
              </div>

              <div className="space-y-5">
                {specialServices.map((visa) => (
                  <VisaApplyCard
                    key={visa.id}
                    country={country}
                    visa={visa}
                    isService={true}
                    nationality={selectedNationality}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
