import React from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { formatPrice } from '../../../utils/formatters';
import {
  Package,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  MessageSquare,
  Users,
  Eye,
  Heart,
  Plus,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Clock,
  Sparkles,
  ChevronRight,
  Star,
  Layers,
} from 'lucide-react';

export const AdminOverviewTab: React.FC<{
  onOpenAddListing: () => void;
}> = ({ onOpenAddListing }) => {
  const {
    listings,
    inquiries,
    customers,
    reviews,
    activityLogs,
    activeCurrency,
    settings,
    setActiveAdminTab,
    setCurrentView,
    navigateToListing,
  } = useMarketplace();

  // Metrics
  const totalListings = listings.length;
  const activeListings = listings.filter((l) => l.status === 'active').length;
  const soldListings = listings.filter((l) => l.status === 'sold').length;
  const featuredListings = listings.filter((l) => l.isFeatured).length;

  const totalCatalogValue = listings.reduce((sum, item) => {
    return sum + (item.price || 0);
  }, 0);

  const totalViews = listings.reduce((sum, item) => sum + (item.viewsCount || 0), 0);
  const totalFavorites = listings.reduce((sum, item) => sum + (item.favoritesCount || 0), 0);

  const pendingInquiries = inquiries.filter((i) => i.status === 'new' || i.status === 'in_progress');
  const recentInquiries = inquiries.slice(0, 5);

  const topViewedListings = [...listings]
    .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* 1. Top Executive Welcome & Quick Action Bar */}
      <div className="bg-gradient-to-r from-[#181818] via-[#141414] to-[#161616] border border-white/10 rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-[#C5A059]/5 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Store Operations Active</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif text-white font-normal tracking-tight">
            {settings.businessName} Control Center
          </h2>
          <p className="text-xs text-white/50 mt-1 max-w-xl">
            You are managing a verified single-seller catalog with direct showroom viewing appointments, WhatsApp integration, and certified inventory guarantees.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 relative z-10">
          <button
            type="button"
            onClick={onOpenAddListing}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#C5A059]/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Publish New Listing</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveAdminTab('inquiries')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#C5A059]" />
            <span>View Leads ({pendingInquiries.length})</span>
          </button>
        </div>
      </div>

      {/* 2. Key Performance Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Catalog Value */}
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Gross Catalog Value</span>
            <DollarSign className="w-4 h-4 text-[#C5A059]" />
          </div>
          <div className="text-lg sm:text-xl font-bold font-mono text-white">
            {formatPrice(totalCatalogValue, activeCurrency, settings.currencyRates)}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-[#C5A059] font-medium mt-1">
            <span>Direct showroom valuation</span>
          </div>
        </div>

        {/* Active Inventory */}
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Active Listings</span>
            <Package className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-white flex items-baseline gap-2">
            <span>{activeListings}</span>
            <span className="text-xs text-white/40 font-normal font-sans">/ {totalListings} total</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-white/50 mt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{soldListings} sold &bull; {featuredListings} featured</span>
          </div>
        </div>

        {/* Customer Inquiries */}
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Pending Leads</span>
            <MessageSquare className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-white flex items-baseline gap-2">
            <span>{pendingInquiries.length}</span>
            <span className="text-xs text-white/40 font-normal font-sans">/ {inquiries.length} total</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-amber-400/90 mt-1 font-medium">
            <span>Requires showroom follow-up</span>
          </div>
        </div>

        {/* Traffic & Engagements */}
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Store Engagements</span>
            <Eye className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-white flex items-baseline gap-2">
            <span>{totalViews.toLocaleString()}</span>
            <span className="text-xs text-white/40 font-normal font-sans">views</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-white/50 mt-1">
            <Heart className="w-3 h-3 text-rose-400" />
            <span>{totalFavorites} customer saves</span>
          </div>
        </div>
      </div>

      {/* 3. Middle Section: Recent Inquiries & Top Viewed Inventory */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Inquiries & Viewing Table */}
        <div className="lg:col-span-2 bg-[#141414] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Recent Customer Inquiries & Viewings
              </h3>
              <p className="text-xs text-white/40">Latest leads from public storefront</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveAdminTab('inquiries')}
              className="text-xs text-[#C5A059] hover:underline flex items-center gap-1 font-medium cursor-pointer"
            >
              <span>Manage all ({inquiries.length})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-[10px] font-bold text-white/40 uppercase tracking-wider">
                  <th className="pb-3 pl-1">Client</th>
                  <th className="pb-3">Target Asset</th>
                  <th className="pb-3">Inquiry Type</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 pr-1 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentInquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 pl-1">
                      <div className="font-semibold text-white">{inq.customerName}</div>
                      <div className="text-[11px] text-white/40 font-mono">{inq.customerPhone || inq.customerEmail}</div>
                    </td>
                    <td className="py-3.5 max-w-[200px] truncate">
                      <span className="text-white/80 font-medium truncate block">{inq.listingTitle}</span>
                      <span className="text-[10px] text-[#C5A059] font-mono">
                        {formatPrice(inq.listingPrice, inq.listingCurrency || 'PKR', settings.currencyRates)}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/5 text-white/70 border border-white/10 uppercase tracking-wider">
                        {inq.inquiryType.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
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
                    <td className="py-3.5 pr-1 text-right">
                      <button
                        type="button"
                        onClick={() => setActiveAdminTab('inquiries')}
                        className="px-2.5 py-1 rounded bg-[#C5A059]/15 hover:bg-[#C5A059] text-[#C5A059] hover:text-black font-semibold text-[11px] transition-colors cursor-pointer"
                      >
                        Respond
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Top Performing Listings */}
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Top Viewed Items
              </h3>
              <p className="text-xs text-white/40">Most popular showroom assets</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveAdminTab('listings')}
              className="text-xs text-[#C5A059] hover:underline flex items-center gap-1 font-medium cursor-pointer"
            >
              <span>Inventory</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {topViewedListings.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  navigateToListing(item.slug);
                }}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/5 border border-white/5 hover:border-[#C5A059]/30 transition-all cursor-pointer group"
              >
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-14 h-14 rounded-lg object-cover border border-white/10 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-white truncate group-hover:text-[#C5A059] transition-colors">
                    {item.title}
                  </h4>
                  <div className="text-[11px] font-mono font-bold text-[#C5A059] mt-0.5">
                    {formatPrice(item.price, item.currency, settings.currencyRates)}
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-white/40 mt-1">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3 text-white/30" />
                      {item.viewsCount}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-rose-400/50" />
                      {item.favoritesCount}
                    </span>
                    <span className="text-white/30 font-mono uppercase">{item.sku}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Bottom Section: Quick Links & Store Verification Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Department Organization</h4>
            <p className="text-[11px] text-white/50 mt-0.5">Motors, Real Estate, Electronics, Luxury Watches & Machinery departments.</p>
            <button
              type="button"
              onClick={() => setActiveAdminTab('categories')}
              className="text-[11px] text-[#C5A059] hover:underline font-semibold mt-2 inline-block cursor-pointer"
            >
              Configure Departments &rarr;
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Showroom Guarantee & Trust</h4>
            <p className="text-[11px] text-white/50 mt-0.5">All items guaranteed directly by Meridian. Inspection reports attached.</p>
            <button
              type="button"
              onClick={() => setActiveAdminTab('settings')}
              className="text-[11px] text-emerald-400 hover:underline font-semibold mt-2 inline-block cursor-pointer"
            >
              Edit Trust Badges &rarr;
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Star className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Customer Reviews</h4>
            <p className="text-[11px] text-white/50 mt-0.5">{reviews.length} total reviews submitted by verified buyers.</p>
            <button
              type="button"
              onClick={() => setActiveAdminTab('reviews')}
              className="text-[11px] text-amber-400 hover:underline font-semibold mt-2 inline-block cursor-pointer"
            >
              Moderate Reviews &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
