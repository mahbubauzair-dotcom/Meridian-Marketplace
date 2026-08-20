import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Category, CategoryId } from '../../../types';
import {
  Layers,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Package,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const AdminCategoriesTab: React.FC = () => {
  const {
    categories,
    createCategory,
    updateCategory,
    deleteCategory,
    listings,
  } = useMarketplace();

  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Form
  const [formName, setFormName] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formIcon, setFormIcon] = useState('Layers');
  const [formImage, setFormImage] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formIsPopular, setFormIsPopular] = useState(false);
  const [formSubcategories, setFormSubcategories] = useState<string[]>([]);
  const [newSubInput, setNewSubInput] = useState('');

  const handleOpenAdd = () => {
    setEditingCatId(null);
    setFormName('');
    setFormSlug('');
    setFormIcon('Layers');
    setFormImage('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80');
    setFormDescription('Curated luxury department verified by direct showroom experts.');
    setFormIsPopular(true);
    setFormSubcategories(['General', 'Premium Collection']);
    setModalOpen(true);
  };

  const handleOpenEdit = (cat: Category) => {
    setEditingCatId(cat.id);
    setFormName(cat.name);
    setFormSlug(cat.slug);
    setFormIcon(cat.icon);
    setFormImage(cat.image);
    setFormDescription(cat.description || '');
    setFormIsPopular(cat.isPopular);
    setFormSubcategories(cat.subcategories.map((s) => s.name));
    setModalOpen(true);
  };

  const handleAddSubcategory = () => {
    if (!newSubInput.trim()) return;
    if (!formSubcategories.includes(newSubInput.trim())) {
      setFormSubcategories([...formSubcategories, newSubInput.trim()]);
    }
    setNewSubInput('');
  };

  const handleRemoveSubcategory = (name: string) => {
    setFormSubcategories(formSubcategories.filter((s) => s !== name));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const subcategoryObjects = formSubcategories.map((s, idx) => ({
      id: s.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: s,
      slug: s.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    }));

    if (editingCatId) {
      updateCategory(editingCatId, {
        name: formName.trim(),
        slug: formSlug.trim() || formName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        icon: formIcon,
        image: formImage,
        description: formDescription,
        isPopular: formIsPopular,
        subcategories: subcategoryObjects,
      });
    } else {
      createCategory({
        name: formName.trim(),
        slug: formSlug.trim() || formName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        icon: formIcon,
        image: formImage,
        description: formDescription,
        isPopular: formIsPopular,
        subcategories: subcategoryObjects,
      });
    }

    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Categories & Departments ({categories.length})
          </h2>
          <p className="text-xs text-white/50">
            Structure your direct single-seller catalog, organize subcategories and storefront icons
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md shadow-[#C5A059]/15 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Department</span>
        </button>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const count = listings.filter((l) => l.categoryId === cat.id).length;

          return (
            <div
              key={cat.id}
              className="bg-[#141414] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-[#C5A059]/30 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-12 h-12 rounded-xl object-cover border border-white/10"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-white group-hover:text-[#C5A059] transition-colors">
                        {cat.name}
                      </h3>
                      <span className="text-[11px] text-white/40 font-mono">/{cat.slug}</span>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/70 font-mono">
                    {count} items
                  </span>
                </div>

                <p className="text-xs text-white/50 mb-3 line-clamp-2">
                  {cat.description || 'Verified department catalog for direct showroom buyer inspection.'}
                </p>

                {/* Subcategories preview */}
                <div className="space-y-1 mb-4">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">
                    Subcategories ({cat.subcategories.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.subcategories.slice(0, 4).map((sub) => (
                      <span
                        key={sub.id}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] text-white/60"
                      >
                        {sub.name}
                      </span>
                    ))}
                    {cat.subcategories.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-white/40">
                        +{cat.subcategories.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-[#C5A059] font-medium">
                  {cat.isPopular ? '★ Featured on Homepage' : 'Standard Catalog'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(cat)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (count > 0) {
                        alert(`Cannot delete "${cat.name}" while ${count} active listings belong to it.`);
                        return;
                      }
                      if (confirm(`Delete category "${cat.name}"?`)) {
                        deleteCategory(cat.id);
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

      {/* Add / Edit Category Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-serif text-white font-normal">
                {editingCatId ? 'Edit Department Category' : 'Create New Department'}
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
                  Category Name <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Commercial Aircraft & Marine"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  placeholder="e.g. marine-aviation"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Banner Photo URL
                </label>
                <input
                  type="url"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Department Description
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              {/* Subcategories manager */}
              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1">
                  Manage Subcategories
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSubInput}
                    onChange={(e) => setNewSubInput(e.target.value)}
                    placeholder="New subcategory name..."
                    className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddSubcategory}
                    className="px-3 py-1.5 rounded-xl bg-[#C5A059] text-black font-bold text-xs uppercase cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formSubcategories.map((sub) => (
                    <span
                      key={sub}
                      className="px-2.5 py-1 rounded bg-[#1A1A1A] border border-white/10 text-white text-[11px] flex items-center gap-1.5"
                    >
                      <span>{sub}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSubcategory(sub)}
                        className="text-white/40 hover:text-red-400 cursor-pointer"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  checked={formIsPopular}
                  onChange={(e) => setFormIsPopular(e.target.checked)}
                  className="w-4 h-4 rounded text-[#C5A059] accent-[#C5A059] cursor-pointer"
                />
                <span className="text-white/80">Highlight as Popular Department on Homepage</span>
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
                  Save Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
