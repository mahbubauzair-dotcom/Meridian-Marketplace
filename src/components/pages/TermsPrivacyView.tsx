import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ShieldCheck, FileText, Lock, CheckCircle2 } from 'lucide-react';

export const TermsPrivacyView: React.FC = () => {
  const { settings } = useMarketplace();

  return (
    <div id="terms-privacy-view" className="bg-[#0A0A0A] min-h-screen py-12 sm:py-16 text-[#E5E5E5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Legal & Policy</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
            Terms of Service & Inspection Disclosure
          </h1>
          <p className="text-xs text-white/50 mt-2">
            Official operational policies of {settings.businessName}
          </p>
        </div>

        <div className="bg-[#161616] rounded-2xl p-8 sm:p-10 border border-white/10 shadow-2xl space-y-8 text-xs text-white/70 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="font-serif text-base font-medium text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#C5A059]" />
              <span>1. Single-Seller Storefront Model</span>
            </h2>
            <p>
              This marketplace is exclusively operated by <strong className="text-white">{settings.businessName}</strong>. Unlike third-party vendor platforms, all items displayed in our inventory are owned, certified, inspected, and fulfilled directly by our registered enterprise. No third-party seller registrations or peer-to-peer unauthorized listings are allowed on this system.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-base font-medium text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
              <span>2. 150-Point Technical Inspection Disclosure</span>
            </h2>
            <p>
              Every motorized vehicle, property, and collector electronic device undergoes our physical verification checklist prior to publication. Mileage, chassis numbers, battery health, and title documents are validated. Prospective buyers are welcome and encouraged to book an on-site viewing and test drive at our showroom before final invoice execution.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-base font-medium text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#C5A059]" />
              <span>3. Customer Privacy Policy</span>
            </h2>
            <p>
              When you submit inquiries, test drive requests, or create a customer profile, your contact credentials (phone, email, name) are exclusively transmitted to {settings.businessName}'s authorized sales personnel. We never sell, rent, or lease your private contact information to third-party advertisers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-base font-medium text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>4. Currency & Pricing Transparency</span>
            </h2>
            <p>
              Showroom prices are listed in official base currency ({settings.currency}) and can be viewed in foreign conversion equivalents for international buyers. Final purchase contracts and tax invoices will be executed in accordance with national trade regulations.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
};
