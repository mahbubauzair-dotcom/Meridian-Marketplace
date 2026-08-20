import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatPrice } from '../../utils/formatters';
import {
  X,
  Send,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  User,
  MessageSquare,
} from 'lucide-react';

export const InquiryModal: React.FC = () => {
  const {
    inquiryModalOpen,
    setInquiryModalOpen,
    inquiryTargetListing,
    inquiryTypeDefault,
    submitInquiry,
    customerProfile,
    isCustomerLoggedIn,
    settings,
    activeCurrency,
  } = useMarketplace();

  const [inquiryType, setInquiryType] = useState<'general' | 'price_offer' | 'schedule_viewing' | 'availability'>(
    inquiryTypeDefault || 'general'
  );
  const [name, setName] = useState(isCustomerLoggedIn ? customerProfile.name : '');
  const [email, setEmail] = useState(isCustomerLoggedIn ? customerProfile.email : '');
  const [phone, setPhone] = useState(isCustomerLoggedIn ? customerProfile.phone : '');
  const [message, setMessage] = useState('');
  const [offeredPrice, setOfferedPrice] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [preferredTime, setPreferredTime] = useState<string>('14:00');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!inquiryModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert('Please provide your name and phone number.');
      return;
    }

    setIsSubmitting(true);

    const defaultMsg = message.trim() || (
      inquiryType === 'schedule_viewing'
        ? `Requesting an in-person viewing/test drive on ${preferredDate || 'next available slot'}.`
        : inquiryType === 'price_offer'
        ? `Submitting formal price offer of ${offeredPrice || 'negotiable'}.`
        : 'I am interested in this showroom listing. Please let me know the availability and inspection details.'
    );

    await submitInquiry({
      listingId: inquiryTargetListing?.id || 'general-showroom',
      listingTitle: inquiryTargetListing?.title || 'General Showroom Inquiry',
      listingImage: inquiryTargetListing?.images[0] || 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=600&q=80',
      listingPrice: inquiryTargetListing?.price || 0,
      listingCurrency: inquiryTargetListing?.currency || 'PKR',
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      message: defaultMsg,
      inquiryType,
      offeredPrice: offeredPrice ? Number(offeredPrice) : undefined,
      preferredViewingDate: preferredDate || undefined,
      preferredViewingTime: preferredTime || undefined,
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setInquiryModalOpen(false);
    setIsSubmitted(false);
    setMessage('');
  };

  return (
    <div id="inquiry-modal-backdrop" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-150 text-[#E5E5E5]">
      
      <div id="inquiry-modal-content" className="relative w-full max-w-lg bg-[#161616] rounded-2xl shadow-2xl border border-white/10 overflow-hidden p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          /* SUCCESS STATE */
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto border border-[#C5A059]/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-normal text-white">
              Inquiry Sent to Showroom Desk
            </h3>
            <p className="text-xs text-white/60 max-w-sm mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{name}</strong>. Our showroom concierge has received your request and will contact you via WhatsApp/Phone ({phone}) shortly.
            </p>
            <div className="pt-4">
              <button
                onClick={handleClose}
                className="px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md transition-colors"
              >
                Return to Browsing
              </button>
            </div>
          </div>
        ) : (
          /* INQUIRY FORM */
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Direct Showroom Inquiry</span>
              </div>
              <h2 className="font-serif text-xl font-normal text-white tracking-tight">
                {inquiryTargetListing ? 'Inquire About This Asset' : 'Contact Meridian Showroom'}
              </h2>
            </div>

            {/* Target item preview if attached */}
            {inquiryTargetListing && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0D0D0D] border border-white/10">
                <img
                  src={inquiryTargetListing.images[0]}
                  alt={inquiryTargetListing.title}
                  className="w-12 h-12 rounded-lg object-cover shrink-0 border border-white/10"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-serif text-xs font-medium text-white truncate">
                    {inquiryTargetListing.title}
                  </h4>
                  <p className="text-[11px] font-serif font-medium text-[#C5A059]">
                    {formatPrice(inquiryTargetListing.price, inquiryTargetListing.currency, inquiryTargetListing.priceType, activeCurrency, settings.currencyRates)}
                  </p>
                </div>
              </div>
            )}

            {/* Inquiry Type Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0D0D0D] border border-white/10 rounded-xl text-[11px] font-bold text-white/60">
              <button
                type="button"
                onClick={() => setInquiryType('general')}
                className={`py-1.5 rounded-lg uppercase tracking-wider transition-colors cursor-pointer text-[10px] ${
                  inquiryType === 'general' ? 'bg-[#C5A059] text-black font-bold shadow-xs' : 'hover:text-white'
                }`}
              >
                General Inquiry
              </button>
              <button
                type="button"
                onClick={() => setInquiryType('schedule_viewing')}
                className={`py-1.5 rounded-lg uppercase tracking-wider transition-colors cursor-pointer text-[10px] ${
                  inquiryType === 'schedule_viewing' ? 'bg-[#C5A059] text-black font-bold shadow-xs' : 'hover:text-white'
                }`}
              >
                Book Viewing
              </button>
              <button
                type="button"
                onClick={() => setInquiryType('price_offer')}
                className={`py-1.5 rounded-lg uppercase tracking-wider transition-colors cursor-pointer text-[10px] ${
                  inquiryType === 'price_offer' ? 'bg-[#C5A059] text-black font-bold shadow-xs' : 'hover:text-white'
                }`}
              >
                Make an Offer
              </button>
            </div>

            {/* Viewing Date / Time if schedule_viewing selected */}
            {inquiryType === 'schedule_viewing' && (
              <div className="grid grid-cols-2 gap-3 p-3 bg-[#0D0D0D] rounded-xl border border-white/10 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-[#C5A059] uppercase tracking-wider mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#161616] text-white font-medium focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#C5A059] uppercase tracking-wider mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#161616] text-white font-medium focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    <option value="11:00 AM" className="bg-[#161616] text-white">11:00 AM Morning</option>
                    <option value="02:30 PM" className="bg-[#161616] text-white">02:30 PM Afternoon</option>
                    <option value="05:00 PM" className="bg-[#161616] text-white">05:00 PM Evening</option>
                    <option value="07:30 PM" className="bg-[#161616] text-white">07:30 PM Night</option>
                  </select>
                </div>
              </div>
            )}

            {/* Price offer input if selected */}
            {inquiryType === 'price_offer' && (
              <div className="p-3 bg-[#0D0D0D] rounded-xl border border-white/10 text-xs">
                <label className="block text-[10px] font-bold text-[#C5A059] uppercase tracking-wider mb-1">
                  Your Offer Amount ({activeCurrency})
                </label>
                <input
                  type="number"
                  placeholder="e.g. 115000000"
                  value={offeredPrice}
                  onChange={(e) => setOfferedPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 bg-[#161616] text-white font-serif font-medium text-sm focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            )}

            {/* Customer Contact Details */}
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-[#0D0D0D] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                    Phone / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 1234567"
                      className="w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-[#0D0D0D] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-[#0D0D0D] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Message / Questions
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="I'm interested in this item. Is it still available for physical showroom inspection?"
                  className="w-full p-3 text-xs font-medium rounded-xl bg-[#0D0D0D] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="submit-inquiry-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Sending to Showroom...' : 'Send Showroom Inquiry'}</span>
            </button>

            <p className="text-[10px] text-white/40 text-center">
              Your contact information is strictly used for this showroom inquiry and never shared with third-party vendors.
            </p>

          </form>
        )}

      </div>
    </div>
  );
};
