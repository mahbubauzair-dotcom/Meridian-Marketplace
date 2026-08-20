import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ListingCard } from '../listings/ListingCard';
import { History, Trash2 } from 'lucide-react';

export const RecentlyViewedSection: React.FC = () => {
  const { recentlyViewed } = useMarketplace();

  if (recentlyViewed.length === 0) return null;

  return (
    <section id="recently-viewed-section" className="py-12 bg-[#0A0A0A] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059]">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-medium text-white tracking-tight">
                Recently Viewed Assets
              </h2>
              <p className="text-xs text-white/40">
                Continue browsing your recent inspection items.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentlyViewed.slice(0, 4).map((listing) => (
            <ListingCard key={listing.id} listing={listing} layout="grid" />
          ))}
        </div>

      </div>
    </section>
  );
};
