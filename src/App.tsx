import React, { useEffect } from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { AnnouncementBar } from './components/common/AnnouncementBar';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { MobileBottomNav } from './components/common/MobileBottomNav';

// Views
import { HomeView } from './components/home/HomeView';
import { BrowseView } from './components/browse/BrowseView';
import { ListingDetailView } from './components/listings/ListingDetailView';
import { CompareView } from './components/compare/CompareView';
import { FavoritesView } from './components/account/FavoritesView';
import { AccountView } from './components/account/AccountView';
import { AboutView } from './components/pages/AboutView';
import { ContactView } from './components/pages/ContactView';
import { TermsPrivacyView } from './components/pages/TermsPrivacyView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminLoginView } from './components/admin/AdminLoginView';

// Modals
import { QuickViewModal } from './components/listings/QuickViewModal';
import { InquiryModal } from './components/inquiry/InquiryModal';
import { ShareModal } from './components/share/ShareModal';
import { AdminAuthModal } from './components/admin/AdminAuthModal';

const MarketplaceApp: React.FC = () => {
  const { currentView, isAdminLoggedIn, setCurrentView } = useMarketplace();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Route protection for /admin
  const isAdminView = currentView === 'admin' || currentView === 'admin_login';

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#E5E5E5] selection:bg-[#C5A059] selection:text-black font-sans antialiased">
      
      {/* 1. TOP ANNOUNCEMENT BAR (Storefront only) */}
      {!isAdminView && <AnnouncementBar />}

      {/* 2. MAIN STORE HEADER (Storefront only) */}
      {!isAdminView && <Header />}

      {/* 3. DYNAMIC VIEW ROUTER */}
      <main className="flex-1 w-full">
        {currentView === 'home' && <HomeView />}
        {currentView === 'browse' && <BrowseView />}
        {currentView === 'listing_detail' && <ListingDetailView />}
        {currentView === 'compare' && <CompareView />}
        {currentView === 'favorites' && <FavoritesView />}
        {currentView === 'account' && <AccountView />}
        {currentView === 'about' && <AboutView />}
        {currentView === 'contact' && <ContactView />}
        {currentView === 'terms' && <TermsPrivacyView />}
        {currentView === 'admin_login' && <AdminLoginView />}
        {currentView === 'admin' && (isAdminLoggedIn ? <AdminDashboard /> : <AdminLoginView />)}
      </main>

      {/* 4. FOOTER (Storefront only) */}
      {!isAdminView && <Footer />}

      {/* 5. MOBILE BOTTOM NAVIGATION (Storefront only) */}
      {!isAdminView && <MobileBottomNav />}

      {/* 6. GLOBAL POPUPS & MODALS */}
      {!isAdminView && (
        <>
          <QuickViewModal />
          <InquiryModal />
          <ShareModal />
          <AdminAuthModal />
        </>
      )}

    </div>
  );
};

export default function App() {
  return (
    <MarketplaceProvider>
      <MarketplaceApp />
    </MarketplaceProvider>
  );
}
