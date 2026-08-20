import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import {
  ShieldCheck,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const {
    settings,
    categories,
    locations,
    navigateToCategory,
    navigateToSearch,
    setCurrentView,
    setIsAdminMode,
  } = useMarketplace();

  return (
    <footer id="main-footer" className="bg-[#0A0A0A] text-[#E5E5E5] pt-16 pb-24 lg:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP SECTION: TRUST BANNER */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0 border border-[#C5A059]/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif italic font-medium text-white text-base mb-1">Direct Business Inventory</h4>
                <p className="text-xs text-white/50 leading-relaxed">
                  Every listed asset is directly owned, pre-inspected, and legally verified by {settings.businessName}. No random unverified third-party sellers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/5 text-[#C5A059] flex items-center justify-center shrink-0 border border-white/10">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif italic font-medium text-white text-base mb-1">Transparent Inspection</h4>
                <p className="text-xs text-white/50 leading-relaxed">
                  Complete paperwork, service history, and physical showroom inspection appointments available before purchase.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center shrink-0 border border-[#C5A059]/30">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif italic font-medium text-white text-base mb-1">Direct Concierge Support</h4>
                <p className="text-xs text-white/50 leading-relaxed">
                  Instant quotes, walkaround videos, and inquiries answered directly by our showroom sales managers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* COL 1 & 2: BRAND & CONTACT */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-[#C5A059] flex items-center justify-center text-[#0A0A0A] shadow-md">
                <ShieldCheck className="w-5 h-5 text-[#0A0A0A]" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif italic font-medium text-xl tracking-tight text-white">
                  {settings.businessName.split(' ')[0]}
                </span>
                <span className="font-sans font-light text-lg tracking-widest uppercase text-white/70">
                  {settings.businessName.split(' ').slice(1).join(' ')}
                </span>
              </div>
            </div>

            <p className="text-xs text-white/50 leading-relaxed max-w-sm">
              The premier destination for authenticated luxury motors, residential real estate, sealed flagship electronics, and commercial energy solutions.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-white/70">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{settings.address}, {settings.city}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#C5A059] transition-colors">
                  WhatsApp: {settings.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{settings.operatingHours}</span>
              </div>
            </div>
          </div>

          {/* COL 3: CATEGORIES */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-4">
              Departments
            </h4>
            <ul className="space-y-2.5 text-xs">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => navigateToCategory(cat.id)}
                    className="text-white/60 hover:text-[#C5A059] transition-colors flex items-center gap-1 group cursor-pointer"
                  >
                    <span>{cat.name}</span>
                    <span className="text-white/30 text-[10px]">({cat.listingCount})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4: LOCATIONS */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-4">
              Showroom Hubs
            </h4>
            <ul className="space-y-2.5 text-xs">
              {locations.map((loc) => (
                <li key={loc.id}>
                  <button
                    onClick={() => navigateToSearch('', 'all', loc.city)}
                    className="text-white/60 hover:text-[#C5A059] transition-colors flex items-center justify-between w-full group cursor-pointer text-left"
                  >
                    <span>{loc.city}, {loc.country}</span>
                    <span className="text-white/30 text-[10px]">({loc.listingCount})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 5: QUICK LINKS & ADMIN */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-4">
              Client Center
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setCurrentView('browse')} className="text-white/60 hover:text-[#C5A059] transition-colors cursor-pointer">
                  Search All Inventory
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('favorites')} className="text-white/60 hover:text-[#C5A059] transition-colors cursor-pointer">
                  My Saved Listings
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('compare')} className="text-white/60 hover:text-[#C5A059] transition-colors cursor-pointer">
                  Vehicle & Property Compare
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('about')} className="text-white/60 hover:text-[#C5A059] transition-colors cursor-pointer">
                  About Single-Seller Model
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('contact')} className="text-white/60 hover:text-[#C5A059] transition-colors cursor-pointer">
                  Book Showroom Inspection
                </button>
              </li>
              <li className="pt-2 border-t border-white/10">
                <button
                  id="footer-admin-portal-link"
                  onClick={() => {
                    setCurrentView('admin');
                    setIsAdminMode(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#C5A059] hover:text-[#e0bb73] font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Showroom Admin Portal</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {settings.businessName}. All verified listings and original imagery protected.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#C5A059]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
              Single-Business Verified Platform
            </span>
            <span>•</span>
            <button onClick={() => setCurrentView('about')} className="hover:text-white cursor-pointer">
              Privacy & Warranty Terms
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
