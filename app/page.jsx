import HeroSection from '@/components/home/HeroSection';
import TrustStatsSection from '@/components/home/TrustStatsSection';
import TrendingVisasSlider from '@/components/home/TrendingVisasSlider';
import VoidTicketsSlider from '@/components/home/VoidTicketsSlider';
import FeaturedHolidaysSection from '@/components/home/FeaturedHolidaysSection';
import DestinationExplorerSection from '@/components/home/DestinationExplorerSection';
import CoreServicesSection from '@/components/home/CoreServicesSection';
import DocumentationPreviewSection from '@/components/home/DocumentationPreviewSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import FaqSection from '@/components/home/FaqSection';
import FinalCtaSection from '@/components/home/FinalCtaSection';

export default function HomePage() {
  return (
    <>
      {/* 1. HERO WITH MULTI-TAB SEARCH & QUOTE WIDGET (ABOVE THE FOLD) */}
      <HeroSection />

      {/* 2. 4-COLUMN TRUST METRICS STRIP */}
      <TrustStatsSection />

      {/* 3. TRENDING VISAS AUTO-MOVING SLIDER */}
      <TrendingVisasSlider />

      {/* 4. VOID TICKETS, RETURN CANCELLATIONS & LIVE HOTEL BOOKINGS SLIDER */}
      <VoidTicketsSlider />

      {/* 5. DEALS & PACKAGES CAROUSEL (WITH CATEGORY PILLS) */}
      <FeaturedHolidaysSection />

      {/* 6. DESTINATION EXPLORER SLIDER (DOMESTIC & INTERNATIONAL TABS) */}
      <DestinationExplorerSection />

      {/* 7. CORE SERVICES & DMC OFFERINGS SLIDER */}
      <CoreServicesSection />

      {/* 8. TRAVEL DOCUMENTATION (OTB, POE, HOTEL VOUCHERS) */}
      <DocumentationPreviewSection />

      {/* 10. CUSTOMER TESTIMONIALS & REVIEWS */}
      <TestimonialsSection />

      {/* 11. EXPANDABLE FAQ ACCORDION (VALIDITY, TIMELINES, SECURITY) */}
      <FaqSection />

      {/* 12. FINAL HIGH-CONVERTING WHATSAPP CTA */}
      <FinalCtaSection />
    </>
  );
}
