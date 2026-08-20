import React, { useState, useMemo } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Listing, CategoryId } from '../../../types';
import { formatPrice, formatRelativeDate } from '../../../utils/formatters';
import {
  Search,
  Plus,
  Filter,
  Edit2,
  Trash2,
  Copy,
  ExternalLink,
  Star,
  Eye,
  Heart,
  MessageSquare,
  Sliders,
  CheckSquare,
  Square,
  ArrowUpDown,
  Download,
  AlertCircle,
  MoreVertical,
  Layers,
} from 'lucide-react';

interface AdminListingsTabProps {
  onOpenAddListing: () => void;
  onOpenEditListing: (id: string) => void;
}

export const AdminListingsTab: React.FC<AdminListingsTabProps> = ({
  onOpenAddListing,
  onOpenEditListing,
}) => {
  const {
    listings,
    deleteListing,
    duplicateListing,
    updateListing,
    bulkUpdateListingsStatus,
    bulkDeleteListings,
    bulkFeatureListings,
    categories,
    locations,
    activeCurrency,
    settings,
    navigateToListing,
  } = useMarketplace();

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [featuredFilter, setFeaturedFilter] = useState<string>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date_desc' | 'date_asc' | 'price_desc' | 'price_asc' | 'views_desc'>('date_desc');

  // Selected for Bulk Actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filtered & Sorted Listings
  const processedListings = useMemo(() => {
    return listings
      .filter((item) => {
        if (categoryFilter !== 'all' && item.categoryId !== categoryFilter) return false;
        if (statusFilter !== 'all' && item.status !== statusFilter) return false;
        if (featuredFilter === 'featured' && !item.isFeatured) return false;
        if (featuredFilter === 'standard' && item.isFeatured) return false;
        if (cityFilter !== 'all' && item.location.city.toLowerCase() !== cityFilter.toLowerCase()) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchSku = item.sku.toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);
          const matchCity = item.location.city.toLowerCase().includes(q);
          if (!matchTitle && !matchSku && !matchDesc && !matchCity) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'date_desc') return new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime();
        if (sortBy === 'date_asc') return new Date(a.datePosted).getTime() - new Date(b.datePosted).getTime();
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'views_desc') return (b.viewsCount || 0) - (a.viewsCount || 0);
        return 0;
      });
  }, [listings, categoryFilter, statusFilter, featuredFilter, cityFilter, searchQuery, sortBy]);

  const totalPages = Math.ceil(processedListings.length / itemsPerPage) || 1;
  const paginatedListings = processedListings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Selection helpers
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.length === paginatedListings.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedListings.map((l) => l.id));
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'SKU', 'Title', 'Category', 'Price', 'Currency', 'Condition', 'City', 'Status', 'Featured', 'Views'];
    const rows = (selectedIds.length > 0 ? listings.filter((l) => selectedIds.includes(l.id)) : listings).map((l) => [
      l.id,
      l.sku,
      `"${l.title.replace(/"/g, '""')}"`,
      l.categoryId,
      l.price,
      l.currency,
      l.condition,
      l.location.city,
      l.status,
      l.isFeatured ? 'Yes' : 'No',
      l.viewsCount || 0,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `meridian_inventory_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5">
      {/* 1. Header with Add CTA & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Inventory Catalog ({listings.length} items)
          </h2>
          <p className="text-xs text-white/50">
            Publish, edit specifications, set pricing tiers, and audit direct showroom assets
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={onOpenAddListing}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md shadow-[#C5A059]/15 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Listing</span>
          </button>
        </div>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by title, SKU, model, or showroom location..."
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none transition-colors"
            />
          </div>

          {/* Department Filter */}
          <div className="w-full md:w-48">
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#161616]">All Departments</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id} className="bg-[#161616]">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="w-full md:w-36">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#161616]">All Statuses</option>
              <option value="active" className="bg-[#161616]">Active</option>
              <option value="sold" className="bg-[#161616]">Sold</option>
              <option value="draft" className="bg-[#161616]">Draft</option>
              <option value="pending" className="bg-[#161616]">Pending</option>
              <option value="archived" className="bg-[#161616]">Archived</option>
            </select>
          </div>

          {/* Featured Filter */}
          <div className="w-full md:w-36">
            <select
              value={featuredFilter}
              onChange={(e) => {
                setFeaturedFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#161616]">All Highlights</option>
              <option value="featured" className="bg-[#161616]">Featured Only</option>
              <option value="standard" className="bg-[#161616]">Standard Only</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="w-full md:w-44">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
            >
              <option value="date_desc" className="bg-[#161616]">Newest Added</option>
              <option value="date_asc" className="bg-[#161616]">Oldest Added</option>
              <option value="price_desc" className="bg-[#161616]">Highest Price</option>
              <option value="price_asc" className="bg-[#161616]">Lowest Price</option>
              <option value="views_desc" className="bg-[#161616]">Most Views</option>
            </select>
          </div>
        </div>

        {/* Bulk Actions Bar (when items selected) */}
        {selectedIds.length > 0 && (
          <div className="p-3 rounded-xl bg-[#1D1D1D] border border-[#C5A059]/40 flex flex-wrap items-center justify-between gap-3 animate-in fade-in duration-150">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059]">
              <CheckSquare className="w-4 h-4" />
              <span>{selectedIds.length} listings selected</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => bulkUpdateListingsStatus(selectedIds, 'active')}
                className="px-2.5 py-1 rounded bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900 transition-colors cursor-pointer"
              >
                Set Active
              </button>
              <button
                type="button"
                onClick={() => bulkUpdateListingsStatus(selectedIds, 'sold')}
                className="px-2.5 py-1 rounded bg-amber-950/70 border border-amber-500/40 text-amber-300 hover:bg-amber-900 transition-colors cursor-pointer"
              >
                Mark Sold
              </button>
              <button
                type="button"
                onClick={() => bulkUpdateListingsStatus(selectedIds, 'draft')}
                className="px-2.5 py-1 rounded bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                Set Draft
              </button>
              <button
                type="button"
                onClick={() => bulkFeatureListings(selectedIds, true)}
                className="px-2.5 py-1 rounded bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] hover:bg-[#C5A059]/40 transition-colors cursor-pointer"
              >
                Feature
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Permanently delete ${selectedIds.length} listings?`)) {
                    bulkDeleteListings(selectedIds);
                    setSelectedIds([]);
                  }
                }}
                className="px-2.5 py-1 rounded bg-red-950/70 border border-red-500/40 text-red-300 hover:bg-red-900 transition-colors cursor-pointer"
              >
                Delete Selected
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="px-2 py-1 text-white/50 hover:text-white text-xs cursor-pointer ml-1"
              >
                Deselect
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Listings Data Table */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#101010] border-b border-white/10 text-[10px] font-bold text-white/40 uppercase tracking-wider">
                <th className="py-3 px-4 w-10">
                  <button
                    type="button"
                    onClick={handleToggleSelectAll}
                    className="text-white/40 hover:text-white cursor-pointer"
                  >
                    {selectedIds.length === paginatedListings.length && paginatedListings.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-[#C5A059]" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="py-3 px-2">Item Asset</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Price</th>
                <th className="py-3 px-3">Showroom / City</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Metrics</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {paginatedListings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-white/40">
                    <p className="text-sm font-semibold">No listings found matching filters.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setCategoryFilter('all');
                        setStatusFilter('all');
                        setFeaturedFilter('all');
                        setCityFilter('all');
                      }}
                      className="mt-2 text-xs text-[#C5A059] hover:underline cursor-pointer"
                    >
                      Clear all filters
                    </button>
                  </td>
                </tr>
              ) : (
                paginatedListings.map((item) => {
                  const isSelected = selectedIds.includes(item.id);
                  const isSold = item.status === 'sold';
                  const isDraft = item.status === 'draft';

                  return (
                    <tr
                      key={item.id}
                      className={`hover:bg-white/[0.02] transition-colors ${
                        isSelected ? 'bg-[#C5A059]/5' : ''
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleSelect(item.id)}
                          className="text-white/40 hover:text-white cursor-pointer"
                        >
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-[#C5A059]" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>

                      {/* Photo & Title */}
                      <td className="py-3.5 px-2 max-w-[280px]">
                        <div className="flex items-center gap-3">
                          <div className="relative w-14 h-12 rounded-lg overflow-hidden border border-white/10 bg-black shrink-0">
                            <img
                              src={item.images[0]}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                            {item.isFeatured && (
                              <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#C5A059] flex items-center justify-center rounded-bl text-black">
                                <Star className="w-2.5 h-2.5 fill-black" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-white truncate hover:text-[#C5A059] transition-colors cursor-pointer"
                              onClick={() => onOpenEditListing(item.id)}
                            >
                              {item.title}
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-white/40 font-mono mt-0.5">
                              <span className="text-[#C5A059]">{item.sku}</span>
                              <span>&bull;</span>
                              <span>{item.condition}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/5 text-white/70 border border-white/10 uppercase tracking-wider">
                          {item.categoryId}
                        </span>
                        <div className="text-[10px] text-white/40 mt-0.5 truncate">
                          {item.subcategoryId}
                        </div>
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-3">
                        <div className="font-bold font-mono text-white text-xs">
                          {formatPrice(item.price, item.currency, settings.currencyRates)}
                        </div>
                        <div className="text-[10px] text-white/40 capitalize">
                          {item.priceType}
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-3.5 px-3">
                        <div className="text-white/80 font-medium">{item.location.city}</div>
                        <div className="text-[10px] text-white/40 truncate max-w-[120px]">
                          {item.location.area}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                            item.status === 'active'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                              : item.status === 'sold'
                              ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                              : item.status === 'draft'
                              ? 'bg-zinc-800 text-zinc-300 border border-white/10'
                              : 'bg-blue-950 text-blue-300 border border-blue-500/30'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      {/* Metrics */}
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-3 text-[11px] text-white/50">
                          <span className="flex items-center gap-1" title="Views">
                            <Eye className="w-3 h-3 text-white/30" />
                            {item.viewsCount || 0}
                          </span>
                          <span className="flex items-center gap-1" title="Favorites">
                            <Heart className="w-3 h-3 text-rose-400/50" />
                            {item.favoritesCount || 0}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Featured toggle */}
                          <button
                            type="button"
                            onClick={() => updateListing(item.id, { isFeatured: !item.isFeatured })}
                            title={item.isFeatured ? 'Unfeature' : 'Mark as Featured'}
                            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                              item.isFeatured
                                ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#C5A059]'
                                : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${item.isFeatured ? 'fill-[#C5A059]' : ''}`} />
                          </button>

                          {/* Duplicate */}
                          <button
                            type="button"
                            onClick={() => duplicateListing(item.id)}
                            title="Duplicate listing"
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit */}
                          <button
                            type="button"
                            onClick={() => onOpenEditListing(item.id)}
                            title="Edit listing details"
                            className="p-1.5 rounded-lg bg-[#C5A059]/15 hover:bg-[#C5A059] text-[#C5A059] hover:text-black transition-colors cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          {/* View in Store */}
                          <button
                            type="button"
                            onClick={() => navigateToListing(item.slug)}
                            title="View public page"
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
                                deleteListing(item.id);
                              }
                            }}
                            title="Delete listing"
                            className="p-1.5 rounded-lg bg-red-950/30 hover:bg-red-900 border border-red-500/20 text-red-400 hover:text-white transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-5 py-4 bg-[#101010] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>
            Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
            {Math.min(currentPage * itemsPerPage, processedListings.length)} of{' '}
            {processedListings.length} entries
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer ${
                  currentPage === pageNum
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {pageNum}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
