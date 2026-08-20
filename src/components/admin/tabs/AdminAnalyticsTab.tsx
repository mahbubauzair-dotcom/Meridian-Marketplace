import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { formatPrice } from '../../../utils/formatters';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Package,
  Eye,
  Heart,
  MessageSquare,
  Users,
  Download,
  Calendar,
  Layers,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

export const AdminAnalyticsTab: React.FC = () => {
  const {
    listings,
    inquiries,
    customers,
    categories,
    locations,
    activeCurrency,
    settings,
  } = useMarketplace();

  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  const totalCatalogValue = listings.reduce((sum, item) => sum + (item.price || 0), 0);
  const totalViews = listings.reduce((sum, item) => sum + (item.viewsCount || 0), 0);
  const totalFavorites = listings.reduce((sum, item) => sum + (item.favoritesCount || 0), 0);
  const totalInquiries = inquiries.length;
  const closedDeals = inquiries.filter((i) => i.status === 'resolved').length;

  const inquiryConversionRate = totalInquiries > 0 ? ((closedDeals / totalInquiries) * 100).toFixed(1) : '0.0';

  // Category breakdown
  const categoryStats = categories.map((cat) => {
    const catListings = listings.filter((l) => l.categoryId === cat.id);
    const value = catListings.reduce((sum, l) => sum + (l.price || 0), 0);
    const views = catListings.reduce((sum, l) => sum + (l.viewsCount || 0), 0);
    const inqCount = inquiries.filter((i) => {
      const targetListing = listings.find((l) => l.id === i.listingId);
      return targetListing?.categoryId === cat.id;
    }).length;

    return {
      name: cat.name,
      count: catListings.length,
      value,
      views,
      inquiries: inqCount,
      percentageOfValue: totalCatalogValue > 0 ? ((value / totalCatalogValue) * 100).toFixed(1) : '0',
    };
  });

  // Export full catalog summary
  const handleExportInventoryReport = () => {
    const headers = ['Category', 'Item Count', 'Gross Valuation (PKR)', 'Store Views', 'Inquiries Generated'];
    const rows = categoryStats.map((c) => [
      c.name,
      c.count,
      c.value,
      c.views,
      c.inquiries,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `meridian_analytics_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Performance Analytics & Inventory Valuation
          </h2>
          <p className="text-xs text-white/50">
            Real-time catalog metrics, lead conversion ratios, department share, and exportable ledger reports
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center bg-[#141414] border border-white/10 rounded-xl p-1 text-xs">
            {['7d', '30d', '90d', 'all'].map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setDateRange(range as any)}
                className={`px-2.5 py-1 rounded-lg font-semibold uppercase text-[10px] cursor-pointer ${
                  dateRange === range ? 'bg-[#C5A059] text-black font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportInventoryReport}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Gross Inventory Valuation</span>
            <DollarSign className="w-4 h-4 text-[#C5A059]" />
          </div>
          <div className="text-xl font-bold font-mono text-white">
            {formatPrice(totalCatalogValue, activeCurrency, settings.currencyRates)}
          </div>
          <div className="text-[10px] text-white/40 mt-1">Across {listings.length} verified physical units</div>
        </div>

        <div className="bg-[#141414] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Lead Conversion Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            {inquiryConversionRate}%
          </div>
          <div className="text-[10px] text-white/40 mt-1">{closedDeals} closed deals from {totalInquiries} inquiries</div>
        </div>

        <div className="bg-[#141414] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Storefront Engagement</span>
            <Eye className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white">
            {totalViews.toLocaleString()}
          </div>
          <div className="text-[10px] text-white/40 mt-1">{totalFavorites} wishlist bookmarks</div>
        </div>

        <div className="bg-[#141414] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-white/50 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Showroom Footfall</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white">
            {customers.length}
          </div>
          <div className="text-[10px] text-white/40 mt-1">Registered VIP accounts & leads</div>
        </div>
      </div>

      {/* Department Breakdown Table & Progress */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Department Inventory Valuation Breakdown
            </h3>
            <p className="text-xs text-white/40">Capital allocation and interest across departments</p>
          </div>
          <span className="text-xs font-mono text-[#C5A059] font-bold">100% Direct Store Inventory</span>
        </div>

        <div className="space-y-4">
          {categoryStats.map((cat) => (
            <div key={cat.name} className="space-y-1.5 bg-[#0A0A0A] p-4 rounded-xl border border-white/5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{cat.name}</span>
                  <span className="text-[10px] text-white/40 font-mono">({cat.count} listings)</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[11px] text-white/50">{cat.views} views</span>
                  <span className="font-mono font-bold text-[#C5A059]">
                    {formatPrice(cat.value, activeCurrency, settings.currencyRates)}
                  </span>
                  <span className="w-12 text-right font-mono text-xs text-white/60">
                    {cat.percentageOfValue}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#C5A059] to-[#8f6d2b] rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(Number(cat.percentageOfValue), 4)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
