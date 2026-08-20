import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatPrice, formatRelativeDate, generateWhatsAppLink } from '../../utils/formatters';
import {
  X,
  Heart,
  Scale,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewListing,
    setQuickViewListing,
    navigateToListing,
    activeCurrency,
    settings,
    isFavorite,
    toggleFavorite,
    isInComparison,
    toggleComparison,
    setInquiryTargetListing,
    setInquiryModalOpen,
    setInquiryTypeDefault,
  } = useMarketplace();

  if (!quickViewListing) return null;

  const favorite = isFavorite(quickViewListing.id);
  const inComparison = isInComparison(quickViewListing.id);

  const priceText = formatPrice(
    quickViewListing.price,
    quickViewListing.currency,
    quickViewListing.priceType,
    activeCurrency,
    settings.currencyRates
  );

  const handleWhatsApp = () => {
    const link = generateWhatsAppLink(
      settings.whatsapp,
      quickViewListing.title,
      quickViewListing.sku,
      priceText
    );
    window.open(link, '_blank');
  };

  const handleOpenFull = () => {
    navigateToListing(quickViewListing.slug);
    setQuickViewListing(null);
  };

  const handleInquire = () => {
    setInquiryTargetListing(quickViewListing);
    setInquiryTypeDefault('general');
    setInquiryModalOpen(true);
    setQuickViewListing(null);
  };

  return (
    <div id="quick-view-modal-backdrop" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-150 text-[#E5E5E5]">
      
      <div id="quick-view-modal-content" className="relative w-full max-w-3xl bg-[#161616] rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={() => setQuickViewListing(null)}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white shadow-md backdrop-blur-md transition-colors cursor-pointer border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image Box */}
        <div className="md:w-1/2 relative bg-[#0D0D0D] aspect-[4/3] md:aspect-auto">
          <img
            src={quickViewListing.images[0]}
            alt={quickViewListing.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3">
            <span className="inline-flex items-center gap-1 bg-black/80 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-md border border-white/10">
              <ShieldCheck className="w-3 h-3 text-[#C5A059]" />
              <span>Direct Showroom Stock</span>
            </span>
          </div>
        </div>

        {/* Right: Info */}
        <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-2 py-0.5 rounded uppercase tracking-wider">
                {quickViewListing.categoryId.replace('-', ' ')}
              </span>
              <span className="text-[11px] font-mono text-white/40">
                #{quickViewListing.sku}
              </span>
            </div>

            <h2 className="font-serif text-lg font-normal text-white leading-snug mb-2">
              {quickViewListing.title}
            </h2>

            <div className="font-serif text-xl font-medium text-[#C5A059] tracking-tight mb-3">
              {priceText}
            </div>

            <p className="text-xs text-white/60 line-clamp-3 mb-4 leading-relaxed">
              {quickViewListing.description}
            </p>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {Object.entries(quickViewListing.specifications).slice(0, 4).map(([k, v]) => (
                <div key={k} className="bg-[#0D0D0D] p-2 rounded-xl text-[11px] border border-white/5">
                  <span className="text-white/40 font-bold block text-[9px] uppercase tracking-wider">{k}</span>
                  <span className="font-medium text-white truncate block">{String(v)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-2 pt-3 border-t border-white/10">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleWhatsApp}
                className="py-2.5 px-3 bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-black" />
                <span>WhatsApp</span>
              </button>
              <button
                onClick={handleInquire}
                className="py-2.5 px-3 bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Inquire</span>
              </button>
            </div>

            <button
              onClick={handleOpenFull}
              className="w-full py-2 px-3 text-center text-xs font-bold text-[#C5A059] hover:text-[#d4ae65] flex items-center justify-center gap-1 cursor-pointer uppercase tracking-wider"
            >
              <span>Open Full Listing Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
