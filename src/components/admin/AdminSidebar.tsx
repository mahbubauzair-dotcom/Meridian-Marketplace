import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { AdminTab } from '../../types';
import {
  LayoutDashboard,
  Package,
  Layers,
  MapPin,
  MessageSquare,
  Users,
  Image as ImageIcon,
  Star,
  Mail,
  BarChart3,
  Settings,
  History,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Building2,
  ChevronRight,
} from 'lucide-react';

interface SidebarItem {
  id: AdminTab;
  label: string;
  icon: React.ElementType;
  badge?: number;
  badgeColor?: string;
  category?: string;
}

export const AdminSidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const {
    activeAdminTab,
    setActiveAdminTab,
    adminLogout,
    setCurrentView,
    inquiries,
    reviews,
    adminMessages,
    listings,
    settings,
  } = useMarketplace();

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;
  const pendingReviewsCount = reviews.filter((r) => r.status === 'pending').length;
  const unreadMessagesCount = adminMessages.filter((m) => !m.isRead).length;

  const navItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard, category: 'Core' },
    { id: 'listings', label: 'Store Inventory', icon: Package, badge: listings.length, badgeColor: 'bg-white/10 text-white', category: 'Catalog' },
    { id: 'categories', label: 'Categories & Depts', icon: Layers, category: 'Catalog' },
    { id: 'locations', label: 'Showroom Locations', icon: MapPin, category: 'Catalog' },
    {
      id: 'inquiries',
      label: 'Inquiries & Viewing',
      icon: MessageSquare,
      badge: newInquiriesCount > 0 ? newInquiriesCount : undefined,
      badgeColor: 'bg-[#C5A059] text-black font-bold',
      category: 'Sales & CRM',
    },
    { id: 'customers', label: 'Customer Leads', icon: Users, category: 'Sales & CRM' },
    {
      id: 'messages',
      label: 'Direct Inbox',
      icon: Mail,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
      badgeColor: 'bg-amber-500 text-black font-bold',
      category: 'Sales & CRM',
    },
    { id: 'banners', label: 'Hero Banners & CMS', icon: ImageIcon, category: 'Storefront' },
    {
      id: 'reviews',
      label: 'Reviews & Feedback',
      icon: Star,
      badge: pendingReviewsCount > 0 ? pendingReviewsCount : undefined,
      badgeColor: 'bg-yellow-500 text-black font-bold',
      category: 'Storefront',
    },
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3, category: 'System' },
    { id: 'activity_logs', label: 'Audit & Activity Log', icon: History, category: 'System' },
    { id: 'settings', label: 'Store Settings & SEO', icon: Settings, category: 'System' },
  ];

  const handleTabClick = (tabId: AdminTab) => {
    setActiveAdminTab(tabId);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-[#121212] border-r border-white/10 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Brand / Header */}
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C5A059] to-[#917133] text-black flex items-center justify-center font-serif font-black text-lg shadow-md shadow-[#C5A059]/20">
                M
              </div>
              <div>
                <div className="text-xs font-bold text-white tracking-wide uppercase flex items-center gap-1.5">
                  <span>Meridian Control</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <p className="text-[10px] text-[#C5A059] font-medium">Single-Seller Admin</p>
              </div>
            </div>
          </div>

          {/* Quick store status */}
          <div className="px-4 py-3 bg-[#181818] border-b border-white/5 flex items-center justify-between text-[11px]">
            <span className="text-white/50">Store Mode:</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-[10px] font-semibold">
              Live & Verified
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 max-h-[calc(100vh-230px)] overflow-y-auto custom-scrollbar">
            {navItems.map((item, idx) => {
              const isActive = activeAdminTab === item.id;
              const prevItem = navItems[idx - 1];
              const showCategoryHeader = !prevItem || prevItem.category !== item.category;

              return (
                <React.Fragment key={item.id}>
                  {showCategoryHeader && item.category && (
                    <div className="px-3 pt-3 pb-1 text-[9px] font-bold uppercase tracking-widest text-white/30">
                      {item.category}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#C5A059] text-black font-bold shadow-md shadow-[#C5A059]/15'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <item.icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-black' : 'text-white/40'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge !== undefined && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold shrink-0 ${
                          item.badgeColor || 'bg-white/10 text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-white/10 bg-[#0E0E0E] space-y-2">
          <button
            type="button"
            onClick={() => {
              setCurrentView('home');
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Public Storefront</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
          </button>

          <button
            type="button"
            onClick={adminLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-red-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Admin</span>
          </button>
        </div>
      </aside>
    </>
  );
};
