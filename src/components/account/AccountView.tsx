import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ListingCard } from '../listings/ListingCard';
import { formatPrice, formatRelativeDate } from '../../utils/formatters';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Heart,
  MessageSquare,
  Calendar,
  Save,
  CheckCircle2,
  Clock,
  ShieldCheck,
  LogOut,
  Sparkles,
} from 'lucide-react';

export const AccountView: React.FC = () => {
  const {
    customerProfile,
    updateCustomerProfile,
    isCustomerLoggedIn,
    inquiries,
    listings,
    favorites,
    setCurrentView,
    activeCurrency,
    settings,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'inquiries' | 'favorites' | 'profile'>('inquiries');
  const [formData, setFormData] = useState(customerProfile);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const favoriteListings = listings.filter((l) => favorites.includes(l.id));

  return (
    <div id="customer-account-view" className="bg-[#0A0A0A] min-h-screen py-8 sm:py-12 text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP PROFILE HEADER */}
        <div className="bg-[#161616] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#C5A059] text-black flex items-center justify-center font-black text-xl shadow-lg">
                {customerProfile.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-tight">
                    {customerProfile.name}
                  </h1>
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 px-2.5 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
                <p className="text-xs text-white/50 mt-1">
                  {customerProfile.email} • {customerProfile.phone} • {customerProfile.city}
                </p>
              </div>
            </div>

            {/* Quick Stat Badges */}
            <div className="flex items-center gap-3">
              <div className="bg-[#0D0D0D] px-4 py-2.5 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-white/40 font-bold block uppercase tracking-wider">Inquiries</span>
                <span className="text-lg font-serif font-medium text-white">{inquiries.length}</span>
              </div>
              <div className="bg-[#0D0D0D] px-4 py-2.5 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-white/40 font-bold block uppercase tracking-wider">Shortlist</span>
                <span className="text-lg font-serif font-medium text-[#C5A059]">{favorites.length}</span>
              </div>
            </div>
          </div>

          {/* Account Navigation Tabs */}
          <div className="flex gap-2 mt-6 pt-6 border-t border-white/10 overflow-x-auto">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                activeTab === 'inquiries'
                  ? 'bg-[#C5A059] text-black shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-white/70'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Showroom Inquiries ({inquiries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('favorites')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                activeTab === 'favorites'
                  ? 'bg-[#C5A059] text-black shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-white/70'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Saved Items ({favorites.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                activeTab === 'profile'
                  ? 'bg-[#C5A059] text-black shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-white/70'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Contact Preferences</span>
            </button>
          </div>
        </div>

        {/* TAB CONTENT: INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-normal text-white">
                Inquiry & Viewing Log
              </h2>
              <span className="text-xs text-white/40">
                Direct communications with {settings.businessName}
              </span>
            </div>

            {inquiries.length > 0 ? (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-[#161616] rounded-2xl p-5 border border-white/10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={inq.listingImage}
                        alt={inq.listingTitle}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/10"
                      />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded tracking-wider ${
                              inq.status === 'new'
                                ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30'
                                : inq.status === 'viewing_scheduled'
                                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                : inq.status === 'contacted'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-white/10 text-white/70'
                            }`}
                          >
                            {inq.status.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-white/40 font-mono">
                            {formatRelativeDate(inq.createdAt)}
                          </span>
                        </div>

                        <h3 className="font-serif font-medium text-sm sm:text-base text-white">
                          {inq.listingTitle}
                        </h3>

                        <p className="text-xs text-white/60 mt-1 line-clamp-2">
                          "{inq.message}"
                        </p>

                        {inq.preferredViewingDate && (
                          <div className="mt-2 text-xs font-semibold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/20 px-2.5 py-1 rounded-lg w-fit flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Viewing on: {inq.preferredViewingDate} at {inq.preferredViewingTime}</span>
                          </div>
                        )}

                        {inq.offeredPrice && (
                          <div className="mt-2 text-xs font-semibold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/20 px-2.5 py-1 rounded-lg w-fit">
                            Offer: {inq.offeredPrice.toLocaleString()} {inq.listingCurrency}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 md:pt-0 border-t md:border-t-0 border-white/10 flex md:flex-col items-center md:items-end justify-between gap-2 shrink-0">
                      <span className="text-base font-serif font-medium text-[#C5A059]">
                        {formatPrice(inq.listingPrice, inq.listingCurrency, 'fixed', activeCurrency, settings.currencyRates)}
                      </span>
                      <a
                        href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, '')}?text=${encodeURIComponent(`Hello, following up on my inquiry for ${inq.listingTitle}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs border border-white/10 flex items-center gap-1 uppercase tracking-wider transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>Chat Support</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#161616] rounded-2xl p-12 text-center border border-white/10">
                <p className="text-xs text-white/40">No active inquiries recorded. Submit an inquiry on any listing to track it here.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB CONTENT: SAVED */}
        {activeTab === 'favorites' && (
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-normal text-white">
              Saved Shortlist
            </h2>
            {favoriteListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} layout="grid" />
                ))}
              </div>
            ) : (
              <div className="bg-[#161616] rounded-2xl p-12 text-center border border-white/10">
                <p className="text-xs text-white/40">No saved items found in your wishlist.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB CONTENT: PROFILE */}
        {activeTab === 'profile' && (
          <div className="bg-[#161616] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl max-w-2xl">
            <h2 className="font-serif text-xl font-normal text-white mb-2">
              Edit Buyer Information
            </h2>
            <p className="text-xs text-white/40 mb-6">
              This information will pre-fill your future showroom inquiries and private viewing requests.
            </p>

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white/70 mb-1 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1 uppercase tracking-wider">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-white/70 mb-1 uppercase tracking-wider">City / Region</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Profile</span>
                </button>

                {savedSuccess && (
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Updated Successfully</span>
                  </span>
                )}
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
