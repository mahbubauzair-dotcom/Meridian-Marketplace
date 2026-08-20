import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Inquiry } from '../../../types';
import { formatPrice } from '../../../utils/formatters';
import {
  MessageSquare,
  Search,
  Filter,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  CheckCircle2,
  Clock,
  Trash2,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  X,
  Send,
  User,
  ShieldCheck,
} from 'lucide-react';

export const AdminInquiriesTab: React.FC = () => {
  const {
    inquiries,
    updateInquiryStatus,
    deleteInquiry,
    addInquiryNote,
    settings,
    activeCurrency,
    navigateToListing,
  } = useMarketplace();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');

  const filteredInquiries = inquiries.filter((inq) => {
    if (statusFilter !== 'all' && inq.status !== statusFilter) return false;
    if (typeFilter !== 'all' && inq.inquiryType !== typeFilter) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = inq.customerName.toLowerCase().includes(q);
      const matchEmail = inq.customerEmail.toLowerCase().includes(q);
      const matchPhone = inq.customerPhone.toLowerCase().includes(q);
      const matchTitle = inq.listingTitle.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchPhone && !matchTitle) return false;
    }

    return true;
  });

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry || !adminNoteInput.trim()) return;

    addInquiryNote(selectedInquiry.id, adminNoteInput.trim());
    setAdminNoteInput('');
    // refresh selected inquiry reference
    const updated = inquiries.find((i) => i.id === selectedInquiry.id);
    if (updated) setSelectedInquiry(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Customer Inquiries & Viewing Leads ({inquiries.length})
          </h2>
          <p className="text-xs text-white/50">
            Showroom test drive bookings, price negotiations, escrow inquiries and client messages
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            {inquiries.filter((i) => i.status === 'new').length} Pending Follow-up
          </span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by buyer name, phone, email, or listing title..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
          />
        </div>

        <div className="w-full md:w-44">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-[#161616]">All Statuses</option>
            <option value="new" className="bg-[#161616]">New (Unread)</option>
            <option value="in_progress" className="bg-[#161616]">In Progress</option>
            <option value="scheduled" className="bg-[#161616]">Viewing Scheduled</option>
            <option value="resolved" className="bg-[#161616]">Resolved / Closed</option>
          </select>
        </div>

        <div className="w-full md:w-44">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-[#161616]">All Lead Types</option>
            <option value="general" className="bg-[#161616]">General Inquiry</option>
            <option value="price_offer" className="bg-[#161616]">Price Offer</option>
            <option value="schedule_viewing" className="bg-[#161616]">Showroom Viewing</option>
            <option value="availability" className="bg-[#161616]">Availability Check</option>
          </select>
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#101010] border-b border-white/10 text-[10px] font-bold text-white/40 uppercase tracking-wider">
                <th className="py-3.5 px-4">Client Contact</th>
                <th className="py-3.5 px-3">Listing Asset</th>
                <th className="py-3.5 px-3">Lead Type</th>
                <th className="py-3.5 px-3">Details / Offer</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Received</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-white/40">
                    No customer inquiries found.
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((inq) => (
                  <tr
                    key={inq.id}
                    onClick={() => setSelectedInquiry(inq)}
                    className="hover:bg-white/[0.02] cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white flex items-center gap-1.5">
                        <span>{inq.customerName}</span>
                        {inq.status === 'new' && (
                          <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
                        )}
                      </div>
                      <div className="text-[11px] text-white/50 font-mono mt-0.5">{inq.customerPhone}</div>
                      <div className="text-[10px] text-white/40 truncate max-w-[180px]">{inq.customerEmail}</div>
                    </td>

                    <td className="py-3.5 px-3 max-w-[220px]">
                      <div className="font-medium text-white/90 truncate">{inq.listingTitle}</div>
                      <div className="text-[10px] text-[#C5A059] font-mono mt-0.5">
                        {formatPrice(inq.listingPrice, inq.listingCurrency || 'PKR', settings.currencyRates)}
                      </div>
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-white/5 text-white/80 border border-white/10 uppercase tracking-wider">
                        {inq.inquiryType.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 max-w-[240px]">
                      {inq.offerPrice ? (
                        <div className="text-amber-300 font-mono font-bold text-xs">
                          Offer: {formatPrice(inq.offerPrice, inq.listingCurrency || 'PKR', settings.currencyRates)}
                        </div>
                      ) : inq.preferredDate ? (
                        <div className="text-purple-300 font-mono text-[11px] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{inq.preferredDate} ({inq.preferredTime || 'Anytime'})</span>
                        </div>
                      ) : (
                        <p className="text-[11px] text-white/60 line-clamp-1 italic">
                          "{inq.message}"
                        </p>
                      )}
                    </td>

                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                          inq.status === 'new'
                            ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                            : inq.status === 'in_progress'
                            ? 'bg-blue-950 text-blue-300 border border-blue-500/30'
                            : inq.status === 'scheduled'
                            ? 'bg-purple-950 text-purple-300 border border-purple-500/30'
                            : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {inq.status.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 text-[11px] text-white/40 font-mono">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedInquiry(inq);
                        }}
                        className="px-3 py-1 rounded-lg bg-[#C5A059]/15 hover:bg-[#C5A059] text-[#C5A059] hover:text-black font-semibold text-xs transition-colors cursor-pointer"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Drawer / Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider font-mono">
                  Inquiry #{selectedInquiry.id.slice(-6)}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/10 text-white uppercase">
                  {selectedInquiry.inquiryType.replace('_', ' ')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Target Asset Preview */}
            <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-white/40 uppercase tracking-wider block">Target Showroom Inventory</span>
                <h4 className="text-sm font-semibold text-white">{selectedInquiry.listingTitle}</h4>
                <div className="text-xs font-bold font-mono text-[#C5A059] mt-0.5">
                  {formatPrice(selectedInquiry.listingPrice, selectedInquiry.listingCurrency || 'PKR', settings.currencyRates)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigateToListing(selectedInquiry.listingId)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white flex items-center gap-1 text-xs cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>View Item</span>
              </button>
            </div>

            {/* Client Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#181818] border border-white/5 space-y-1">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Buyer Name</span>
                <div className="font-semibold text-white text-sm">{selectedInquiry.customerName}</div>
                <div className="text-white/50 text-[11px] font-mono">{selectedInquiry.customerEmail}</div>
              </div>

              <div className="p-3 rounded-xl bg-[#181818] border border-white/5 space-y-1">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Direct Contact Channels</span>
                <div className="font-mono text-[#C5A059] font-bold text-xs">{selectedInquiry.customerPhone}</div>
                <div className="flex gap-2 pt-1">
                  <a
                    href={`https://wa.me/${selectedInquiry.customerPhone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2 py-1 rounded bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-800 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    <MessageCircle className="w-3 h-3" />
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${selectedInquiry.customerPhone}`}
                    className="px-2 py-1 rounded bg-white/10 text-white text-[10px] font-semibold flex items-center gap-1 hover:bg-white/20 cursor-pointer"
                  >
                    <Phone className="w-3 h-3" />
                    Call
                  </a>
                  <a
                    href={`mailto:${selectedInquiry.customerEmail}`}
                    className="px-2 py-1 rounded bg-white/10 text-white text-[10px] font-semibold flex items-center gap-1 hover:bg-white/20 cursor-pointer"
                  >
                    <Mail className="w-3 h-3" />
                    Email
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Content */}
            <div className="p-4 rounded-xl bg-[#181818] border border-white/5 space-y-2">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Customer Message / Requirements</span>
              <p className="text-xs text-white/80 leading-relaxed italic bg-[#0A0A0A] p-3 rounded-lg border border-white/5">
                "{selectedInquiry.message}"
              </p>

              {selectedInquiry.offerPrice && (
                <div className="pt-2 flex items-center justify-between text-xs border-t border-white/5">
                  <span className="text-white/60">Proposed Counter-Offer:</span>
                  <span className="text-sm font-bold font-mono text-amber-300">
                    {formatPrice(selectedInquiry.offerPrice, selectedInquiry.listingCurrency || 'PKR', settings.currencyRates)}
                  </span>
                </div>
              )}

              {selectedInquiry.preferredDate && (
                <div className="pt-2 flex items-center justify-between text-xs border-t border-white/5">
                  <span className="text-white/60">Requested Appointment Slot:</span>
                  <span className="font-mono text-purple-300 font-semibold">
                    {selectedInquiry.preferredDate} &bull; {selectedInquiry.preferredTime}
                  </span>
                </div>
              )}
            </div>

            {/* Status Update Buttons */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider">
                Update Lead Workflow Status:
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'new', label: 'New / Unread', color: 'bg-amber-950 text-amber-300 border-amber-500/30' },
                  { id: 'in_progress', label: 'In Progress (Contacted)', color: 'bg-blue-950 text-blue-300 border-blue-500/30' },
                  { id: 'scheduled', label: 'Viewing Booked', color: 'bg-purple-950 text-purple-300 border-purple-500/30' },
                  { id: 'resolved', label: 'Deal Completed / Closed', color: 'bg-emerald-950 text-emerald-300 border-emerald-500/30' },
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      updateInquiryStatus(selectedInquiry.id, st.id as any);
                      setSelectedInquiry({ ...selectedInquiry, status: st.id as any });
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      selectedInquiry.status === st.id
                        ? `${st.color} ring-2 ring-[#C5A059]`
                        : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Admin Internal Notes */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider">
                Internal Showroom Notes
              </label>
              {selectedInquiry.adminNotes && (
                <div className="p-2.5 rounded-xl bg-[#0A0A0A] border border-white/5 text-xs text-white/70 font-mono">
                  {selectedInquiry.adminNotes}
                </div>
              )}
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={adminNoteInput}
                  onChange={(e) => setAdminNoteInput(e.target.value)}
                  placeholder="Add private note (e.g. Spoke on phone, visiting showroom Thursday)..."
                  className="flex-1 px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#C5A059] text-black font-bold text-xs uppercase cursor-pointer hover:bg-[#d4ae65]"
                >
                  Save Note
                </button>
              </form>
            </div>

            {/* Delete button */}
            <div className="pt-3 border-t border-white/10 flex justify-between items-center">
              <button
                type="button"
                onClick={() => {
                  if (confirm('Delete this inquiry record?')) {
                    deleteInquiry(selectedInquiry.id);
                    setSelectedInquiry(null);
                  }
                }}
                className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Lead</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="px-4 py-1.5 rounded-xl border border-white/10 text-xs text-white/70 hover:bg-white/5 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
