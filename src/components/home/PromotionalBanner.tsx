import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ShieldCheck, PhoneCall, MessageSquare, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const PromotionalBanner: React.FC = () => {
  const { setInquiryModalOpen, setInquiryTypeDefault, setInquiryTargetListing, settings } = useMarketplace();

  const handleRequestInventory = () => {
    setInquiryTargetListing(null);
    setInquiryTypeDefault('general');
    setInquiryModalOpen(true);
  };

  return (
    <section id="promo-banner-section" className="py-12 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden bg-[#141414] p-8 sm:p-12 text-white border border-[#C5A059]/30 shadow-2xl">
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.2em] mb-4 border border-[#C5A059]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bespoke Concierge & Showroom Procurement</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight mb-4 text-white">
              Looking for a Specific Model or Luxury Estate?
            </h2>

            <p className="text-xs sm:text-sm text-white/60 mb-6 leading-relaxed">
              If your desired spec is not currently listed in our live catalog, our direct procurement division will source, inspect, clear title, and deliver it with our full showroom warranty.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                id="promo-procurement-inquiry-btn"
                onClick={handleRequestInventory}
                className="px-5 py-3 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-widest shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Request Custom Procurement</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>

              <a
                href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, '')}?text=${encodeURIComponent('Hello Meridian Showroom, I would like to request a bespoke inventory sourcing inquiry.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 font-bold text-xs uppercase tracking-wider border border-white/10 transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Decorative background badge */}
          <div className="hidden lg:block absolute -right-8 -bottom-10 opacity-5 text-[#C5A059] pointer-events-none">
            <ShieldCheck className="w-80 h-80" />
          </div>

        </div>
      </div>
    </section>
  );
};
