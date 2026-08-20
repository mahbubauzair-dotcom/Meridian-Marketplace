import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { MapPin, ArrowRight } from 'lucide-react';

export const BrowseByLocation: React.FC = () => {
  const { locations, navigateToSearch } = useMarketplace();

  return (
    <section id="location-browse-section" className="py-14 sm:py-18 bg-[#0A0A0A] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Showroom Presence</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
            Browse by City & Showroom Hub
          </h2>
          <p className="text-xs sm:text-sm text-white/50 mt-1">
            Visit our regional verification offices or filter listings based on your location.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {locations.map((loc) => (
            <div
              key={loc.id}
              id={`loc-card-${loc.id}`}
              onClick={() => navigateToSearch('', 'all', loc.city)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#161616] border border-white/10 cursor-pointer shadow-sm hover:border-[#C5A059]/50 transition-all"
            >
              <img
                src={loc.image}
                alt={`${loc.city}, ${loc.country}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

              <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                <div className="flex justify-end">
                  <span className="text-[9px] font-bold bg-black/60 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-full text-white/80">
                    {loc.listingCount} items
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-base sm:text-lg font-medium text-white group-hover:text-[#C5A059] transition-colors flex items-center gap-1">
                    <span>{loc.city}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#C5A059]" />
                  </h3>
                  <p className="text-[10px] text-white/50">
                    {loc.region}, {loc.country}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
