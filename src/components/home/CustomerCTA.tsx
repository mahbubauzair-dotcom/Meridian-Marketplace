import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { Phone, MessageSquare, ShieldCheck, ArrowRight, Calendar } from 'lucide-react';

export const CustomerCTA: React.FC = () => {
  const { settings, setInquiryModalOpen, setInquiryTypeDefault, setInquiryTargetListing } = useMarketplace();

  const handleBookViewing = () => {
    setInquiryTargetListing(null);
    setInquiryTypeDefault('schedule_viewing');
    setInquiryModalOpen(true);
  };

  return (
    <section id="customer-cta-section" className="py-14 sm:py-18 bg-[#0D0D0D] text-white relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-4 border border-[#C5A059]/20">
            Personalized Showroom Concierge
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight mb-4 text-white">
            Prefer a Private Viewing or Test Drive?
          </h2>

          <p className="text-xs sm:text-sm text-white/60 mb-8 leading-relaxed max-w-xl mx-auto">
            Schedule an appointment with our senior consultants at our executive showroom or request a live high-definition video walkthrough of any asset.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              id="cta-schedule-viewing-btn"
              onClick={handleBookViewing}
              className="px-6 py-3.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-widest shadow-lg transition-all cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-black" />
              <span>Book Showroom Appointment</span>
            </button>

            <a
              id="cta-whatsapp-btn"
              href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#C5A059]" />
              <span>Direct Concierge WhatsApp</span>
            </a>
          </div>

          <p className="text-[11px] text-white/40 mt-6">
            Open {settings.operatingHours} • Executive Tower 4, Blue Area
          </p>
        </div>
      </div>
    </section>
  );
};
