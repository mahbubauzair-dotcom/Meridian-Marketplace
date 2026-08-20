import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ListingCard } from '../listings/ListingCard';
import { CATEGORY_FILTERS } from '../../utils/filterConfig';
import { CategoryId } from '../../types';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  LayoutGrid,
  List as ListIcon,
  RotateCcw,
  Sparkles,
  Filter,
  Check,
  Building2,
  Car,
  Smartphone,
  MapPin,
} from 'lucide-react';

export const BrowseView: React.FC = () => {
  const {
    categories,
    locations,
    filterState,
    setFilterState,
    resetFilters,
    filteredListings,
    filterDrawerOpen,
    setFilterDrawerOpen,
  } = useMarketplace();

  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  const selectedCategoryObj = categories.find((c) => c.id === filterState.categoryId);
  const activeCategoryFilters = filterState.categoryId && filterState.categoryId !== 'all'
    ? CATEGORY_FILTERS[filterState.categoryId] || []
    : [];

  const handleCategorySelect = (catId: CategoryId | 'all') => {
    setFilterState((prev) => ({
      ...prev,
      categoryId: catId,
      subcategoryId: 'all',
      specs: {},
    }));
  };

  const handleSubcategorySelect = (subId: string) => {
    setFilterState((prev) => ({
      ...prev,
      subcategoryId: subId,
    }));
  };

  const handleCitySelect = (city: string) => {
    setFilterState((prev) => ({
      ...prev,
      city,
    }));
  };

  const handleConditionSelect = (condition: string) => {
    setFilterState((prev) => ({
      ...prev,
      condition,
    }));
  };

  const handleSpecCheckboxToggle = (specKey: string, optionVal: string) => {
    setFilterState((prev) => {
      const currentVal = prev.specs[specKey];
      let updatedList: string[] = [];

      if (Array.isArray(currentVal)) {
        if (currentVal.includes(optionVal)) {
          updatedList = currentVal.filter((v) => v !== optionVal);
        } else {
          updatedList = [...currentVal, optionVal];
        }
      } else if (typeof currentVal === 'string' && currentVal.length > 0) {
        if (currentVal === optionVal) {
          updatedList = [];
        } else {
          updatedList = [currentVal, optionVal];
        }
      } else {
        updatedList = [optionVal];
      }

      return {
        ...prev,
        specs: {
          ...prev.specs,
          [specKey]: updatedList,
        },
      };
    });
  };

  const isSpecOptionChecked = (specKey: string, optionVal: string): boolean => {
    const currentVal = filterState.specs[specKey];
    if (Array.isArray(currentVal)) {
      return currentVal.includes(optionVal);
    }
    if (typeof currentVal === 'string') {
      return currentVal === optionVal;
    }
    return false;
  };

  // Count active filter pills
  const activeFiltersList: { label: string; onRemove: () => void }[] = [];

  if (filterState.searchQuery) {
    activeFiltersList.push({
      label: `Keyword: "${filterState.searchQuery}"`,
      onRemove: () => setFilterState((prev) => ({ ...prev, searchQuery: '' })),
    });
  }

  if (filterState.categoryId && filterState.categoryId !== 'all') {
    activeFiltersList.push({
      label: `Category: ${selectedCategoryObj?.name || filterState.categoryId}`,
      onRemove: () => handleCategorySelect('all'),
    });
  }

  if (filterState.subcategoryId && filterState.subcategoryId !== 'all') {
    const subObj = selectedCategoryObj?.subcategories.find((s) => s.id === filterState.subcategoryId);
    activeFiltersList.push({
      label: `Sub: ${subObj?.name || filterState.subcategoryId}`,
      onRemove: () => handleSubcategorySelect('all'),
    });
  }

  if (filterState.city && filterState.city !== 'all') {
    activeFiltersList.push({
      label: `City: ${filterState.city}`,
      onRemove: () => handleCitySelect('all'),
    });
  }

  if (filterState.condition && filterState.condition !== 'all') {
    activeFiltersList.push({
      label: `Condition: ${filterState.condition}`,
      onRemove: () => handleConditionSelect('all'),
    });
  }

  if (filterState.onlyFeatured) {
    activeFiltersList.push({
      label: 'Only Featured',
      onRemove: () => setFilterState((prev) => ({ ...prev, onlyFeatured: false })),
    });
  }

  if (filterState.allowsViewingOnly) {
    activeFiltersList.push({
      label: 'Allows Appointment / Viewing',
      onRemove: () => setFilterState((prev) => ({ ...prev, allowsViewingOnly: false })),
    });
  }

  // Add specs filters to pills
  Object.entries(filterState.specs).forEach(([key, val]) => {
    if (Array.isArray(val) && val.length > 0) {
      val.forEach((item) => {
        activeFiltersList.push({
          label: `${key}: ${item}`,
          onRemove: () => handleSpecCheckboxToggle(key, item),
        });
      });
    }
  });

  // Filter Sidebar Content Component (Shared between desktop and mobile drawer)
  const FilterSidebarContent = () => (
    <div className="space-y-6 text-[#E5E5E5]">
      
      {/* 1. Category Selector */}
      <div className="pb-5 border-b border-white/10">
        <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3">
          Department
        </h3>
        <div className="space-y-1">
          <button
            onClick={() => handleCategorySelect('all')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
              filterState.categoryId === 'all' || !filterState.categoryId
                ? 'bg-[#C5A059]/15 text-[#C5A059] font-bold border border-[#C5A059]/30'
                : 'text-white/70 hover:bg-white/5'
            }`}
          >
            <span>All Departments</span>
          </button>

          {categories.map((cat) => (
            <div key={cat.id}>
              <button
                onClick={() => handleCategorySelect(cat.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  filterState.categoryId === cat.id
                    ? 'bg-[#C5A059]/15 text-[#C5A059] font-bold border border-[#C5A059]/30'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-[10px] bg-white/5 text-white/60 px-2 py-0.5 rounded-full font-bold">
                  {cat.listingCount}
                </span>
              </button>

              {/* Subcategories list when selected */}
              {filterState.categoryId === cat.id && cat.subcategories.length > 0 && (
                <div className="pl-4 pr-1 py-1 space-y-1 mt-1 border-l-2 border-[#C5A059]/40 ml-2">
                  <button
                    onClick={() => handleSubcategorySelect('all')}
                    className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer ${
                      filterState.subcategoryId === 'all' || !filterState.subcategoryId
                        ? 'text-[#C5A059] font-bold'
                        : 'text-white/40 hover:text-white/80'
                    }`}
                  >
                    • All {cat.name}
                  </button>
                  {cat.subcategories.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleSubcategorySelect(sub.id)}
                      className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer ${
                        filterState.subcategoryId === sub.id
                          ? 'text-[#C5A059] font-bold bg-[#C5A059]/10'
                          : 'text-white/40 hover:text-white/80'
                      }`}
                    >
                      • {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Location / City */}
      <div className="pb-5 border-b border-white/10">
        <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3">
          Location / City
        </h3>
        <select
          value={filterState.city || 'all'}
          onChange={(e) => handleCitySelect(e.target.value)}
          className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-white/10 bg-[#0D0D0D] text-white focus:bg-black focus:border-[#C5A059] focus:outline-none cursor-pointer"
        >
          <option value="all" className="bg-[#161616] text-white">All Cities & Regions</option>
          {locations.map((loc) => (
            <option key={loc.id} value={loc.city} className="bg-[#161616] text-white">
              {loc.city}, {loc.country} ({loc.listingCount})
            </option>
          ))}
        </select>
      </div>

      {/* 3. Condition */}
      <div className="pb-5 border-b border-white/10">
        <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3">
          Item Condition
        </h3>
        <div className="space-y-1.5 text-xs">
          {['all', 'Brand New', 'Like New', 'Excellent', 'Good'].map((cond) => (
            <label key={cond} className="flex items-center gap-2 cursor-pointer select-none text-white/70 hover:text-white">
              <input
                type="radio"
                name="condition-filter"
                checked={filterState.condition === cond || (!filterState.condition && cond === 'all')}
                onChange={() => handleConditionSelect(cond)}
                className="text-[#C5A059] focus:ring-[#C5A059] w-3.5 h-3.5 bg-black border-white/20"
              />
              <span className="font-medium">{cond === 'all' ? 'Any Condition' : cond}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. Category-Specific Dynamic Filters */}
      {activeCategoryFilters.length > 0 && (
        <div className="pb-5 border-b border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-[#C5A059]">
              {selectedCategoryObj?.name} Specifications
            </h3>
          </div>

          {activeCategoryFilters.map((group) => (
            <div key={group.key} className="space-y-2">
              <span className="text-[11px] font-bold text-white/80 block">
                {group.label}
              </span>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {group.options.map((opt) => {
                  const checked = isSpecOptionChecked(group.key, opt);
                  return (
                    <label
                      key={opt}
                      className="flex items-center gap-2 text-xs text-white/60 hover:text-white cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleSpecCheckboxToggle(group.key, opt)}
                        className="rounded text-[#C5A059] focus:ring-[#C5A059] w-3.5 h-3.5 border-white/20 bg-black"
                      />
                      <span className={checked ? 'font-bold text-[#C5A059]' : ''}>{opt}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. Special Flags */}
      <div className="pb-5 border-b border-white/10 space-y-2">
        <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
          Special Options
        </h3>
        
        <label className="flex items-center gap-2 text-xs text-white/70 hover:text-white cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filterState.onlyFeatured || false}
            onChange={(e) => setFilterState((prev) => ({ ...prev, onlyFeatured: e.target.checked }))}
            className="rounded text-[#C5A059] focus:ring-[#C5A059] w-3.5 h-3.5 border-white/20 bg-black"
          />
          <span>Featured Assets Only</span>
        </label>

        <label className="flex items-center gap-2 text-xs text-white/70 hover:text-white cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filterState.allowsViewingOnly || false}
            onChange={(e) => setFilterState((prev) => ({ ...prev, allowsViewingOnly: e.target.checked }))}
            className="rounded text-[#C5A059] focus:ring-[#C5A059] w-3.5 h-3.5 border-white/20 bg-black"
          />
          <span>Showroom Viewing Available</span>
        </label>
      </div>

      {/* Clear Filters button */}
      <button
        onClick={resetFilters}
        className="w-full py-2 px-3 rounded-xl border border-white/10 hover:bg-white/5 text-white/70 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5 text-[#C5A059]" />
        <span>Reset All Filters</span>
      </button>

    </div>
  );

  return (
    <div id="browse-inventory-view" className="bg-[#0A0A0A] min-h-screen py-8 sm:py-12 text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP SEARCH & STATS BAR */}
        <div className="bg-[#161616] rounded-2xl p-5 sm:p-6 border border-white/10 shadow-xl mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search query input */}
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="browse-search-input"
                type="text"
                value={filterState.searchQuery}
                onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Search across title, specs, SKU, location..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-white/10 bg-[#0D0D0D] text-white placeholder-white/30 focus:bg-black focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
              />
              {filterState.searchQuery && (
                <button
                  onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Controls: Sort & Layout */}
            <div className="flex items-center justify-between sm:justify-end gap-3">
              
              {/* Mobile filter button */}
              <button
                id="open-mobile-filters-btn"
                onClick={() => setFilterDrawerOpen(true)}
                className="lg:hidden px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer border border-white/10"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Filters {activeFiltersList.length > 0 ? `(${activeFiltersList.length})` : ''}</span>
              </button>

              {/* Sort selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white/40 uppercase tracking-[0.15em] hidden sm:inline">
                  Sort:
                </span>
                <select
                  id="browse-sort-select"
                  value={filterState.sortBy}
                  onChange={(e) => setFilterState((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                  className="px-3 py-2 text-xs font-bold text-white/90 rounded-xl border border-white/10 bg-[#0D0D0D] focus:bg-black focus:border-[#C5A059] focus:outline-none cursor-pointer"
                >
                  <option value="recommended" className="bg-[#161616] text-white">Recommended</option>
                  <option value="newest" className="bg-[#161616] text-white">Newest Additions</option>
                  <option value="price_asc" className="bg-[#161616] text-white">Price: Low to High</option>
                  <option value="price_desc" className="bg-[#161616] text-white">Price: High to Low</option>
                  <option value="popular" className="bg-[#161616] text-white">Most Viewed</option>
                </select>
              </div>

              {/* Layout switcher */}
              <div className="hidden sm:flex items-center bg-white/5 p-1 rounded-xl border border-white/10">
                <button
                  id="layout-grid-btn"
                  onClick={() => setLayoutMode('grid')}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    layoutMode === 'grid'
                      ? 'bg-[#C5A059] text-black shadow-xs'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  id="layout-list-btn"
                  onClick={() => setLayoutMode('list')}
                  aria-label="List view"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    layoutMode === 'list'
                      ? 'bg-[#C5A059] text-black shadow-xs'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  <ListIcon className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

          {/* ACTIVE FILTER PILLS */}
          {activeFiltersList.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-white/40 mr-1 uppercase tracking-wider text-[10px]">Active Filters:</span>
              {activeFiltersList.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 px-2.5 py-1 rounded-lg"
                >
                  <span>{item.label}</span>
                  <button
                    onClick={item.onRemove}
                    aria-label={`Remove filter ${item.label}`}
                    className="p-0.5 hover:bg-[#C5A059]/20 rounded-full cursor-pointer text-[#C5A059]"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}

              <button
                onClick={resetFilters}
                className="text-xs font-bold text-rose-400 hover:text-rose-300 ml-2 cursor-pointer underline underline-offset-2"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* MAIN LAYOUT: SIDEBAR + RESULTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* DESKTOP FILTER SIDEBAR (LEFT) */}
          <aside className="hidden lg:block lg:col-span-3 bg-[#161616] rounded-2xl p-6 border border-white/10 shadow-xl h-fit sticky top-24">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#C5A059]" />
                <h2 className="font-serif font-medium text-base text-white">
                  Filter Catalog
                </h2>
              </div>
              {activeFiltersList.length > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-[#C5A059] font-bold hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <FilterSidebarContent />
          </aside>

          {/* RESULTS AREA (RIGHT) */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Header info */}
            <div className="flex items-center justify-between">
              <h1 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-tight">
                {selectedCategoryObj ? selectedCategoryObj.name : 'All Verified Showroom Assets'}
                <span className="text-xs font-normal text-white/40 ml-2 font-sans">
                  ({filteredListings.length} {filteredListings.length === 1 ? 'asset' : 'assets'})
                </span>
              </h1>
            </div>

            {/* LISTINGS CONTAINER */}
            {filteredListings.length > 0 ? (
              <div
                className={
                  layoutMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-4'
                }
              >
                {filteredListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} layout={layoutMode} />
                ))}
              </div>
            ) : (
              /* EMPTY STATE */
              <div id="browse-empty-state" className="bg-[#161616] rounded-2xl p-12 text-center border border-white/10 shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-[#C5A059] flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-[#C5A059]" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white mb-2">
                  No matching assets found
                </h3>
                <p className="text-xs sm:text-sm text-white/50 max-w-md mx-auto mb-6">
                  We couldn't find any showroom listings matching your selected combination of filters or keyword.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-widest shadow-md transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-black" />
                  <span>Clear All Filters</span>
                </button>
              </div>
            )}

          </main>
        </div>

      </div>

      {/* MOBILE FILTER DRAWER MODAL */}
      {filterDrawerOpen && (
        <div id="mobile-filter-drawer" className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setFilterDrawerOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer container */}
          <div className="relative ml-auto w-full max-w-xs sm:max-w-md bg-[#161616] text-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between z-10 border-l border-white/10">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
                  <h3 className="font-serif text-base text-white">Filters</h3>
                </div>
                <button
                  onClick={() => setFilterDrawerOpen(false)}
                  className="p-1 rounded-lg text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <FilterSidebarContent />
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex gap-2">
              <button
                onClick={resetFilters}
                className="flex-1 py-3 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 font-bold text-xs uppercase tracking-wider"
              >
                Reset
              </button>
              <button
                onClick={() => setFilterDrawerOpen(false)}
                className="flex-1 py-3 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md"
              >
                Show Results ({filteredListings.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
