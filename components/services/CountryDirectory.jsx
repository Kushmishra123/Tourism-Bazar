'use client';

import { useState } from 'react';
import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import {
  nationalities,
  getCountriesForNationality,
  getVisasForNationality,
} from '@/data/countries';
import { Search, Globe2, ArrowRight, Flag, ShieldCheck } from 'lucide-react';

export default function CountryDirectory() {
  const [selectedNationality, setSelectedNationality] = useState('India');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const regions = [
    'All',
    'Middle East',
    'Southeast Asia',
    'South Asia',
    'Central Asia',
    'East Asia',
    'Africa',
    'Americas',
    'East Asia / Eurasia',
  ];

  const nationalityCountries = getCountriesForNationality(selectedNationality);

  const filteredCountries = nationalityCountries.filter((country) => {
    const matchesSearch =
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.overview.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRegion =
      selectedRegion === 'All' ||
      country.region.toLowerCase().includes(selectedRegion.toLowerCase());

    return matchesSearch && matchesRegion;
  });

  return (
    <div className="space-y-8">
      {/* Controls Bar: Nationality Filter Pills, Search & Region Filters */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
        {/* Interactive Nationality Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-100">
          <span className="font-bold text-xs text-slate-600 flex items-center gap-1.5 mr-1 shrink-0">
            <Flag className="w-3.5 h-3.5 text-brand-navy" />
            <span>Passport Nationality:</span>
          </span>
          {nationalities.map((nat) => {
            const isSelected = selectedNationality === nat;
            return (
              <button
                key={nat}
                type="button"
                onClick={() => setSelectedNationality(nat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-brand-yellow text-brand-dark shadow-sm border border-brand-yellow-dark/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-transparent'
                }`}
              >
                <span>{nat}</span>
                <span className="text-[10px] opacity-75">
                  ({getCountriesForNationality(nat).length})
                </span>
              </button>
            );
          })}
        </div>

        {/* Africa Advisory Note */}
        {selectedNationality === 'Africa' && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold">Africa Passport Holders — On Request / Embassy Assessment:</strong>{' '}
              Displaying all 29 standard destination countries. Visa eligibility, timelines, and dossier requirements are assessed per destination embassy.
            </div>
          </div>
        )}

        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Search destination eligible for ${selectedNationality} passport holders...`}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-yellow/60 transition-all placeholder:text-slate-400"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600 bg-slate-200 px-2 py-1 rounded"
            >
              Clear
            </button>
          )}
        </div>

        {/* Region Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
          <span className="font-bold text-slate-500 mr-1 shrink-0">Region:</span>
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-3.5 py-1.5 rounded-full font-semibold shrink-0 transition-all cursor-pointer ${
                selectedRegion === region
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-brand-muted px-1">
        <span>
          Showing <strong className="text-brand-dark font-bold">{filteredCountries.length}</strong> destinations for{' '}
          <strong className="text-brand-navy font-bold">{selectedNationality}</strong> passport holders
        </span>
        <span>Click any country to view visa categories &amp; apply on WhatsApp</span>
      </div>

      {/* Directory Grid */}
      {filteredCountries.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCountries.map((country) => {
            const natOptions = getVisasForNationality(country, selectedNationality);
            const visaCount = natOptions.filter((v) => v.category !== 'service').length;
            const serviceCount = natOptions.filter((v) => v.category === 'service').length;

            return (
              <Link
                key={country.id}
                href={`/visas/${country.slug}?nationality=${encodeURIComponent(selectedNationality)}`}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-yellow/80 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-44 w-full bg-[#0C1B33] overflow-hidden">
                  <SafeImage
                    src={country.cardImage}
                    alt={country.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/90 via-[#142B50]/50 to-transparent" />

                  {/* Flag and Region */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-xl drop-shadow">{country.flag}</span>
                    <span className="bg-white/90 backdrop-blur-sm text-brand-dark font-medium text-[11px] px-2 py-0.5 rounded-full">
                      {country.region}
                    </span>
                  </div>

                  {/* Country Name */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-brand-yellow transition-colors leading-tight">
                      {country.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
                  <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed">
                    {selectedNationality === 'Africa'
                      ? 'On Request / Embassy Assessment — Custom visa eligibility & document review.'
                      : country.highlight || country.overview}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-navy group-hover:text-brand-yellow-dark">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {selectedNationality === 'Africa' ? (
                        <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded text-[11px] font-bold">
                          On Request / Assessment
                        </span>
                      ) : (
                        <>
                          {visaCount > 0 && (
                            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-medium">
                              {visaCount} {visaCount === 1 ? 'Visa' : 'Visas'}
                            </span>
                          )}
                          {serviceCount > 0 && (
                            <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded text-[11px] font-bold">
                              +{serviceCount} {serviceCount === 1 ? 'Service' : 'Services'}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
          <Globe2 className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-brand-dark">No countries match your filters</h3>
          <p className="text-sm text-brand-muted">Try clearing your search keyword or switching region/nationality filters.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedRegion('All');
            }}
            className="mt-2 bg-brand-navy text-white text-xs font-bold px-4 py-2 rounded-lg"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
