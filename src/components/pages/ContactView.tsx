import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const { settings, submitInquiry } = useMarketplace();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Consultation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert('Please provide your name and phone number.');
      return;
    }

    await submitInquiry({
      listingId: 'showroom-direct',
      listingTitle: `Showroom Contact: ${subject}`,
      listingImage: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=600&q=80',
      listingPrice: 0,
      listingCurrency: 'PKR',
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      message: `[Subject: ${subject}] ${message}`,
      inquiryType: 'general',
    });

    setSubmitted(true);
  };

  return (
    <div id="contact-page-view" className="bg-[#0A0A0A] min-h-screen py-12 sm:py-16 text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
            <Phone className="w-3.5 h-3.5" />
            <span>Showroom Concierge Desk</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
            Contact {settings.businessName}
          </h1>
          <p className="text-xs text-white/50 mt-2">
            Speak directly with our inventory curators, schedule an on-site private viewing, or inquire about bespoke motor and real estate procurement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT 5 COLS: CONTACT INFORMATION CARDS */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-2xl space-y-6">
              <h2 className="font-serif text-lg font-normal text-white">
                Direct Communication Channels
              </h2>

              <div className="space-y-4 text-xs">
                
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0D0D0D] hover:bg-white/5 text-white border border-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059] text-black flex items-center justify-center shrink-0 shadow-md">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-serif text-sm font-medium text-white">WhatsApp Official Desk</strong>
                    <span className="text-[#C5A059] font-mono text-xs">{settings.whatsapp}</span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0D0D0D] hover:bg-white/5 text-white border border-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-serif text-sm font-medium text-white">Showroom Phone</strong>
                    <span className="text-white/60 font-mono text-xs">{settings.phone}</span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0D0D0D] hover:bg-white/5 text-white border border-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0 border border-white/10">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-serif text-sm font-medium text-white">Executive Email</strong>
                    <span className="text-white/60 text-xs">{settings.email}</span>
                  </div>
                </a>

              </div>
            </div>

            <div className="bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-2xl space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-serif text-sm font-medium text-white mb-0.5">Showroom Address</strong>
                  <span className="text-white/50 leading-relaxed">{settings.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-white/10">
                <Clock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-serif text-sm font-medium text-white mb-0.5">Operating Hours</strong>
                  <span className="text-white/50 leading-relaxed">{settings.operatingHours}</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT 7 COLS: INTERACTIVE FORM */}
          <div className="lg:col-span-7 bg-[#161616] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto border border-[#C5A059]/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-normal text-white">
                  Message Transmitted to Showroom Desk
                </h3>
                <p className="text-xs text-white/50 max-w-sm mx-auto">
                  Thank you, <strong className="text-white">{name}</strong>. Our senior consultant will review your message and reply back to {phone} within our business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <h2 className="font-serif text-xl font-normal text-white mb-1">
                    Send Showroom Message
                  </h2>
                  <p className="text-white/40 mb-4 text-xs">
                    Fill out the form below for direct attention from our leadership desk.
                  </p>
                </div>

                <div>
                  <label className="block font-bold text-white/70 uppercase tracking-wider mb-1 text-[11px]">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-white/70 uppercase tracking-wider mb-1 text-[11px]">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 1234567"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-white/70 uppercase tracking-wider mb-1 text-[11px]">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white/70 uppercase tracking-wider mb-1 text-[11px]">Inquiry Subject</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    <option value="Vehicle Inspection / Test Drive" className="bg-[#161616] text-white">Vehicle Inspection / Test Drive</option>
                    <option value="Property Viewing Consultation" className="bg-[#161616] text-white">Property Viewing Consultation</option>
                    <option value="Bespoke Sourcing Request" className="bg-[#161616] text-white">Bespoke Sourcing Request</option>
                    <option value="Sell / Consign Luxury Asset to Showroom" className="bg-[#161616] text-white">Sell / Consign Luxury Asset to Showroom</option>
                    <option value="General Consultation" className="bg-[#161616] text-white">General Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-white/70 uppercase tracking-wider mb-1 text-[11px]">Message Details *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the vehicle, estate, or tech item you are interested in..."
                    className="w-full p-3 rounded-xl bg-[#0D0D0D] border border-white/10 text-white font-medium focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Showroom Message</span>
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
