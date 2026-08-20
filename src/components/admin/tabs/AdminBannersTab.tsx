import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Banner } from '../../../types';
import {
  Image as ImageIcon,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  ExternalLink,
  Eye,
  Layers,
  Sparkles,
} from 'lucide-react';

export const AdminBannersTab: React.FC = () => {
  const {
    banners,
    createBanner,
    updateBanner,
    deleteBanner,
    settings,
    updateSettings,
  } = useMarketplace();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);

  // Form
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [tag, setTag] = useState('Exclusive Direct Inventory');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('/browse?category=motors');
  const [buttonText, setButtonText] = useState('Explore Showroom');
  const [isActive, setIsActive] = useState(true);

  const handleOpenAdd = () => {
    setEditingBannerId(null);
    setTitle('Direct Luxury Automotive & Real Estate Storefront');
    setSubtitle('Experience single-seller verified transparency with direct inspection reports and immediate delivery.');
    setTag('VIP Direct Catalog');
    setImageUrl('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=85');
    setLinkUrl('/browse');
    setButtonText('View Collection');
    setIsActive(true);
    setModalOpen(true);
  };

  const handleOpenEdit = (b: Banner) => {
    setEditingBannerId(b.id);
    setTitle(b.title);
    setSubtitle(b.subtitle || '');
    setTag(b.tag || 'Direct Store');
    setImageUrl(b.imageUrl);
    setLinkUrl(b.linkUrl);
    setButtonText(b.buttonText || 'Explore');
    setIsActive(b.isActive);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;

    if (editingBannerId) {
      updateBanner(editingBannerId, {
        title: title.trim(),
        subtitle: subtitle.trim(),
        tag: tag.trim(),
        imageUrl: imageUrl.trim(),
        linkUrl: linkUrl.trim(),
        buttonText: buttonText.trim(),
        isActive,
      });
    } else {
      createBanner({
        title: title.trim(),
        subtitle: subtitle.trim(),
        tag: tag.trim(),
        imageUrl: imageUrl.trim(),
        linkUrl: linkUrl.trim(),
        buttonText: buttonText.trim(),
        isActive,
        order: banners.length + 1,
      });
    }

    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Hero Banners & Storefront CMS ({banners.length})
          </h2>
          <p className="text-xs text-white/50">
            Customize homepage carousel banners, promotional badges, and visual marketing campaigns
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md shadow-[#C5A059]/15 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Hero Banner</span>
        </button>
      </div>

      {/* Grid of Banners */}
      <div className="space-y-4">
        {banners.map((b) => (
          <div
            key={b.id}
            className="bg-[#141414] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center gap-5 hover:border-[#C5A059]/30 transition-all group"
          >
            <div className="relative w-full md:w-72 h-40 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black">
              <img src={b.imageUrl} alt={b.title} className="w-full h-full object-cover" />
              {b.tag && (
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#C5A059] text-black text-[9px] font-bold uppercase tracking-wider">
                  {b.tag}
                </div>
              )}
              {!b.isActive && (
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-white/70 text-xs font-semibold uppercase">
                  Inactive
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                    b.isActive
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {b.isActive ? 'Active on Storefront' : 'Draft / Paused'}
                </span>
                <span className="text-[10px] text-white/40 font-mono">Order: #{b.order}</span>
              </div>

              <h3 className="text-base font-serif font-normal text-white">{b.title}</h3>
              <p className="text-xs text-white/60 line-clamp-2">{b.subtitle}</p>

              <div className="flex items-center gap-3 text-xs text-[#C5A059] pt-1">
                <span>CTA: <strong>{b.buttonText}</strong></span>
                <span>&bull;</span>
                <span className="text-white/40 font-mono">{b.linkUrl}</span>
              </div>
            </div>

            <div className="flex md:flex-col items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => updateBanner(b.id, { isActive: !b.isActive })}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  b.isActive
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {b.isActive ? 'Active' : 'Enable'}
              </button>

              <button
                type="button"
                onClick={() => handleOpenEdit(b)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (confirm(`Delete banner "${b.title}"?`)) {
                    deleteBanner(b.id);
                  }
                }}
                className="p-2 rounded-lg bg-red-950/30 hover:bg-red-900 border border-red-500/20 text-red-400 hover:text-white cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-serif text-white font-normal">
                {editingBannerId ? 'Edit Hero Banner' : 'Create New Hero Banner'}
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
                  Banner Headline Title <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Certified Land Cruiser Collection & Luxury Estates"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Subtitle / Promo Text
                </label>
                <textarea
                  rows={2}
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. Direct showroom units with 150-point inspection documentation..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                    Eyebrow Tag
                  </label>
                  <input
                    type="text"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    placeholder="e.g. Verified Stock"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                    Button CTA Text
                  </label>
                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    placeholder="e.g. Browse Showroom"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Target Destination Link
                </label>
                <input
                  type="text"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="/browse or /browse?category=motors"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Image URL <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded text-[#C5A059] accent-[#C5A059] cursor-pointer"
                />
                <span className="text-white/80">Publish live on storefront carousel</span>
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
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
