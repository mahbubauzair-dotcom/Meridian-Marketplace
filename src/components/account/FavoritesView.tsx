import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ListingCard } from '../listings/ListingCard';
import { Heart, Trash2, ArrowRight } from 'lucide-react';

export const FavoritesView: React.FC = () => {
  const { listings, favorites, clearFavorites, setCurrentView } = useMarketplace();

  const favoriteListings = listings.filter((l) => favorites.includes(l.id));

  return (
    <div id="favorites-view" className="bg-[#0A0A0A] min-h-screen py-8 sm:py-12 text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
              <Heart className="w-3.5 h-3.5 fill-[#C5A059]" />
              <span>Saved Shortlist</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
              My Saved Showroom Listings ({favoriteListings.length})
            </h1>
          </div>

          {favoriteListings.length > 0 && (
            <button
              onClick={clearFavorites}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:text-rose-300 bg-[#161616] px-3 py-2 rounded-xl border border-white/10 shadow-sm cursor-pointer uppercase tracking-wider"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All Saved</span>
            </button>
          )}
        </div>

        {/* Favorite Listings Grid or Empty State */}
        {favoriteListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favoriteListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} layout="grid" />
            ))}
          </div>
        ) : (
          <div className="bg-[#161616] rounded-2xl p-12 text-center border border-white/10 shadow-2xl max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto mb-4 border border-[#C5A059]/30">
              <Heart className="w-8 h-8 fill-[#C5A059]" />
            </div>
            <h3 className="font-serif text-xl font-normal text-white mb-2">
              No saved items in your shortlist
            </h3>
            <p className="text-xs text-white/50 mb-6 leading-relaxed">
              Click the bookmark icon on any showroom asset to curate your personal collection for quick review and direct inquiry.
            </p>
            <button
              onClick={() => setCurrentView('browse')}
              className="px-6 py-3 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore Showroom Inventory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
