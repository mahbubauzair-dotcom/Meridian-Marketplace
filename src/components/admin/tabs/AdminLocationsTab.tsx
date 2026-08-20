import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Location } from '../../../types';
import {
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Phone,
  Building2,
  ExternalLink,
  Check,
  X,
  Clock,
} from 'lucide-react';

export const AdminLocationsTab: React.FC = () => {
  const {
    locations,
    createLocation,
    updateLocation,
    deleteLocation,
    listings,
  } = useMarketplace();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLocId, setEditingLocId] = useState<string | null>(null);

  // Form
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [country, setCountry] = useState('Pakistan');
  const [phone, setPhone] = useState('+92 51 884 9000');
  const [address, setAddress] = useState('');
  const [isPopular, setIsPopular] = useState(true);

  const handleOpenAdd = () => {
    setEditingLocId(null);
    setCity('');
    setArea('');
    setCountry('Pakistan');
    setPhone('+92 51 884 9000');
    setAddress('Meridian Executive Center');
    setIsPopular(true);
    setModalOpen(true);
  };

  const handleOpenEdit = (loc: Location) => {
    setEditingLocId(loc.id);
    setCity(loc.city);
    setArea(loc.area || loc.region || '');
    setCountry(loc.country);
    setPhone(loc.phone || '+92 51 884 9000');
    setAddress(loc.address || '');
    setIsPopular(!!loc.isPopular);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    if (editingLocId) {
      updateLocation(editingLocId, {
        city: city.trim(),
        area: area.trim() || 'Central Gallery',
        country: country.trim(),
        phone: phone.trim(),
        address: address.trim(),
        isPopular,
      });
    } else {
      createLocation({
        city: city.trim(),
        area: area.trim() || 'Central Gallery',
        country: country.trim(),
        phone: phone.trim(),
        address: address.trim(),
        isPopular,
      });
    }

    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Showroom & Inspection Galleries ({locations.length})
          </h2>
          <p className="text-xs text-white/50">
            Physical business locations where clients inspect vehicles, luxury watches, and sign deeds
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md shadow-[#C5A059]/15 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Showroom Branch</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {locations.map((loc) => {
          const count = listings.filter((l) => l.location.city.toLowerCase() === loc.city.toLowerCase()).length;

          return (
            <div
              key={loc.id}
              className="bg-[#141414] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-[#C5A059]/30 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] flex items-center justify-center">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white group-hover:text-[#C5A059] transition-colors">
                        {loc.city}
                      </h3>
                      <span className="text-[11px] text-white/50">{loc.area}, {loc.country}</span>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/70 font-mono">
                    {count} items
                  </span>
                </div>

                <div className="space-y-2 text-xs text-white/60 mb-4 bg-[#0A0A0A] p-3 rounded-xl border border-white/5">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                    <span className="text-[11px]">{loc.address || 'Executive Center'}</span>
                  </div>
                  {loc.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span className="text-[11px] font-mono">{loc.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-[#C5A059] font-medium">
                  {loc.isPopular ? '★ Primary Gallery' : 'Secondary Branch'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(loc)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Delete location "${loc.city}"?`)) {
                        deleteLocation(loc.id);
                      }
                    }}
                    className="p-1.5 rounded-lg bg-red-950/30 hover:bg-red-900 border border-red-500/20 text-red-400 hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-serif text-white font-normal">
                {editingLocId ? 'Edit Showroom Facility' : 'Add Showroom Facility'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  City Name <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Islamabad, Lahore, Dubai"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Sector / District
                </label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Blue Area, DHA Phase 6, Downtown"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Facility Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Meridian Executive Tower, Ground Floor"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Direct Phone / Concierge
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 51 884 9000"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  checked={isPopular}
                  onChange={(e) => setIsPopular(e.target.checked)}
                  className="w-4 h-4 rounded text-[#C5A059] accent-[#C5A059] cursor-pointer"
                />
                <span className="text-white/80">Primary Flagship Location</span>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#C5A059] text-black font-bold uppercase tracking-wider hover:bg-[#d4ae65] cursor-pointer"
                >
                  Save Location
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
