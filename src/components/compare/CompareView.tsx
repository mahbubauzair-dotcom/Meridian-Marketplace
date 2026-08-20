import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatPrice } from '../../utils/formatters';
import {
  Scale,
  X,
  Plus,
  ArrowRight,
  ShieldCheck,
  Check,
  Minus,
  MessageSquare,
} from 'lucide-react';

export const CompareView: React.FC = () => {
  const {
    comparisonList,
    toggleComparison,
    clearComparison,
    setCurrentView,
    activeCurrency,
    settings,
    navigateToListing,
  } = useMarketplace();

  if (comparisonList.length === 0) {
    return (
      <div id="compare-empty-view" className="max-w-4xl mx-auto py-20 px-4 text-center text-[#E5E5E5]">
        <div className="w-16 h-16 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto mb-4 border border-[#C5A059]/30">
          <Scale className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-normal text-white mb-2">
          Your Comparison Matrix is Empty
        </h2>
        <p className="text-xs text-white/50 max-w-md mx-auto mb-6">
          Compare up to 4 vehicles, properties, or electronic pieces side by side to evaluate technical specifications, provenance, and pricing.
        </p>
        <button
          onClick={() => setCurrentView('browse')}
          className="px-6 py-3 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer"
        >
          Browse Verified Inventory
        </button>
      </div>
    );
  }

  // Collect all unique specification keys across comparing items
  const allSpecKeys: string[] = Array.from(
    new Set(comparisonList.flatMap((l) => Object.keys(l.specifications)))
  );

  return (
    <div id="compare-view" className="bg-[#0A0A0A] min-h-screen py-8 sm:py-12 text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
              <Scale className="w-3.5 h-3.5" />
              <span>Specification Matrix</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
              Compare Showroom Inventory ({comparisonList.length} items)
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('browse')}
              className="px-4 py-2 rounded-xl bg-[#161616] border border-white/10 text-white/80 font-bold text-xs hover:text-white hover:bg-white/5 transition-colors cursor-pointer uppercase tracking-wider"
            >
              Add More Items
            </button>
            <button
              onClick={clearComparison}
              className="px-4 py-2 rounded-xl text-rose-400 hover:text-rose-300 font-bold text-xs hover:bg-rose-500/10 transition-colors cursor-pointer uppercase tracking-wider"
            >
              Clear Table
            </button>
          </div>
        </div>

        {/* Comparison Table Container */}
        <div className="bg-[#161616] rounded-2xl border border-white/10 shadow-2xl overflow-x-auto">
          <table className="w-full min-w-[700px] text-left border-collapse">
            
            {/* Table Header with Product Cards */}
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-4 sm:p-6 w-48 bg-[#0D0D0D] text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] align-top">
                  Features & Details
                </th>
                {comparisonList.map((item) => (
                  <th key={item.id} className="p-4 sm:p-6 align-top min-w-[220px]">
                    <div className="relative group">
                      <button
                        onClick={() => toggleComparison(item)}
                        className="absolute -top-2 -right-2 p-1.5 rounded-full bg-black/60 hover:bg-rose-900/60 text-white/60 hover:text-rose-300 border border-white/10 transition-colors cursor-pointer"
                        title="Remove from comparison"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>

                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full h-32 object-cover rounded-xl mb-3 border border-white/10"
                      />

                      <span className="text-[10px] font-bold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-2 py-0.5 rounded uppercase tracking-wider">
                        {item.categoryId}
                      </span>

                      <h3
                        onClick={() => navigateToListing(item.slug)}
                        className="font-serif text-sm text-white hover:text-[#C5A059] transition-colors mt-1 line-clamp-2 cursor-pointer font-medium"
                      >
                        {item.title}
                      </h3>

                      <div className="font-serif text-base font-medium text-[#C5A059] mt-1.5">
                        {formatPrice(item.price, item.currency, item.priceType, activeCurrency, settings.currencyRates)}
                      </div>

                      <button
                        onClick={() => navigateToListing(item.slug)}
                        className="w-full mt-3 py-2 px-3 bg-[#C5A059] hover:bg-[#d4ae65] text-black rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        View Full Specs
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body: Key Rows */}
            <tbody className="divide-y divide-white/5 text-xs">
              
              {/* Row: Condition */}
              <tr>
                <td className="p-4 font-bold text-white/40 bg-[#0D0D0D]">Condition</td>
                {comparisonList.map((item) => (
                  <td key={item.id} className="p-4 font-medium text-white">
                    {item.condition}
                  </td>
                ))}
              </tr>

              {/* Row: Location */}
              <tr>
                <td className="p-4 font-bold text-white/40 bg-[#0D0D0D]">Showroom Location</td>
                {comparisonList.map((item) => (
                  <td key={item.id} className="p-4 text-white/70">
                    {item.location.city}, {item.location.area}
                  </td>
                ))}
              </tr>

              {/* Row: Viewing Allowed */}
              <tr>
                <td className="p-4 font-bold text-white/40 bg-[#0D0D0D]">In-Person Viewing</td>
                {comparisonList.map((item) => (
                  <td key={item.id} className="p-4">
                    {item.allowsViewing ? (
                      <span className="inline-flex items-center gap-1 text-[#C5A059] font-bold">
                        <Check className="w-3.5 h-3.5" /> Available
                      </span>
                    ) : (
                      <span className="text-white/40 font-medium">Direct Delivery Only</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Specs Rows */}
              {allSpecKeys.map((specKey) => (
                <tr key={specKey}>
                  <td className="p-4 font-bold text-white/40 bg-[#0D0D0D]">{specKey}</td>
                  {comparisonList.map((item) => (
                    <td key={item.id} className="p-4 font-medium text-white/90">
                      {item.specifications[specKey] ? String(item.specifications[specKey]) : <Minus className="w-3.5 h-3.5 text-white/20" />}
                    </td>
                  ))}
                </tr>
              ))}

              {/* Row: Verified Status */}
              <tr>
                <td className="p-4 font-bold text-white/40 bg-[#0D0D0D]">Verification & Provenance</td>
                {comparisonList.map((item) => (
                  <td key={item.id} className="p-4 text-[#C5A059] font-bold">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                      100% {settings.businessName} Verified
                    </span>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
