import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { CurrencyCode } from '../../types';
import {
  Search,
  Heart,
  Scale,
  User,
  ShieldCheck,
  Menu,
  X,
  Phone,
  MessageSquare,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  Building2,
  Lock,
  Layers,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    settings,
    currentView,
    setCurrentView,
    activeCurrency,
    setActiveCurrency,
    favorites,
    comparisonList,
    customerProfile,
    isCustomerLoggedIn,
    setIsCustomerLoggedIn,
    navigateToSearch,
    categories,
    navigateToCategory,
    isAdminMode,
    setIsAdminMode,
    setInquiryModalOpen,
    setInquiryTypeDefault,
    setInquiryTargetListing,
  } = useMarketplace();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [quickSearchInput, setQuickSearchInput] = useState('');

  const currencies: CurrencyCode[] = ['PKR', 'AED', 'USD', 'EUR'];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearchInput.trim()) {
      navigateToSearch(quickSearchInput.trim());
      setMobileMenuOpen(false);
    }
  };

  const handleOpenContactModal = () => {
    setInquiryTargetListing(null);
    setInquiryTypeDefault('general');
    setInquiryModalOpen(true);
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 text-[#E5E5E5] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-4">
          
          {/* LEFT: BRAND IDENTITY */}
          <div className="flex items-center gap-3">
            <button
              id="header-brand-logo-btn"
              onClick={() => {
                setCurrentView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-[#C5A059] flex items-center justify-center text-[#0A0A0A] shadow-md group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-5 h-5 text-[#0A0A0A]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif italic font-medium text-xl sm:text-2xl tracking-tight text-white group-hover:text-[#C5A059] transition-colors">
                    {settings.businessName.split(' ')[0]}
                  </span>
                  <span className="font-sans font-light text-lg sm:text-xl tracking-widest uppercase text-white/70">
                    {settings.businessName.split(' ').slice(1).join(' ')}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#C5A059] uppercase">
                    {settings.badgeText}
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* CENTER: DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-white/80">
            <button
              id="nav-home-btn"
              onClick={() => setCurrentView('home')}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                currentView === 'home'
                  ? 'text-[#C5A059] bg-[#C5A059]/10 font-bold'
                  : 'hover:text-[#C5A059] hover:bg-white/5'
              }`}
            >
              Home
            </button>

            <button
              id="nav-browse-btn"
              onClick={() => setCurrentView('browse')}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                currentView === 'browse'
                  ? 'text-[#C5A059] bg-[#C5A059]/10 font-bold'
                  : 'hover:text-[#C5A059] hover:bg-white/5'
              }`}
            >
              Browse
            </button>

            {/* CATEGORIES POPUP */}
            <div className="relative">
              <button
                id="nav-categories-dropdown-btn"
                onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
                onBlur={() => setTimeout(() => setCategoriesDropdownOpen(false), 200)}
                className="px-3 py-2 rounded-lg hover:text-[#C5A059] hover:bg-white/5 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Categories</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${categoriesDropdownOpen ? 'rotate-180 text-[#C5A059]' : ''}`} />
              </button>

              {categoriesDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-72 bg-[#161616] rounded-2xl shadow-2xl border border-white/10 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em] px-3 py-1.5">
                    Explore Departments
                  </div>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      id={`header-cat-${cat.id}`}
                      onClick={() => {
                        navigateToCategory(cat.id);
                        setCategoriesDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <span className="font-medium text-white/90 group-hover:text-[#C5A059] text-xs">
                        {cat.name}
                      </span>
                      <span className="text-[10px] bg-white/5 text-white/60 px-2 py-0.5 rounded-full group-hover:bg-[#C5A059]/20 group-hover:text-[#C5A059] font-bold">
                        {cat.listingCount}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              id="nav-about-btn"
              onClick={() => setCurrentView('about')}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                currentView === 'about'
                  ? 'text-[#C5A059] bg-[#C5A059]/10 font-bold'
                  : 'hover:text-[#C5A059] hover:bg-white/5'
              }`}
            >
              About
            </button>

            <button
              id="nav-contact-btn"
              onClick={() => setCurrentView('contact')}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                currentView === 'contact'
                  ? 'text-[#C5A059] bg-[#C5A059]/10 font-bold'
                  : 'hover:text-[#C5A059] hover:bg-white/5'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* RIGHT: CONTROLS & ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick search input (desktop) */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative max-w-[190px] xl:max-w-[220px]">
              <input
                id="header-quick-search-input"
                type="text"
                value={quickSearchInput}
                onChange={(e) => setQuickSearchInput(e.target.value)}
                placeholder="Search..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-full border border-white/10 bg-[#161616] focus:bg-[#1A1A1A] focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-[#E5E5E5] transition-all placeholder:text-white/30"
              />
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </form>

            {/* CURRENCY SELECTOR */}
            <div className="relative">
              <button
                id="currency-switcher-btn"
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                onBlur={() => setTimeout(() => setCurrencyDropdownOpen(false), 200)}
                aria-label="Change currency"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-[#161616] hover:bg-[#1f1f1f] text-xs font-bold text-white/80 transition-colors cursor-pointer"
              >
                <span>{activeCurrency}</span>
                <ChevronDown className="w-3 h-3 text-white/40" />
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-24 bg-[#161616] rounded-xl shadow-2xl border border-white/10 py-1 z-50">
                  {currencies.map((curr) => (
                    <button
                      key={curr}
                      id={`currency-opt-${curr}`}
                      onClick={() => {
                        setActiveCurrency(curr);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        activeCurrency === curr
                          ? 'bg-[#C5A059]/20 text-[#C5A059] font-bold'
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* COMPARISON ICON */}
            <button
              id="header-compare-btn"
              onClick={() => setCurrentView('compare')}
              aria-label="Compare listings"
              className="relative p-2 rounded-xl text-white/60 hover:text-[#C5A059] hover:bg-white/5 transition-colors cursor-pointer hidden sm:flex items-center"
              title="Compare listings"
            >
              <Scale className="w-5 h-5" />
              {comparisonList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C5A059] text-black text-[10px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
                  {comparisonList.length}
                </span>
              )}
            </button>

            {/* FAVORITES ICON */}
            <button
              id="header-favorites-btn"
              onClick={() => setCurrentView('favorites')}
              aria-label="View favorites"
              className="relative p-2 rounded-xl text-white/60 hover:text-red-400 hover:bg-white/5 transition-colors cursor-pointer flex items-center"
              title="Saved Favorites"
            >
              <Heart className={`w-5 h-5 ${favorites.length > 0 ? 'text-red-500 fill-red-500' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* CUSTOMER ACCOUNT DROPDOWN */}
            <div className="relative">
              <button
                id="header-account-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                onBlur={() => setTimeout(() => setUserDropdownOpen(false), 200)}
                aria-label="Customer account menu"
                className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-white/10 hover:border-white/20 bg-[#161616] hover:bg-[#1f1f1f] text-white/80 transition-colors cursor-pointer"
              >
                {isCustomerLoggedIn && customerProfile.avatar ? (
                  <img
                    src={customerProfile.avatar}
                    alt={customerProfile.name}
                    className="w-6 h-6 rounded-full object-cover border border-[#C5A059]"
                  />
                ) : (
                  <User className="w-4 h-4 text-white/60" />
                )}
                <span className="hidden xl:inline text-xs font-semibold text-white/90">
                  {isCustomerLoggedIn ? customerProfile.name.split(' ')[0] : 'Sign In'}
                </span>
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-[#161616] rounded-2xl shadow-2xl border border-white/10 p-2 z-50 animate-in fade-in duration-150 text-[#E5E5E5]">
                  {isCustomerLoggedIn ? (
                    <div>
                      <div className="px-3 py-2 border-b border-white/10">
                        <p className="text-xs font-bold text-white">{customerProfile.name}</p>
                        <p className="text-[11px] text-white/50 truncate">{customerProfile.email}</p>
                        <span className="inline-block mt-1 text-[10px] font-semibold bg-[#C5A059]/20 text-[#C5A059] px-2 py-0.5 rounded-full">
                          Verified Collector
                        </span>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setCurrentView('account');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/5 hover:text-white rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <User className="w-3.5 h-3.5 text-white/40" />
                          <span>My Account & Inquiries</span>
                        </button>
                        <button
                          onClick={() => {
                            setCurrentView('favorites');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/5 hover:text-white rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Heart className="w-3.5 h-3.5 text-white/40" />
                          <span>Saved Favorites ({favorites.length})</span>
                        </button>
                      </div>
                      <div className="border-t border-white/10 pt-1">
                        <button
                          onClick={() => {
                            setIsCustomerLoggedIn(false);
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-1.5 text-xs text-red-400 hover:bg-red-950/40 rounded-lg font-medium cursor-pointer"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 text-center">
                      <p className="text-xs text-white/60 mb-3">Sign in to sync your saved listings & inquiry tracking across devices.</p>
                      <button
                        onClick={() => {
                          setIsCustomerLoggedIn(true);
                          setUserDropdownOpen(false);
                        }}
                        className="w-full py-2 bg-[#C5A059] hover:bg-[#d4ae65] text-black rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs"
                      >
                        Sign In as Sarah (Demo)
                      </button>
                    </div>
                  )}

                  {/* Business Admin Entry */}
                  <div className="border-t border-white/10 mt-1 pt-1.5 px-1">
                    <button
                      id="header-admin-portal-btn"
                      onClick={() => {
                        setCurrentView('admin');
                        setIsAdminMode(true);
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 text-[11px] font-semibold text-white/60 hover:text-[#C5A059] hover:bg-white/5 rounded-lg flex items-center justify-between cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Lock className="w-3 h-3 text-[#C5A059]" />
                        <span>Showroom Admin Portal</span>
                      </span>
                      <span className="text-[9px] bg-white/10 text-white/80 px-1.5 py-0.5 rounded font-mono">
                        Manager
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* SINGLE-SELLER PRIMARY CTA: "Contact Showroom" or "Request Item" */}
            <button
              id="header-inquire-cta-btn"
              onClick={handleOpenContactModal}
              className="hidden sm:inline-flex items-center gap-2 border border-[#C5A059] text-[#C5A059] px-4 py-2 text-[10px] tracking-widest uppercase font-bold hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer rounded-sm"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Contact Us</span>
            </button>

            {/* MOBILE MENU TOGGLE */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              className="p-2 rounded-xl text-white/80 hover:bg-white/5 lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE EXPANDED DRAWER */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden border-t border-white/10 bg-[#0A0A0A] px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          
          {/* Mobile Search input */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              id="mobile-search-input"
              type="text"
              value={quickSearchInput}
              onChange={(e) => setQuickSearchInput(e.target.value)}
              placeholder="Search motors, properties, tech..."
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-white/10 bg-[#161616] text-[#E5E5E5] focus:bg-[#1F1F1F] focus:border-[#C5A059] focus:outline-none"
            />
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          {/* Quick links */}
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold uppercase tracking-wider text-white/80">
            <button
              onClick={() => {
                setCurrentView('home');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl bg-[#161616] hover:bg-[#C5A059]/10 hover:text-[#C5A059] text-left cursor-pointer border border-white/5"
            >
              Home
            </button>
            <button
              onClick={() => {
                setCurrentView('browse');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl bg-[#161616] hover:bg-[#C5A059]/10 hover:text-[#C5A059] text-left cursor-pointer border border-white/5"
            >
              All Inventory
            </button>
            <button
              onClick={() => {
                setCurrentView('compare');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl bg-[#161616] hover:bg-[#C5A059]/10 hover:text-[#C5A059] text-left flex items-center justify-between cursor-pointer border border-white/5"
            >
              <span>Compare</span>
              <span className="text-xs font-bold text-black bg-[#C5A059] px-2 py-0.5 rounded-full">
                {comparisonList.length}
              </span>
            </button>
            <button
              onClick={() => {
                setCurrentView('favorites');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl bg-[#161616] hover:bg-[#C5A059]/10 hover:text-[#C5A059] text-left flex items-center justify-between cursor-pointer border border-white/5"
            >
              <span>Favorites</span>
              <span className="text-xs font-bold text-white bg-red-600 px-2 py-0.5 rounded-full">
                {favorites.length}
              </span>
            </button>
          </div>

          {/* Categories Horizontal Pills */}
          <div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-2">Browse Departments</p>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    navigateToCategory(cat.id);
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#161616] hover:bg-[#C5A059] hover:text-black text-white/80 border border-white/5 transition-colors cursor-pointer"
                >
                  {cat.name} ({cat.listingCount})
                </button>
              ))}
            </div>
          </div>

          {/* Direct showroom hotline */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
            <a
              href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
              className="flex-1 py-2.5 px-3 bg-[#161616] hover:bg-white/10 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border border-white/10 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Call Showroom</span>
            </a>
            <button
              onClick={() => {
                handleOpenContactModal();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 px-3 bg-[#C5A059] hover:bg-[#d4ae65] text-black rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-black" />
              <span>Send Inquiry</span>
            </button>
          </div>

          {/* Mobile Admin Link */}
          <div className="pt-1 text-center">
            <button
              onClick={() => {
                setCurrentView('admin');
                setIsAdminMode(true);
                setMobileMenuOpen(false);
              }}
              className="text-xs text-white/40 hover:text-[#C5A059] font-medium underline underline-offset-2 cursor-pointer"
            >
              Business Owner / Admin Portal →
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
