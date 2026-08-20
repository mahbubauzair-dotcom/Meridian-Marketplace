import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ListingCard } from './ListingCard';
import { Clock, ArrowRight } from 'lucide-react';

export const LatestListings: React.FC = () => {
  const { listings, setCurrentView, setFilterState } = useMarketplace();

  // Sort by datePosted newest first
  const latest = [...listings]
    .filter((l) => l.status !== 'draft')
    .sort((a, b) => new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime());

  const handleExploreAll = () => {
    setFilterState((prev) => ({
      ...prev,
      sortBy: 'newest',
      categoryId: 'all',
      searchQuery: '',
    }));
    setCurrentView('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="latest-listings-section" className="py-14 sm:py-18 bg-[#0D0D0D] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Fresh Arrivals</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
              Latest Showroom Inventory
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-1 max-w-xl">
              Recently received inventory ready for direct inspection and immediate delivery.
            </p>
          </div>

          <button
            id="view-all-latest-btn"
            onClick={handleExploreAll}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#e0bb73] transition-colors cursor-pointer group"
          >
            <span>View Full Catalog ({latest.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* LISTINGS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latest.slice(0, 8).map((listing) => (
            <ListingCard key={listing.id} listing={listing} layout="grid" />
          ))}
        </div>

      </div>
    </section>
  );
};
