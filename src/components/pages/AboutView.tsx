import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ShieldCheck, CheckCircle2, Award, Clock, MapPin, Phone, MessageSquare, Sparkles } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { settings, setCurrentView, setInquiryModalOpen, setInquiryTypeDefault } = useMarketplace();

  return (
    <div id="about-page-view" className="bg-[#0A0A0A] min-h-screen py-12 sm:py-16 text-[#E5E5E5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* HERO */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>The Single-Seller Standard</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
            About {settings.businessName}
          </h1>
          <p className="text-sm text-white/60 mt-4 leading-relaxed">
            {settings.tagline}. We are an exclusive single-business showroom, presenting curated luxury motors, prime real estate, verified electronics, and collector timepieces.
          </p>
        </div>

        {/* MISSION & COMPARISON CARD */}
        <div className="bg-[#161616] rounded-2xl p-8 sm:p-10 border border-white/10 shadow-2xl space-y-6">
          <h2 className="font-serif text-2xl font-normal text-white">
            Why We Are Not a Multi-Vendor Portal
          </h2>
          <p className="text-xs text-white/60 leading-relaxed">
            Open classified platforms are plagued by fake private listings, ambiguous ownership, bait-and-switch pricing, and zero post-transaction accountability. At <strong className="text-[#C5A059]">{settings.businessName}</strong>, we eliminated third-party vendors entirely.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="font-serif font-medium text-sm text-white">Direct Showroom Ownership</h3>
              <p className="text-xs text-white/50 leading-relaxed">
                Every vehicle, property, and device listed is either physically in our inventory or exclusively represented with verified provenance.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="font-serif font-medium text-sm text-white">150-Point Technical Audit</h3>
              <p className="text-xs text-white/50 leading-relaxed">
                Our in-house master appraisers and technical specialists rigorously inspect mechanical and cosmetic integrity prior to curation.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="font-serif font-medium text-sm text-white">Legal Title Guarantee</h3>
              <p className="text-xs text-white/50 leading-relaxed">
                We handle title transfers, customs clearance authentication, and provide written warranties with complete transparency.
              </p>
            </div>
          </div>
        </div>

        {/* TRUST PILLARS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {settings.trustPoints.map((tp, idx) => (
            <div key={idx} className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-medium text-base text-white mb-1">{tp.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{tp.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* SHOWROOM DETAILS */}
        <div className="bg-[#161616] text-white rounded-2xl p-8 sm:p-10 border border-[#C5A059]/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em]">
              Visit Our Executive Showroom
            </span>
            <h2 className="font-serif text-2xl font-normal text-white">
              {settings.address}
            </h2>
            <p className="text-xs text-white/50">
              Open {settings.operatingHours} • Private valet parking available
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setInquiryTypeDefault('schedule_viewing');
                setInquiryModalOpen(true);
              }}
              className="px-5 py-3 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer"
            >
              Book Viewing Appointment
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
