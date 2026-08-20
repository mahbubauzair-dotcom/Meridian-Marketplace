import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ListingCard } from './ListingCard';
import { formatPrice, formatRelativeDate, generateWhatsAppLink, generateCallLink } from '../../utils/formatters';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Scale,
  Share2,
  Phone,
  MessageSquare,
  Calendar,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
  Sparkles,
  Maximize2,
  X,
  FileCheck,
  Building,
  Info,
  ExternalLink,
} from 'lucide-react';

export const ListingDetailView: React.FC = () => {
  const {
    activeListing,
    listings,
    settings,
    activeCurrency,
    isFavorite,
    toggleFavorite,
    isInComparison,
    toggleComparison,
    setCurrentView,
    setInquiryModalOpen,
    setInquiryTargetListing,
    setInquiryTypeDefault,
    setShareModalListing,
  } = useMarketplace();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [fullscreenGalleryOpen, setFullscreenGalleryOpen] = useState(false);

  if (!activeListing) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center text-white">
        <h2 className="font-serif text-2xl font-normal text-white mb-2">Showroom Asset Not Found</h2>
        <p className="text-xs text-white/50 mb-6">The requested showroom listing may have been moved, sold, or archived.</p>
        <button
          onClick={() => setCurrentView('browse')}
          className="px-5 py-2.5 rounded-xl bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          Browse All Assets
        </button>
      </div>
    );
  }

  const favorite = isFavorite(activeListing.id);
  const inComparison = isInComparison(activeListing.id);

  const priceText = formatPrice(
    activeListing.price,
    activeListing.currency,
    activeListing.priceType,
    activeCurrency,
    settings.currencyRates
  );

  const handleWhatsApp = () => {
    const link = generateWhatsAppLink(
      settings.whatsapp,
      activeListing.title,
      activeListing.sku,
      priceText
    );
    window.open(link, '_blank');
  };

  const handleSendInquiry = () => {
    setInquiryTargetListing(activeListing);
    setInquiryTypeDefault('general');
    setInquiryModalOpen(true);
  };

  const handleRequestViewing = () => {
    setInquiryTargetListing(activeListing);
    setInquiryTypeDefault('schedule_viewing');
    setInquiryModalOpen(true);
  };

  const handleShare = () => {
    setShareModalListing(activeListing);
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % activeListing.images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + activeListing.images.length) % activeListing.images.length);
  };

  // Related listings: same category, excluding current
  const relatedListings = listings
    .filter((l) => l.categoryId === activeListing.categoryId && l.id !== activeListing.id && l.status !== 'draft')
    .slice(0, 4);

  return (
    <div id="listing-detail-view" className="bg-[#0A0A0A] min-h-screen py-6 sm:py-10 pb-28 lg:pb-16 text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* BREADCRUMBS & TOP BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            id="detail-back-btn"
            onClick={() => setCurrentView('browse')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white/70 hover:text-white transition-colors cursor-pointer bg-[#161616] px-3 py-1.5 rounded-xl border border-white/10 shadow-sm"
          >
            <ChevronLeft className="w-4 h-4 text-[#C5A059]" />
            <span>Back to Inventory</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleComparison(activeListing)}
              className={`p-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-1.5 ${
                inComparison
                  ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]/40'
                  : 'bg-[#161616] text-white/70 border-white/10 hover:text-white hover:bg-white/5'
              }`}
            >
              <Scale className="w-4 h-4 text-[#C5A059]" />
              <span>{inComparison ? 'In Comparison' : 'Compare'}</span>
            </button>

            <button
              onClick={() => toggleFavorite(activeListing.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
                favorite
                  ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]/40'
                  : 'bg-[#161616] text-white/70 border-white/10 hover:text-white hover:bg-white/5'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-[#C5A059] text-[#C5A059]' : ''}`} />
              <span>{favorite ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-[#161616] border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            >
              <Share2 className="w-4 h-4 text-[#C5A059]" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* MAIN PRODUCT GRID (LEFT: GALLERY, RIGHT: DETAILS & ACTIONS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          
          {/* LEFT 7 COLS: IMAGE GALLERY */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Primary Image Viewer */}
            <div className="relative rounded-2xl overflow-hidden bg-[#161616] aspect-[4/3] shadow-2xl border border-white/10 group">
              <img
                src={activeListing.images[activeImageIndex] || activeListing.images[0]}
                alt={activeListing.title}
                className="w-full h-full object-cover"
              />

              {/* Badges on image */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                {activeListing.status === 'sold' ? (
                  <span className="bg-rose-700 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-md shadow-sm">
                    SOLD
                  </span>
                ) : activeListing.isFeatured ? (
                  <span className="bg-[#C5A059] text-black font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-md shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Featured Showroom Asset
                  </span>
                ) : null}
              </div>

              {/* Fullscreen zoom button */}
              <button
                onClick={() => setFullscreenGalleryOpen(true)}
                aria-label="View fullscreen gallery"
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-colors cursor-pointer z-10 border border-white/10"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Next / Prev Navigation */}
              {activeListing.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white shadow-md backdrop-blur-xs transition-transform hover:scale-105 cursor-pointer z-10 border border-white/10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white shadow-md backdrop-blur-xs transition-transform hover:scale-105 cursor-pointer z-10 border border-white/10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Photo counter indicator */}
              <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1 rounded-full z-10 border border-white/10">
                {activeImageIndex + 1} / {activeListing.images.length}
              </div>
            </div>

            {/* Thumbnail Navigation Reel */}
            {activeListing.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {activeListing.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#C5A059] ring-2 ring-[#C5A059]/30'
                        : 'border-transparent opacity-40 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* DESCRIPTION ACCORDION / BLOCK */}
            <div className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
              <h3 className="font-serif font-medium text-base text-white">
                Description & Inspection Overview
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed whitespace-pre-line">
                {activeListing.description}
              </p>

              {activeListing.sellerNotes && (
                <div className="bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-xl p-4 text-xs text-[#C5A059] flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold block mb-0.5 text-white">Showroom Specialist Note:</strong>
                    <span className="text-white/80">{activeListing.sellerNotes}</span>
                  </div>
                </div>
              )}
            </div>

            {/* KEY SPECIFICATIONS GRID */}
            <div className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-xl">
              <h3 className="font-serif font-medium text-base text-white mb-4">
                Verified Technical Specifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(activeListing.specifications).map(([key, val]) => (
                  <div key={key} className="bg-[#0D0D0D] rounded-xl p-3 border border-white/5 flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider">
                      {key}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                      {String(val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* FEATURES & AMENITIES CHECKLIST */}
            {activeListing.features && activeListing.features.length > 0 && (
              <div className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-xl">
                <h3 className="font-serif font-medium text-base text-white mb-4">
                  Included Features & Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeListing.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-white/70 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LOCATION CARD */}
            <div className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-xl">
              <h3 className="font-serif font-medium text-base text-white mb-2">
                Physical Location & Showroom
              </h3>
              <div className="flex items-center gap-2 text-xs text-white/60 mb-4">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>
                  {activeListing.location.area}, {activeListing.location.city}, {activeListing.location.country}
                </span>
              </div>
              <div className="bg-[#0D0D0D] rounded-xl p-4 border border-white/5 text-center text-xs text-white/50 flex flex-col items-center justify-center gap-2">
                <MapPin className="w-6 h-6 text-[#C5A059]/60" />
                <span>Physical inspection and test drives are conducted at our {activeListing.location.city} Showroom Center.</span>
              </div>
            </div>

          </div>

          {/* RIGHT 5 COLS: PRICING, MAIN ACTIONS & SELLER CARD */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* PRICING & PRIMARY PURCHASE CARD */}
            <div className="bg-[#161616] rounded-2xl p-6 sm:p-7 border border-white/10 shadow-2xl sticky top-24 space-y-6">
              
              {/* Category, Condition & SKU Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
                      {activeListing.categoryId.replace('-', ' ')}
                    </span>
                    <span className="text-[10px] font-semibold text-white/60 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-lg">
                      {activeListing.condition}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-white/40">
                    #{activeListing.sku}
                  </span>
                </div>

                <h1 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-tight leading-snug">
                  {activeListing.title}
                </h1>

                <div className="flex items-center gap-3 text-xs text-white/40 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                    {activeListing.location.city}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-white/40" />
                    Posted {formatRelativeDate(activeListing.datePosted)}
                  </span>
                </div>
              </div>

              {/* Price block */}
              <div className="p-4 bg-[#0D0D0D] rounded-xl border border-white/5">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block">
                  Official Showroom Price
                </span>
                <div className="text-2xl sm:text-3xl font-serif font-medium text-[#C5A059] tracking-tight mt-0.5">
                  {priceText}
                </div>
                {activeListing.priceType === 'negotiable' && (
                  <span className="inline-block mt-1 text-[10px] font-semibold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/20 px-2 py-0.5 rounded-md">
                    Price Negotiable on Serious Offer
                  </span>
                )}
              </div>

              {/* MAIN CONVERSION ACTION BUTTONS */}
              <div className="space-y-2.5">
                
                {/* 1. WHATSAPP PRIMARY */}
                <button
                  id="detail-whatsapp-btn"
                  onClick={handleWhatsApp}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-black" />
                  <span>Chat on WhatsApp (Instant Reply)</span>
                </button>

                {/* 2. SEND DIRECT INQUIRY */}
                <button
                  id="detail-send-inquiry-btn"
                  onClick={handleSendInquiry}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileCheck className="w-4 h-4 text-black" />
                  <span>Send Showroom Inquiry</span>
                </button>

                {/* 3. REQUEST IN-PERSON VIEWING / TEST DRIVE */}
                {activeListing.allowsViewing && (
                  <button
                    id="detail-book-viewing-btn"
                    onClick={handleRequestViewing}
                    className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#C5A059]" />
                    <span>Schedule Showroom Inspection</span>
                  </button>
                )}

                {/* 4. CALL DIRECT */}
                <a
                  href={generateCallLink(settings.phone)}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 font-bold text-xs uppercase tracking-wider border border-white/5 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Call Showroom Desk: {settings.phone}</span>
                </a>
              </div>

              {/* SINGLE-SELLER BUSINESS VERIFICATION CARD */}
              <div className="pt-5 border-t border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 flex items-center justify-center font-black">
                    <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif font-medium text-sm text-white">
                        {settings.businessName}
                      </span>
                      <span className="text-[9px] bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30 font-bold px-1.5 py-0.2 rounded uppercase">
                        Verified
                      </span>
                    </div>
                    <span className="text-[10px] text-white/40">
                      Single-Business Verified Direct Inventory
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-white/50 bg-[#0D0D0D] p-3 rounded-xl border border-white/5">
                  <div className="flex items-center justify-between">
                    <span>Operating Hours:</span>
                    <strong className="text-white/80 font-medium">{settings.operatingHours}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Address:</span>
                    <strong className="text-white/80 font-medium">{settings.address}</strong>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* RELATED LISTINGS ("YOU MAY ALSO LIKE") */}
        {relatedListings.length > 0 && (
          <div className="pt-10 border-t border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-tight">
                  You May Also Like
                </h2>
                <p className="text-xs text-white/40 mt-0.5">
                  Similar inventory from the {activeListing.categoryId.replace('-', ' ')} department.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedListings.map((relListing) => (
                <ListingCard key={relListing.id} listing={relListing} layout="grid" />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FULLSCREEN IMAGE GALLERY MODAL */}
      {fullscreenGalleryOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between text-white pb-4">
            <div className="text-xs font-bold text-white/80 font-serif">
              {activeListing.title} ({activeImageIndex + 1}/{activeListing.images.length})
            </div>
            <button
              onClick={() => setFullscreenGalleryOpen(false)}
              className="p-2 text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center">
            <img
              src={activeListing.images[activeImageIndex]}
              alt={activeListing.title}
              className="max-h-[80vh] max-w-full object-contain"
            />
            {activeListing.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full cursor-pointer border border-white/10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full cursor-pointer border border-white/10"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <div className="flex justify-center gap-2 overflow-x-auto py-2">
            {activeListing.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 cursor-pointer ${
                  activeImageIndex === idx ? 'border-[#C5A059]' : 'border-transparent opacity-40'
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STICKY BOTTOM ACTIONS FOR MOBILE (Listing Detail Only) */}
      <div id="detail-sticky-mobile-bar" className="lg:hidden fixed bottom-14 left-0 right-0 z-30 bg-[#161616]/95 backdrop-blur-md border-t border-white/10 p-3 shadow-2xl flex items-center gap-2">
        <button
          onClick={handleWhatsApp}
          className="flex-1 py-3 px-3 bg-[#25D366] hover:bg-[#20ba59] text-black rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm"
        >
          <MessageSquare className="w-4 h-4 text-black" />
          <span>WhatsApp</span>
        </button>

        <button
          onClick={handleSendInquiry}
          className="flex-1 py-3 px-3 bg-[#C5A059] hover:bg-[#d4ae65] text-black rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm"
        >
          <FileCheck className="w-4 h-4 text-black" />
          <span>Inquire</span>
        </button>
      </div>

    </div>
  );
};
