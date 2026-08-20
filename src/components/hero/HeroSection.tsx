import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { CategoryId } from '../../types';
import {
  Search,
  MapPin,
  Tag,
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
  ShieldCheck,
  Building2,
  Car,
  Smartphone,
  CheckCircle,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const {
    settings,
    categories,
    locations,
    navigateToSearch,
    navigateToCategory,
    setCurrentView,
  } = useMarketplace();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<CategoryId | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [priceTier, setPriceTier] = useState<string>('all');

  const popularTags = [
    { label: 'Toyota Land Cruiser', query: 'Land Cruiser', cat: 'motors' as CategoryId },
    { label: 'iPhone 16 Pro Max', query: 'iPhone 16', cat: 'electronics' as CategoryId },
    { label: 'DHA Luxury Villa', query: 'Villa', cat: 'property' as CategoryId },
    { label: 'Rolex Submariner', query: 'Rolex', cat: 'fashion-watches' as CategoryId },
    { label: 'MacBook Pro M3 Max', query: 'MacBook Pro', cat: 'electronics' as CategoryId },
    { label: '20kW Solar System', query: 'Solar', cat: 'commercial-services' as CategoryId },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToSearch(searchQuery.trim(), selectedCat, selectedCity);
  };

  return (
    <section id="hero-section" className="relative bg-[#0A0A0A] text-white pt-12 pb-18 sm:pt-16 sm:pb-24 overflow-hidden border-b border-white/5">
      
      {/* Decorative subtle background accents */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#C5A059] blur-[120px]"></div>
        <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-[#8E6C2D] blur-[140px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP BADGE */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90 text-xs font-semibold backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
            <span className="tracking-wide">Official Direct Storefront • 100% Inspected & Guaranteed</span>
          </div>
        </div>

        {/* HEADLINE & SUBHEAD */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight mb-4">
            Curated Excellence & <br className="hidden sm:block" />
            <span className="italic text-[#C5A059]">
              Direct Showroom Assets
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/60 font-light leading-relaxed max-w-2xl mx-auto">
            Explore authenticated luxury motors, prime estates, certified flagship electronics, and horology. Direct showroom warranty with zero intermediary fees.
          </p>
        </div>

        {/* DOMINANT SEARCH & FILTER BAR */}
        <div className="max-w-4xl mx-auto bg-[#161616] rounded-2xl p-3 sm:p-5 shadow-2xl border border-white/10 text-white">
          <form onSubmit={handleSearch} className="space-y-3 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-3 sm:items-center">
            
            {/* 1. Keyword search input */}
            <div className="sm:col-span-5 relative">
              <label htmlFor="hero-search-query-input" className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] pl-3 mb-1">
                Keyword / Model
              </label>
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-white/40 absolute left-3" />
                <input
                  id="hero-search-query-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Land Cruiser, iPhone 16, Villa..."
                  className="w-full pl-9 pr-3 py-2.5 text-sm font-medium text-white bg-[#0D0D0D] hover:bg-[#121212] focus:bg-[#000000] rounded-xl border border-white/10 focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-all placeholder:text-white/30"
                />
              </div>
            </div>

            {/* 2. Category selector */}
            <div className="sm:col-span-3">
              <label htmlFor="hero-category-select" className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] pl-2 mb-1">
                Department
              </label>
              <select
                id="hero-category-select"
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value as CategoryId | 'all')}
                className="w-full px-3 py-2.5 text-xs sm:text-sm font-semibold text-white/90 bg-[#0D0D0D] hover:bg-[#121212] focus:bg-[#000000] rounded-xl border border-white/10 focus:border-[#C5A059] focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#161616] text-white">All Departments</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-[#161616] text-white">
                    {cat.name} ({cat.listingCount})
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Location selector */}
            <div className="sm:col-span-2">
              <label htmlFor="hero-city-select" className="block text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] pl-2 mb-1">
                Showroom Hub
              </label>
              <select
                id="hero-city-select"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm font-semibold text-white/90 bg-[#0D0D0D] hover:bg-[#121212] focus:bg-[#000000] rounded-xl border border-white/10 focus:border-[#C5A059] focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#161616] text-white">All Hubs</option>
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.city} className="bg-[#161616] text-white">
                    {loc.city}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Action CTA */}
            <div className="sm:col-span-2 sm:pt-4">
              <button
                id="hero-search-submit-btn"
                type="submit"
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
              >
                <Search className="w-4 h-4 text-black" />
                <span>Search</span>
              </button>
            </div>
          </form>

          {/* QUICK POPULAR SUGGESTIONS */}
          <div className="mt-4 pt-3.5 border-t border-white/5 flex flex-wrap items-center gap-1.5 text-xs text-white/70">
            <span className="font-bold text-white/40 text-[10px] uppercase tracking-[0.2em] mr-1">
              Trending:
            </span>
            {popularTags.map((item, idx) => (
              <button
                key={idx}
                id={`hero-popular-tag-${idx}`}
                onClick={() => navigateToSearch(item.query, item.cat)}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-[#C5A059]/20 hover:text-[#C5A059] text-white/70 font-medium transition-colors cursor-pointer border border-white/5"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* QUICK STATS / TRUST BAR */}
        <div className="mt-10 max-w-3xl mx-auto grid grid-cols-3 gap-2 text-center text-white/50 text-xs">
          <div className="flex flex-col items-center">
            <span className="font-serif italic text-white font-medium text-lg sm:text-xl">100%</span>
            <span className="text-[10px] uppercase tracking-wider text-white/60">Verified Single-Owner</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10">
            <span className="font-serif italic text-[#C5A059] font-medium text-lg sm:text-xl">Direct</span>
            <span className="text-[10px] uppercase tracking-wider text-white/60">Zero Intermediary Fee</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif italic text-white font-medium text-lg sm:text-xl">24h</span>
            <span className="text-[10px] uppercase tracking-wider text-white/60">Concierge & Viewing</span>
          </div>
        </div>

      </div>
    </section>
  );
};
