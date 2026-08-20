import React from 'react';
import { Listing } from '../../types';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatPrice, formatRelativeDate, generateWhatsAppLink } from '../../utils/formatters';
import {
  Heart,
  Eye,
  Scale,
  MapPin,
  Clock,
  ShieldCheck,
  Calendar,
  MessageSquare,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  layout?: 'grid' | 'list';
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, layout = 'grid' }) => {
  const {
    activeCurrency,
    settings,
    isFavorite,
    toggleFavorite,
    isInComparison,
    toggleComparison,
    navigateToListing,
    setQuickViewListing,
    setInquiryTargetListing,
    setInquiryModalOpen,
    setInquiryTypeDefault,
  } = useMarketplace();

  const favorite = isFavorite(listing.id);
  const inComparison = isInComparison(listing.id);

  const handleCardClick = () => {
    navigateToListing(listing.slug);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewListing(listing);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(listing.id);
  };

  const handleToggleComparison = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleComparison(listing);
  };

  const handleDirectWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const priceFormatted = formatPrice(
      listing.price,
      listing.currency,
      listing.priceType,
      activeCurrency,
      settings.currencyRates
    );
    const link = generateWhatsAppLink(
      settings.whatsapp,
      listing.title,
      listing.sku,
      priceFormatted
    );
    window.open(link, '_blank');
  };

  const handleDirectInquiry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInquiryTargetListing(listing);
    setInquiryTypeDefault('general');
    setInquiryModalOpen(true);
  };

  const priceText = formatPrice(
    listing.price,
    listing.currency,
    listing.priceType,
    activeCurrency,
    settings.currencyRates
  );

  const isSold = listing.status === 'sold';
  const isNew = new Date().getTime() - new Date(listing.datePosted).getTime() < 7 * 24 * 60 * 60 * 1000;

  // Extract 2 key highlight specifications for badge pills
  const keySpecs = Object.entries(listing.specifications).slice(0, 3);

  if (layout === 'list') {
    return (
      <div
        id={`listing-card-list-${listing.id}`}
        onClick={handleCardClick}
        className="group bg-[#161616] rounded-2xl p-4 border border-white/10 hover:border-[#C5A059]/40 hover:bg-[#191919] transition-all duration-200 flex flex-col sm:flex-row gap-5 cursor-pointer relative overflow-hidden text-[#E5E5E5]"
      >
        {/* Image thumbnail */}
        <div className="relative w-full sm:w-64 h-52 sm:h-auto rounded-xl overflow-hidden bg-[#0D0D0D] shrink-0">
          <img
            src={listing.images[0]}
            alt={listing.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Top badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {isSold ? (
              <span className="bg-rose-900/90 text-rose-200 font-bold text-[9px] uppercase px-2.5 py-0.5 rounded-sm border border-rose-500/30">
                SOLD
              </span>
            ) : listing.isFeatured ? (
              <span className="bg-[#C5A059] text-black font-bold text-[9px] uppercase px-2.5 py-0.5 rounded-sm flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3 text-black" />
                Featured
              </span>
            ) : isNew ? (
              <span className="bg-white/10 backdrop-blur-md text-white font-bold text-[9px] uppercase px-2.5 py-0.5 rounded-sm border border-white/20">
                NEW IN STOCK
              </span>
            ) : null}
          </div>

          {/* Quick action floating buttons */}
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1 z-10">
            <button
              onClick={handleToggleFavorite}
              aria-label={favorite ? 'Remove from saved' : 'Save to favorites'}
              className={`p-2 rounded-lg backdrop-blur-md transition-colors cursor-pointer ${
                favorite
                  ? 'bg-red-600 text-white'
                  : 'bg-black/60 hover:bg-black/80 text-white border border-white/10'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between py-1">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  {listing.categoryId.replace('-', ' ')}
                </span>
                <span className="text-[10px] font-medium text-white/60 bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                  {listing.condition}
                </span>
              </div>
              <span className="text-[11px] text-white/40 font-mono">
                #{listing.sku}
              </span>
            </div>

            <h3 className="font-serif text-base sm:text-lg font-medium text-white group-hover:text-[#C5A059] transition-colors line-clamp-1 mb-2">
              {listing.title}
            </h3>

            <p className="text-xs text-white/50 line-clamp-2 mb-3">
              {listing.description}
            </p>

            {/* Spec chips */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {keySpecs.map(([k, v]) => (
                <span key={k} className="text-[10px] bg-white/5 text-white/70 border border-white/5 px-2 py-0.5 rounded">
                  <strong className="font-medium text-white/90">{k}:</strong> {String(v)}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Bar: Price & Action */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-lg sm:text-xl font-serif font-semibold text-[#C5A059] tracking-tight">
                {priceText}
              </div>
              <div className="flex items-center gap-2 text-xs text-white/40 mt-0.5">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                  {listing.location.city}, {listing.location.area}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-white/40" />
                  {formatRelativeDate(listing.datePosted)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleComparison}
                title="Compare listing"
                className={`p-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-1.5 ${
                  inComparison
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]/40'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                <Scale className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="hidden sm:inline">{inComparison ? 'Comparing' : 'Compare'}</span>
              </button>

              <button
                onClick={handleDirectWhatsApp}
                title="Direct WhatsApp"
                className="p-2 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-400 border border-emerald-500/20 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={handleCardClick}
                className="px-3.5 py-2 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // DEFAULT GRID LAYOUT
  return (
    <div
      id={`listing-card-grid-${listing.id}`}
      onClick={handleCardClick}
      className="group bg-[#161616] rounded-2xl border border-white/10 hover:border-[#C5A059]/40 hover:bg-[#191919] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer relative text-[#E5E5E5]"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D]">
        <img
          src={listing.images[0]}
          alt={listing.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Status badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {isSold ? (
            <span className="bg-rose-900/90 text-rose-200 font-bold text-[9px] uppercase px-2.5 py-1 rounded-sm border border-rose-500/30">
              SOLD
            </span>
          ) : listing.isFeatured ? (
            <span className="bg-[#C5A059] text-black font-black text-[9px] uppercase px-2.5 py-1 rounded-sm shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-black" />
              Featured
            </span>
          ) : isNew ? (
            <span className="bg-white/10 backdrop-blur-md text-white font-bold text-[9px] uppercase px-2.5 py-1 rounded-sm border border-white/20">
              NEW
            </span>
          ) : null}
        </div>

        {/* Floating Top-Right Action Buttons */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          {/* Quick view button */}
          <button
            onClick={handleQuickView}
            title="Quick view"
            aria-label="Quick view listing"
            className="p-2 rounded-lg bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>

          {/* Favorite heart */}
          <button
            onClick={handleToggleFavorite}
            aria-label={favorite ? 'Remove from saved' : 'Save to favorites'}
            className={`p-2 rounded-lg backdrop-blur-md transition-colors cursor-pointer ${
              favorite
                ? 'bg-red-600 text-white'
                : 'bg-black/60 hover:bg-black/90 text-white border border-white/10'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Verification Pill Overlay */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="inline-flex items-center gap-1 bg-[#0A0A0A]/90 backdrop-blur-md text-white/90 text-[9px] font-semibold px-2.5 py-0.5 rounded border border-white/10">
            <ShieldCheck className="w-3 h-3 text-[#C5A059]" />
            <span>Store Guaranteed</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Condition Row */}
          <div className="flex items-center justify-between gap-2 mb-2 text-xs">
            <span className="font-bold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/20 px-2 py-0.5 rounded uppercase tracking-wider text-[9px]">
              {listing.categoryId.replace('-', ' ')}
            </span>
            <span className="text-white/50 font-medium text-[10px]">
              {listing.condition}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-serif font-medium text-white text-base leading-snug group-hover:text-[#C5A059] transition-colors line-clamp-2 mb-2">
            {listing.title}
          </h3>

          {/* Key Specs tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {keySpecs.slice(0, 2).map(([k, v]) => (
              <span key={k} className="text-[10px] bg-white/5 text-white/70 border border-white/5 px-2 py-0.5 rounded">
                <strong className="text-white/90">{k}:</strong> {String(v)}
              </span>
            ))}
          </div>
        </div>

        {/* Location & Time */}
        <div className="text-xs text-white/40 flex items-center justify-between mb-3 pt-2 border-t border-white/5">
          <span className="flex items-center gap-1 truncate max-w-[150px]">
            <MapPin className="w-3 h-3 text-[#C5A059] shrink-0" />
            <span className="truncate">{listing.location.city}, {listing.location.area}</span>
          </span>
          <span className="text-[10px] text-white/30 shrink-0">
            {formatRelativeDate(listing.datePosted)}
          </span>
        </div>

        {/* Bottom Price & Action Footer */}
        <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
          <div>
            <div className="text-lg font-serif font-semibold text-[#C5A059] tracking-tight leading-none">
              {priceText}
            </div>
            <div className="text-[10px] font-mono text-white/30 mt-1">
              SKU: {listing.sku}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleToggleComparison}
              title={inComparison ? 'Remove from compare' : 'Add to compare'}
              className={`p-2 rounded-xl text-xs border transition-colors cursor-pointer ${
                inComparison
                  ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]/40'
                  : 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10'
              }`}
            >
              <Scale className="w-3.5 h-3.5 text-[#C5A059]" />
            </button>

            <button
              onClick={handleDirectWhatsApp}
              title="Chat on WhatsApp"
              className="p-2 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-400 border border-emerald-500/20 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
