import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ListingCard } from './ListingCard';
import { Sparkles, ArrowRight } from 'lucide-react';

export const FeaturedListings: React.FC = () => {
  const { listings, setCurrentView, setFilterState } = useMarketplace();

  const featured = listings.filter((l) => l.isFeatured && l.status !== 'draft');

  const handleExploreAllFeatured = () => {
    setFilterState((prev) => ({
      ...prev,
      onlyFeatured: true,
      categoryId: 'all',
    }));
    setCurrentView('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (featured.length === 0) return null;

  return (
    <section id="featured-listings-section" className="py-14 sm:py-18 bg-[#0A0A0A] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handpicked Highlights</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
              Featured Showroom Assets
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-1 max-w-xl">
              Prime selection of certified pre-owned vehicles, luxury villas, flagship technology, and collector watches.
            </p>
          </div>

          <button
            id="view-all-featured-btn"
            onClick={handleExploreAllFeatured}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#e0bb73] transition-colors cursor-pointer group"
          >
            <span>Explore All Featured ({featured.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* LISTINGS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.slice(0, 8).map((listing) => (
            <ListingCard key={listing.id} listing={listing} layout="grid" />
          ))}
        </div>

      </div>
    </section>
  );
};
