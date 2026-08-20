import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import { AdminOverviewTab } from './tabs/AdminOverviewTab';
import { AdminListingsTab } from './tabs/AdminListingsTab';
import { AdminListingFormModal } from './tabs/AdminListingFormModal';
import { AdminCategoriesTab } from './tabs/AdminCategoriesTab';
import { AdminLocationsTab } from './tabs/AdminLocationsTab';
import { AdminInquiriesTab } from './tabs/AdminInquiriesTab';
import { AdminCustomersTab } from './tabs/AdminCustomersTab';
import { AdminBannersTab } from './tabs/AdminBannersTab';
import { AdminReviewsTab } from './tabs/AdminReviewsTab';
import { AdminInboxTab } from './tabs/AdminInboxTab';
import { AdminAnalyticsTab } from './tabs/AdminAnalyticsTab';
import { AdminActivityLogsTab } from './tabs/AdminActivityLogsTab';
import { AdminSettingsTab } from './tabs/AdminSettingsTab';

export const AdminDashboard: React.FC = () => {
  const { activeAdminTab } = useMarketplace();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isListingModalOpen, setIsListingModalOpen] = useState(false);
  const [editingListingId, setEditingListingId] = useState<string | null>(null);

  const handleOpenAddListing = () => {
    setEditingListingId(null);
    setIsListingModalOpen(true);
  };

  const handleOpenEditListing = (id: string) => {
    setEditingListingId(id);
    setIsListingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] flex">
      {/* 1. ADMIN NAVIGATION SIDEBAR */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <AdminHeader
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onOpenAddListing={handleOpenAddListing}
        />

        {/* Dynamic Admin Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeAdminTab === 'dashboard' && (
            <AdminOverviewTab onOpenAddListing={handleOpenAddListing} />
          )}
          {activeAdminTab === 'listings' && (
            <AdminListingsTab
              onOpenAddListing={handleOpenAddListing}
              onOpenEditListing={handleOpenEditListing}
            />
          )}
          {activeAdminTab === 'categories' && <AdminCategoriesTab />}
          {activeAdminTab === 'locations' && <AdminLocationsTab />}
          {activeAdminTab === 'inquiries' && <AdminInquiriesTab />}
          {activeAdminTab === 'customers' && <AdminCustomersTab />}
          {activeAdminTab === 'messages' && <AdminInboxTab />}
          {activeAdminTab === 'banners' && <AdminBannersTab />}
          {activeAdminTab === 'reviews' && <AdminReviewsTab />}
          {activeAdminTab === 'analytics' && <AdminAnalyticsTab />}
          {activeAdminTab === 'activity_logs' && <AdminActivityLogsTab />}
          {activeAdminTab === 'settings' && <AdminSettingsTab />}
        </main>
      </div>

      {/* 3. INVENTORY CRUD MODAL */}
      <AdminListingFormModal
        isOpen={isListingModalOpen}
        onClose={() => setIsListingModalOpen(false)}
        editingListingId={editingListingId}
      />
    </div>
  );
};
