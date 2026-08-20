import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Customer } from '../../../types';
import {
  Users,
  Search,
  Filter,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  Heart,
  MessageSquare,
  ShieldCheck,
  Star,
  Edit2,
  Trash2,
  Check,
  X,
} from 'lucide-react';

export const AdminCustomersTab: React.FC = () => {
  const {
    customers,
    updateCustomer,
    deleteCustomer,
    updateCustomerNotes,
    inquiries,
  } = useMarketplace();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [notesInput, setNotesInput] = useState('');

  const filteredCustomers = customers.filter((c) => {
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = c.name.toLowerCase().includes(q);
      const matchEmail = c.email.toLowerCase().includes(q);
      const matchPhone = (c.phone || '').toLowerCase().includes(q);
      const matchCity = (c.city || '').toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchPhone && !matchCity) return false;
    }
    return true;
  });

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;
    updateCustomerNotes(selectedCustomer.id, notesInput.trim());
    const updated = customers.find((c) => c.id === selectedCustomer.id);
    if (updated) setSelectedCustomer(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Customer CRM & Verified Buyers ({customers.length})
          </h2>
          <p className="text-xs text-white/50">
            Registered clientele, viewing histories, VIP client tags and direct concierge relationships
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold">
            {customers.filter((c) => c.status === 'active').length} Active Verified Buyers
          </span>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by client name, email, phone number, or city..."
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
            <option value="active" className="bg-[#161616]">Active Verified</option>
            <option value="blocked" className="bg-[#161616]">Suspended / Blocked</option>
          </select>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#101010] border-b border-white/10 text-[10px] font-bold text-white/40 uppercase tracking-wider">
                <th className="py-3.5 px-4">Client Profile</th>
                <th className="py-3.5 px-3">Contact</th>
                <th className="py-3.5 px-3">Location</th>
                <th className="py-3.5 px-3">Engagement</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Member Since</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-white/40">
                    No customer profiles found.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => {
                  const custInquiries = inquiries.filter(
                    (i) => i.customerEmail.toLowerCase() === cust.email.toLowerCase()
                  );

                  return (
                    <tr
                      key={cust.id}
                      onClick={() => {
                        setSelectedCustomer(cust);
                        setNotesInput(cust.notes || '');
                      }}
                      className="hover:bg-white/[0.02] cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center font-bold text-xs uppercase">
                            {cust.name.slice(0, 2)}
                          </div>
                          <div>
                            <div className="font-semibold text-white">{cust.name}</div>
                            <div className="text-[10px] text-white/40 font-mono">ID: {cust.id}</div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-3">
                        <div className="text-white/80 font-mono text-[11px]">{cust.phone || 'N/A'}</div>
                        <div className="text-[10px] text-white/40 truncate max-w-[160px]">{cust.email}</div>
                      </td>

                      <td className="py-3.5 px-3 text-white/80">
                        {cust.city || 'Islamabad'}
                      </td>

                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-3 text-[11px] text-white/60">
                          <span className="flex items-center gap-1" title="Saved Favorites">
                            <Heart className="w-3 h-3 text-rose-400/60" />
                            {cust.favoritesCount}
                          </span>
                          <span className="flex items-center gap-1" title="Inquiries Sent">
                            <MessageSquare className="w-3 h-3 text-[#C5A059]" />
                            {custInquiries.length || cust.inquiriesCount}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                            cust.status === 'active'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                              : 'bg-red-950 text-red-300 border border-red-500/30'
                          }`}
                        >
                          {cust.status}
                        </span>
                      </td>

                      <td className="py-3.5 px-3 text-[11px] text-white/40 font-mono">
                        {cust.joinedDate}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCustomer(cust);
                            setNotesInput(cust.notes || '');
                          }}
                          className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-semibold text-xs transition-colors cursor-pointer"
                        >
                          View CRM
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer CRM Drawer / Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center font-bold text-sm">
                  {selectedCustomer.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-base font-serif font-normal text-white">{selectedCustomer.name}</h3>
                  <p className="text-[11px] text-white/50">{selectedCustomer.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-[#0A0A0A] p-3 rounded-xl border border-white/5">
              <div>
                <span className="text-[10px] text-white/40 uppercase block">Phone Number</span>
                <span className="font-mono text-white font-semibold">{selectedCustomer.phone || 'N/A'}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/40 uppercase block">Registered City</span>
                <span className="text-white font-semibold">{selectedCustomer.city || 'Islamabad'}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/40 uppercase block">Total Saved Favorites</span>
                <span className="text-rose-400 font-bold">{selectedCustomer.favoritesCount} items</span>
              </div>
              <div>
                <span className="text-[10px] text-white/40 uppercase block">Total Inquiries</span>
                <span className="text-[#C5A059] font-bold">{selectedCustomer.inquiriesCount} leads</span>
              </div>
            </div>

            {/* Status toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#181818] border border-white/5 text-xs">
              <span className="text-white/70 font-medium">Account Access Status:</span>
              <button
                type="button"
                onClick={() => {
                  const nextStatus = selectedCustomer.status === 'active' ? 'blocked' : 'active';
                  updateCustomer(selectedCustomer.id, { status: nextStatus });
                  setSelectedCustomer({ ...selectedCustomer, status: nextStatus });
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                  selectedCustomer.status === 'active'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                    : 'bg-red-950 text-red-300 border border-red-500/30'
                }`}
              >
                {selectedCustomer.status === 'active' ? 'Active (Click to Block)' : 'Blocked (Click to Activate)'}
              </button>
            </div>

            {/* VIP CRM Notes */}
            <form onSubmit={handleSaveNotes} className="space-y-2">
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider">
                Private Showroom VIP Notes
              </label>
              <textarea
                rows={3}
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                placeholder="Add confidential notes (e.g. VIP client looking for Land Cruiser ZX in black color)..."
                className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#d4ae65] cursor-pointer"
              >
                Save Client Notes
              </button>
            </form>

            <div className="pt-2 border-t border-white/10 flex justify-between items-center">
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Permanently remove client profile "${selectedCustomer.name}"?`)) {
                    deleteCustomer(selectedCustomer.id);
                    setSelectedCustomer(null);
                  }
                }}
                className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Profile</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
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
