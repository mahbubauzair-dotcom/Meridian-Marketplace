import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import {
  Car,
  Building2,
  Smartphone,
  Sofa,
  Watch,
  Zap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { CategoryId } from '../../types';

export const CategoryGrid: React.FC = () => {
  const { categories, navigateToCategory, setCurrentView } = useMarketplace();

  const getCategoryIcon = (id: CategoryId) => {
    switch (id) {
      case 'motors':
        return <Car className="w-5 h-5 text-[#C5A059]" />;
      case 'property':
        return <Building2 className="w-5 h-5 text-[#C5A059]" />;
      case 'electronics':
        return <Smartphone className="w-5 h-5 text-[#C5A059]" />;
      case 'home-furniture':
        return <Sofa className="w-5 h-5 text-[#C5A059]" />;
      case 'fashion-watches':
        return <Watch className="w-5 h-5 text-[#C5A059]" />;
      case 'commercial-services':
        return <Zap className="w-5 h-5 text-[#C5A059]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#C5A059]" />;
    }
  };

  return (
    <section id="categories-section" className="py-14 sm:py-18 bg-[#0A0A0A] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
              <span>Showroom Departments</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
              Curated Collections
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-1 max-w-xl">
              All categories are vetted, stocked, and managed directly by our showroom specialists.
            </p>
          </div>

          <button
            id="view-all-inventory-btn"
            onClick={() => setCurrentView('browse')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#e0bb73] transition-colors cursor-pointer group"
          >
            <span>View All Assets</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* CATEGORIES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              id={`cat-card-${cat.id}`}
              onClick={() => navigateToCategory(cat.id)}
              className="group relative bg-[#161616] rounded-2xl p-5 border border-white/10 hover:border-[#C5A059]/50 hover:bg-[#1A1A1A] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
            >
              {/* Category Card Top */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-11 h-11 rounded-xl bg-[#C5A059]/10 group-hover:bg-[#C5A059]/20 flex items-center justify-center transition-colors border border-[#C5A059]/20">
                    {getCategoryIcon(cat.id)}
                  </div>
                  <span className="text-[11px] font-bold text-white/60 bg-white/5 group-hover:bg-[#C5A059]/20 group-hover:text-[#C5A059] px-3 py-1 rounded-full transition-colors">
                    {cat.listingCount} Available
                  </span>
                </div>

                <h3 className="font-serif text-lg font-medium text-white group-hover:text-[#C5A059] transition-colors mb-1.5 flex items-center gap-1">
                  <span>{cat.name}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#C5A059]" />
                </h3>

                <p className="text-xs text-white/50 leading-relaxed line-clamp-2 mb-4">
                  {cat.description}
                </p>
              </div>

              {/* Subcategories quick chips */}
              <div className="pt-3 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {cat.subcategories.slice(0, 3).map((sub) => (
                    <button
                      key={sub.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateToCategory(cat.id, sub.id);
                      }}
                      className="text-[10px] font-semibold bg-white/5 hover:bg-[#C5A059] hover:text-black text-white/70 px-2.5 py-1 rounded-lg transition-colors cursor-pointer border border-white/5"
                    >
                      {sub.name}
                    </button>
                  ))}
                  {cat.subcategories.length > 3 && (
                    <span className="text-[10px] font-semibold text-white/30 self-center pl-1">
                      +{cat.subcategories.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom decorative bar */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
