import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ShieldCheck, MessageSquare, FileCheck2, Truck, CheckCircle2, Lock } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const { settings } = useMarketplace();

  return (
    <section id="trust-section" className="py-14 sm:py-18 bg-[#0D0D0D] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>The Direct Ownership Standard</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
            Why Buy Directly from {settings.businessName}?
          </h2>
          <p className="text-xs sm:text-sm text-white/50 mt-1">
            Unlike multi-vendor peer-to-peer portals with unverified private sellers, we own, inspect, and legally guarantee every single listing on this platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {settings.trustPoints.map((tp, idx) => (
            <div
              key={idx}
              className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-xs hover:border-[#C5A059]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 flex items-center justify-center mb-4">
                  {idx === 0 && <ShieldCheck className="w-6 h-6" />}
                  {idx === 1 && <MessageSquare className="w-6 h-6" />}
                  {idx === 2 && <FileCheck2 className="w-6 h-6" />}
                  {idx === 3 && <Truck className="w-6 h-6" />}
                </div>

                <h3 className="font-serif font-medium text-base text-white mb-2">
                  {tp.title}
                </h3>

                <p className="text-xs text-white/50 leading-relaxed">
                  {tp.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1 text-[10px] font-semibold text-[#C5A059]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="uppercase tracking-wider">Showroom Direct Guarantee</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
