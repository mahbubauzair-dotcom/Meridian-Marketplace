import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import {
  Menu,
  Search,
  Bell,
  Plus,
  ExternalLink,
  ShieldCheck,
  Check,
  Trash2,
  User,
  LogOut,
  Settings,
  Sparkles,
} from 'lucide-react';

export const AdminHeader: React.FC<{
  onToggleSidebar: () => void;
  onOpenAddListing: () => void;
}> = ({ onToggleSidebar, onOpenAddListing }) => {
  const {
    activeAdminTab,
    setActiveAdminTab,
    adminProfile,
    adminNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearNotifications,
    setCurrentView,
    adminLogout,
  } = useMarketplace();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const unreadNotifs = adminNotifications.filter((n) => !n.isRead);

  const tabTitles: Record<string, { title: string; subtitle: string }> = {
    dashboard: { title: 'Executive Overview', subtitle: 'Store performance, catalog metrics & sales leads' },
    listings: { title: 'Inventory Management', subtitle: 'Add, update, feature, and audit direct showroom inventory' },
    categories: { title: 'Categories & Departments', subtitle: 'Organize store catalog hierarchy and subcategories' },
    locations: { title: 'Showroom Locations', subtitle: 'Manage physical galleries and branch coordinates' },
    inquiries: { title: 'Inquiries & Viewing Leads', subtitle: 'Review customer test drives, offers, and appointments' },
    customers: { title: 'Customer CRM & Leads', subtitle: 'Track verified buyers, favorites history, and VIP notes' },
    messages: { title: 'Direct Trade Inbox', subtitle: 'Communications from diplomatic delegations and buyers' },
    banners: { title: 'Hero Banners & Store CMS', subtitle: 'Customize storefront banners, announcements, and layout order' },
    reviews: { title: 'Reviews & Feedback', subtitle: 'Moderate verified buyer ratings and testimonials' },
    analytics: { title: 'Performance Analytics', subtitle: 'Traffic, search trends, inquiry conversion, and inventory value' },
    activity_logs: { title: 'Audit & Activity Log', subtitle: 'Complete administrative and customer action timeline' },
    settings: { title: 'Store Settings & SEO', subtitle: 'Operating hours, currency rates, SEO tags, and branding' },
  };

  const currentInfo = tabTitles[activeAdminTab] || {
    title: 'Admin Control Center',
    subtitle: 'Single-Seller Direct Inventory Management',
  };

  return (
    <header className="h-16 lg:h-20 bg-[#121212] border-b border-white/10 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Sidebar trigger & Title */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-serif font-normal text-white tracking-tight">
              {currentInfo.title}
            </h1>
            <span className="hidden md:inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 uppercase tracking-wider">
              Single-Seller Store
            </span>
          </div>
          <p className="text-[11px] text-white/40 hidden sm:block">
            {currentInfo.subtitle}
          </p>
        </div>
      </div>

      {/* Right: Quick Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Add Listing CTA */}
        <button
          type="button"
          onClick={onOpenAddListing}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md shadow-[#C5A059]/15 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add New Listing</span>
          <span className="sm:hidden">Add</span>
        </button>

        {/* View Public Storefront */}
        <button
          type="button"
          onClick={() => setCurrentView('home')}
          className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-xs font-medium transition-colors cursor-pointer"
          title="Open Public Storefront"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Live Store</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setProfileDropdownOpen(false);
            }}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifs.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C5A059] animate-ping" />
            )}
            {unreadNotifs.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C5A059]" />
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#161616] border border-white/10 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Notifications
                  </span>
                  {unreadNotifs.length > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#C5A059] text-black text-[10px] font-bold font-mono">
                      {unreadNotifs.length} new
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  {unreadNotifs.length > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsAsRead}
                      className="text-[#C5A059] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={clearNotifications}
                    className="text-white/40 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2 custom-scrollbar">
                {adminNotifications.length === 0 ? (
                  <p className="text-xs text-white/40 text-center py-6">
                    No new notifications.
                  </p>
                ) : (
                  adminNotifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationAsRead(n.id);
                        if (n.link) {
                          setActiveAdminTab(n.link as any);
                        }
                        setNotificationsOpen(false);
                      }}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-colors ${
                        n.isRead
                          ? 'bg-white/[0.02] border-white/5 text-white/60'
                          : 'bg-[#1D1D1D] border-[#C5A059]/30 text-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-white">
                          {n.title}
                        </span>
                        {!n.isRead && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0 mt-1" />
                        )}
                      </div>
                      <p className="text-[11px] text-white/70 mt-1 leading-relaxed">
                        {n.message}
                      </p>
                      <span className="text-[10px] text-white/30 font-mono mt-1.5 block">
                        {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar Badge */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileDropdownOpen(!profileDropdownOpen);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
          >
            <img
              src={adminProfile.avatar}
              alt="Admin"
              className="w-7 h-7 rounded-lg object-cover border border-[#C5A059]/40"
            />
            <div className="text-left hidden sm:block">
              <div className="text-xs font-semibold text-white leading-none">
                {adminProfile.name}
              </div>
              <span className="text-[10px] text-[#C5A059] font-medium leading-none block mt-0.5">
                Owner
              </span>
            </div>
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-[#161616] border border-white/10 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-3 border-b border-white/10 mb-1">
                <p className="text-xs font-semibold text-white">{adminProfile.name}</p>
                <p className="text-[11px] text-white/40 font-mono truncate">{adminProfile.email}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveAdminTab('settings');
                  setProfileDropdownOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-white/70 hover:text-white hover:bg-white/5 cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#C5A059]" />
                <span>Store Settings</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  adminLogout();
                  setProfileDropdownOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-950/40 cursor-pointer mt-1"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
