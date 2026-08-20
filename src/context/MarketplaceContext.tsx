import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Listing,
  Category,
  LocationItem,
  SiteSettings,
  Inquiry,
  CustomerProfile,
  FilterState,
  ActiveView,
  CategoryId,
  CurrencyCode,
  AdminTab,
  Banner,
  Review,
  AdminMessage,
  AdminNotification,
  ActivityLogItem,
  UserActivityEvent,
  AdminProfileData,
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_LOCATIONS,
  INITIAL_SETTINGS,
  INITIAL_LISTINGS,
  INITIAL_BANNERS,
  INITIAL_REVIEWS,
  INITIAL_ADMIN_MESSAGES,
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_USER_ACTIVITIES,
  INITIAL_CUSTOMERS,
  INITIAL_ADMIN_PROFILE,
} from '../data/initialData';
import {
  getSupabaseConfig,
  testSupabaseConnection,
  fetchListingsFromSupabase,
  saveListingToSupabase,
  deleteListingFromSupabase,
  insertInquiryToSupabase,
  fetchInquiriesFromSupabase,
  pushAllDataToSupabase,
  updateSupabaseCredentials,
  resetSupabaseCredentials,
} from '../lib/supabase';

interface MarketplaceContextType {
  // Core Data
  listings: Listing[];
  categories: Category[];
  locations: LocationItem[];
  settings: SiteSettings;
  activeCurrency: CurrencyCode;
  setActiveCurrency: (c: CurrencyCode) => void;

  // Favorites & History
  favorites: string[];
  toggleFavorite: (listingId: string) => void;
  isFavorite: (listingId: string) => boolean;
  recentlyViewed: Listing[];
  addToRecentlyViewed: (listing: Listing) => void;

  // Comparison
  comparisonList: Listing[];
  toggleComparison: (listing: Listing) => void;
  isInComparison: (listingId: string) => boolean;
  clearComparison: () => void;

  // Inquiries
  inquiries: Inquiry[];
  submitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => Promise<boolean>;
  updateInquiryStatus: (id: string, status: Inquiry['status'], notes?: string) => void;
  deleteInquiry: (id: string) => void;

  // Customer Account
  customerProfile: CustomerProfile;
  updateCustomerProfile: (p: Partial<CustomerProfile>) => void;
  isCustomerLoggedIn: boolean;
  setIsCustomerLoggedIn: (b: boolean) => void;
  customers: CustomerProfile[];
  updateCustomer: (id: string, updates: Partial<CustomerProfile>) => void;
  deleteCustomer: (id: string) => void;

  // Routing / View state
  currentView: ActiveView;
  setCurrentView: (v: ActiveView) => void;
  selectedListingSlug: string | null;
  setSelectedListingSlug: (slug: string | null) => void;
  selectedCategoryId: CategoryId | null;
  setSelectedCategoryId: (cat: CategoryId | null) => void;
  activeListing: Listing | null;
  navigateToListing: (slug: string) => void;
  navigateToCategory: (categoryId: CategoryId, subcategoryId?: string) => void;
  navigateToSearch: (query?: string, categoryId?: CategoryId | 'all', city?: string) => void;

  // Filtering & Search
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredListings: Listing[];

  // Admin Authentication & Routing
  isAdminLoggedIn: boolean;
  adminLogin: (email: string, pass: string) => boolean;
  adminLogout: () => void;
  activeAdminTab: AdminTab;
  setActiveAdminTab: (tab: AdminTab) => void;
  adminEditingListingId: string | null;
  setAdminEditingListingId: (id: string | null) => void;
  adminProfile: AdminProfileData;
  updateAdminProfile: (updates: Partial<AdminProfileData>) => void;

  // Admin Listings CRUD & Actions
  createListing: (l: Omit<Listing, 'id' | 'slug' | 'viewsCount' | 'favoritesCount'>) => string;
  updateListing: (id: string, l: Partial<Listing>) => void;
  deleteListing: (id: string) => void;
  duplicateListing: (id: string) => void;
  bulkUpdateListingsStatus: (ids: string[], status: Listing['status']) => void;
  bulkDeleteListings: (ids: string[]) => void;
  bulkFeatureListings: (ids: string[], isFeatured: boolean) => void;

  // Categories CRUD
  createCategory: (cat: Category) => void;
  updateCategory: (id: CategoryId, cat: Partial<Category>) => void;
  deleteCategory: (id: CategoryId) => { success: boolean; message?: string };

  // Locations CRUD
  createLocation: (loc: LocationItem) => void;
  updateLocation: (id: string, loc: Partial<LocationItem>) => void;
  deleteLocation: (id: string) => void;

  // Banners CRUD
  banners: Banner[];
  createBanner: (b: Omit<Banner, 'id'>) => void;
  updateBanner: (id: string, b: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;

  // Reviews Moderation
  reviews: Review[];
  updateReviewStatus: (id: string, status: Review['status']) => void;
  deleteReview: (id: string) => void;

  // Admin Messages / Inbox
  adminMessages: AdminMessage[];
  markMessageAsRead: (id: string, isRead: boolean) => void;
  toggleMessageImportant: (id: string) => void;
  archiveMessage: (id: string) => void;
  deleteMessage: (id: string) => void;

  // Notifications
  adminNotifications: AdminNotification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearNotifications: () => void;

  // Logs & Activities
  activityLogs: ActivityLogItem[];
  userActivities: UserActivityEvent[];
  logAdminActivity: (action: string, targetType: ActivityLogItem['targetType'], targetTitle: string, targetId?: string) => void;

  // Site Settings & CMS
  updateSiteSettings: (s: Partial<SiteSettings>) => void;
  resetToDemoData: () => void;

  // Supabase Cloud Database Integration
  supabaseStatus: 'connected' | 'error' | 'untested' | 'testing';
  supabaseMessage: string;
  supabaseConfig: { url: string; key: string };
  testSupabase: () => Promise<boolean>;
  pushToSupabase: () => Promise<{ success: boolean; message: string }>;
  pullFromSupabase: () => Promise<{ success: boolean; message: string }>;
  saveSupabaseConfig: (url: string, key: string) => void;
  resetSupabaseConfig: () => void;

  // Toast System
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;

  // Modals & Drawers
  inquiryModalOpen: boolean;
  setInquiryModalOpen: (open: boolean) => void;
  inquiryTargetListing: Listing | null;
  setInquiryTargetListing: (l: Listing | null) => void;
  inquiryTypeDefault: 'general' | 'price_offer' | 'schedule_viewing' | 'availability';
  setInquiryTypeDefault: (t: 'general' | 'price_offer' | 'schedule_viewing' | 'availability') => void;
  quickViewListing: Listing | null;
  setQuickViewListing: (l: Listing | null) => void;
  shareModalListing: Listing | null;
  setShareModalListing: (l: Listing | null) => void;
  filterDrawerOpen: boolean;
  setFilterDrawerOpen: (open: boolean) => void;
  adminModalOpen: boolean;
  setAdminModalOpen: (open: boolean) => void;
}

const DEFAULT_FILTER_STATE: FilterState = {
  searchQuery: '',
  categoryId: 'all',
  subcategoryId: 'all',
  city: 'all',
  condition: 'all',
  status: 'all',
  onlyFeatured: false,
  allowsViewingOnly: false,
  specs: {},
  sortBy: 'recommended',
};

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

const STORAGE_KEYS = {
  LISTINGS: 'meridian_listings_v2',
  CATEGORIES: 'meridian_categories_v2',
  LOCATIONS: 'meridian_locations_v2',
  SETTINGS: 'meridian_settings_v2',
  FAVORITES: 'meridian_favorites_v2',
  RECENTLY_VIEWED: 'meridian_recently_viewed_v2',
  INQUIRIES: 'meridian_inquiries_v2',
  PROFILE: 'meridian_profile_v2',
  CUSTOMERS: 'meridian_customers_v2',
  CURRENCY: 'meridian_currency_v2',
  ADMIN_LOGGED_IN: 'meridian_admin_auth_v2',
  ADMIN_PROFILE: 'meridian_admin_profile_v2',
  BANNERS: 'meridian_banners_v2',
  REVIEWS: 'meridian_reviews_v2',
  ADMIN_MESSAGES: 'meridian_messages_v2',
  ADMIN_NOTIFICATIONS: 'meridian_notifications_v2',
  ACTIVITY_LOGS: 'meridian_activity_logs_v2',
  USER_ACTIVITIES: 'meridian_user_activities_v2',
};

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Supabase Integration State
  const [supabaseConfig, setSupabaseConfigState] = useState<{ url: string; key: string }>(getSupabaseConfig);
  const [supabaseStatus, setSupabaseStatus] = useState<'connected' | 'error' | 'untested' | 'testing'>('untested');
  const [supabaseMessage, setSupabaseMessage] = useState<string>('Supabase configured with project endpoint.');

  // Test Supabase connection
  const testSupabase = async (): Promise<boolean> => {
    setSupabaseStatus('testing');
    try {
      const res = await testSupabaseConnection();
      if (res.success) {
        setSupabaseStatus('connected');
        setSupabaseMessage(res.message);
        return true;
      } else {
        setSupabaseStatus('error');
        setSupabaseMessage(res.message);
        return false;
      }
    } catch (err: any) {
      setSupabaseStatus('error');
      setSupabaseMessage(err.message || 'Connection error');
      return false;
    }
  };

  // Pull latest data from Supabase
  const pullFromSupabase = async (): Promise<{ success: boolean; message: string }> => {
    try {
      const remoteListings = await fetchListingsFromSupabase();
      const remoteInquiries = await fetchInquiriesFromSupabase();

      let count = 0;
      if (remoteListings && remoteListings.length > 0) {
        setListings(remoteListings);
        count += remoteListings.length;
      }
      if (remoteInquiries && remoteInquiries.length > 0) {
        setInquiries(remoteInquiries);
      }

      if (remoteListings && remoteListings.length > 0) {
        showToast(`Pulled ${count} live listings from Supabase database!`, 'success');
        return { success: true, message: `Successfully loaded ${count} listings from Supabase.` };
      } else {
        showToast('Supabase connection active, but no remote listings table found yet. Run schema migration.', 'info');
        return { success: true, message: 'Connected to Supabase, but listings table is currently empty or pending schema creation.' };
      }
    } catch (err: any) {
      showToast(`Failed to pull from Supabase: ${err.message}`, 'error');
      return { success: false, message: err.message };
    }
  };

  // Push all local data to Supabase
  const pushToSupabase = async (): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await pushAllDataToSupabase({
        listings,
        categories,
        locations,
        inquiries,
        reviews,
        banners,
        settings,
      });

      if (res.success) {
        showToast(`Synced ${res.insertedCounts.listings} listings & all store records to Supabase!`, 'success');
        setSupabaseStatus('connected');
        setSupabaseMessage(`All local records synchronized with Supabase (${res.insertedCounts.listings} listings, ${res.insertedCounts.categories} categories, ${res.insertedCounts.locations} showrooms).`);
        return {
          success: true,
          message: `Successfully synchronized ${res.insertedCounts.listings} listings, ${res.insertedCounts.categories} categories, and ${res.insertedCounts.locations} locations to Supabase cloud!`,
        };
      } else {
        const errMsg = res.errors.join(' | ');
        showToast(`Supabase sync issue: ${errMsg}`, 'error');
        return { success: false, message: errMsg };
      }
    } catch (err: any) {
      showToast(`Sync failed: ${err.message}`, 'error');
      return { success: false, message: err.message };
    }
  };

  const saveSupabaseConfig = (url: string, key: string) => {
    updateSupabaseCredentials(url, key);
    setSupabaseConfigState({ url, key });
    showToast('Supabase credentials updated.', 'success');
    testSupabase();
  };

  const resetSupabaseConfig = () => {
    resetSupabaseCredentials();
    setSupabaseConfigState(getSupabaseConfig());
    showToast('Supabase credentials reset to defaults.', 'info');
    testSupabase();
  };

  // Initial Supabase connection check on boot
  useEffect(() => {
    const initSupabase = async () => {
      try {
        const res = await testSupabaseConnection();
        if (res.success) {
          setSupabaseStatus('connected');
          setSupabaseMessage(res.message);

          // If listings table exists and has rows, hydrate
          if (res.tablesAvailable && res.tablesAvailable.includes('listings')) {
            const remote = await fetchListingsFromSupabase();
            if (remote && remote.length > 0) {
              setListings(remote);
            }
          }
        } else {
          setSupabaseStatus('error');
          setSupabaseMessage(res.message);
        }
      } catch (err: any) {
        setSupabaseStatus('error');
        setSupabaseMessage(err.message || 'Supabase connectivity error');
      }
    };

    initSupabase();
  }, []);

  // Admin Authentication
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADMIN_LOGGED_IN);
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const [adminProfile, setAdminProfile] = useState<AdminProfileData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADMIN_PROFILE);
      return saved ? JSON.parse(saved) : INITIAL_ADMIN_PROFILE;
    } catch {
      return INITIAL_ADMIN_PROFILE;
    }
  });

  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>('dashboard');
  const [adminEditingListingId, setAdminEditingListingId] = useState<string | null>(null);

  // Listings
  const [listings, setListings] = useState<Listing[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LISTINGS);
      return saved ? JSON.parse(saved) : INITIAL_LISTINGS;
    } catch {
      return INITIAL_LISTINGS;
    }
  });

  // Categories
  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });

  // Locations
  const [locations, setLocations] = useState<LocationItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LOCATIONS);
      return saved ? JSON.parse(saved) : INITIAL_LOCATIONS;
    } catch {
      return INITIAL_LOCATIONS;
    }
  });

  // Settings
  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  });

  // Banners
  const [banners, setBanners] = useState<Banner[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BANNERS);
      return saved ? JSON.parse(saved) : INITIAL_BANNERS;
    } catch {
      return INITIAL_BANNERS;
    }
  });

  // Reviews
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // Admin Messages
  const [adminMessages, setAdminMessages] = useState<AdminMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADMIN_MESSAGES);
      return saved ? JSON.parse(saved) : INITIAL_ADMIN_MESSAGES;
    } catch {
      return INITIAL_ADMIN_MESSAGES;
    }
  });

  // Admin Notifications
  const [adminNotifications, setAdminNotifications] = useState<AdminNotification[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADMIN_NOTIFICATIONS);
      return saved ? JSON.parse(saved) : INITIAL_ADMIN_NOTIFICATIONS;
    } catch {
      return INITIAL_ADMIN_NOTIFICATIONS;
    }
  });

  // Activity Logs
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS);
      return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
    } catch {
      return INITIAL_ACTIVITY_LOGS;
    }
  });

  // User Activities
  const [userActivities, setUserActivities] = useState<UserActivityEvent[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER_ACTIVITIES);
      return saved ? JSON.parse(saved) : INITIAL_USER_ACTIVITIES;
    } catch {
      return INITIAL_USER_ACTIVITIES;
    }
  });

  // Currency
  const [activeCurrency, setActiveCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENCY) as CurrencyCode;
      return saved || settings.defaultCurrency || 'PKR';
    } catch {
      return 'PKR';
    }
  });

  const setActiveCurrency = (c: CurrencyCode) => {
    setActiveCurrencyState(c);
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENCY, c);
    } catch (e) {
      console.error(e);
    }
  };

  // Favorites
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return saved ? JSON.parse(saved) : ['mot-001', 'elec-001', 'prop-001'];
    } catch {
      return ['mot-001', 'elec-001', 'prop-001'];
    }
  });

  // Recently Viewed
  const [recentlyViewed, setRecentlyViewed] = useState<Listing[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Comparison
  const [comparisonList, setComparisonList] = useState<Listing[]>([]);

  // Inquiries
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'inq-demo-1',
        listingId: 'mot-001',
        listingTitle: 'Toyota Land Cruiser LC300 ZX V6 Twin-Turbo 2024',
        listingImage: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=600&q=80',
        listingPrice: 118000000,
        listingCurrency: 'PKR',
        customerName: 'Hamza Tariq',
        customerEmail: 'hamza.tariq@example.com',
        customerPhone: '+92 321 5567890',
        message: 'Hello, I would like to confirm if this vehicle is physically in the Islamabad showroom for inspection on Saturday.',
        inquiryType: 'schedule_viewing',
        preferredViewingDate: '2026-08-22',
        preferredViewingTime: '15:00',
        status: 'in_progress',
        createdAt: '2026-08-19T10:30:00Z',
        adminNotes: 'Customer confirmed for Saturday 3pm appointment.',
      },
    ];
  });

  // Customer Profile & Customer List
  const [customers, setCustomers] = useState<CustomerProfile[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
      return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
    } catch {
      return INITIAL_CUSTOMERS;
    }
  });

  const [customerProfile, setCustomerProfile] = useState<CustomerProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS[0];
    } catch {
      return INITIAL_CUSTOMERS[0];
    }
  });

  const [isCustomerLoggedIn, setIsCustomerLoggedIn] = useState<boolean>(true);

  // View state & Routing
  const [currentView, setCurrentView] = useState<ActiveView>('home');
  const [selectedListingSlug, setSelectedListingSlug] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | null>(null);
  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTER_STATE);

  // Modals
  const [inquiryModalOpen, setInquiryModalOpen] = useState<boolean>(false);
  const [inquiryTargetListing, setInquiryTargetListing] = useState<Listing | null>(null);
  const [inquiryTypeDefault, setInquiryTypeDefault] = useState<'general' | 'price_offer' | 'schedule_viewing' | 'availability'>('general');
  const [quickViewListing, setQuickViewListing] = useState<Listing | null>(null);
  const [shareModalListing, setShareModalListing] = useState<Listing | null>(null);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState<boolean>(false);
  const [adminModalOpen, setAdminModalOpen] = useState<boolean>(false);

  // Persistence effects
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    } catch (e) {
      console.error(e);
    }
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    } catch (e) {
      console.error(e);
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LOCATIONS, JSON.stringify(locations));
    } catch (e) {
      console.error(e);
    }
  }, [locations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error(e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BANNERS, JSON.stringify(banners));
    } catch (e) {
      console.error(e);
    }
  }, [banners]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_MESSAGES, JSON.stringify(adminMessages));
    } catch (e) {
      console.error(e);
    }
  }, [adminMessages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_NOTIFICATIONS, JSON.stringify(adminNotifications));
    } catch (e) {
      console.error(e);
    }
  }, [adminNotifications]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(activityLogs));
    } catch (e) {
      console.error(e);
    }
  }, [activityLogs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_ACTIVITIES, JSON.stringify(userActivities));
    } catch (e) {
      console.error(e);
    }
  }, [userActivities]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
    } catch (e) {
      console.error(e);
    }
  }, [customers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    } catch (e) {
      console.error(e);
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_LOGGED_IN, String(isAdminLoggedIn));
    } catch (e) {
      console.error(e);
    }
  }, [isAdminLoggedIn]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_PROFILE, JSON.stringify(adminProfile));
    } catch (e) {
      console.error(e);
    }
  }, [adminProfile]);

  // Logging helpers
  const logAdminActivity = (action: string, targetType: ActivityLogItem['targetType'], targetTitle: string, targetId?: string) => {
    const newLog: ActivityLogItem = {
      id: `act-${Date.now()}`,
      action,
      adminName: adminProfile.name || 'Executive Administrator',
      targetType,
      targetTitle,
      targetId,
      timestamp: new Date().toISOString(),
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  const logUserActivity = (event: Omit<UserActivityEvent, 'id' | 'timestamp'>) => {
    const newEvent: UserActivityEvent = {
      ...event,
      id: `uact-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setUserActivities((prev) => [newEvent, ...prev]);
  };

  // Admin Auth Methods
  const adminLogin = (email: string, pass: string): boolean => {
    // Check credentials (accepts standard store admin credentials or admin123 key)
    const validEmail = email.trim().toLowerCase() === 'admin@meridian-direct.com' || email.trim().toLowerCase() === 'admin' || email.trim() === '';
    const validPass = pass === 'admin123' || pass === 'password' || pass === 'admin';

    if (validPass && (validEmail || email.length > 3)) {
      setIsAdminLoggedIn(true);
      setCurrentView('admin');
      setActiveAdminTab('dashboard');
      logAdminActivity('Administrator Logged In', 'auth', `Session started by ${email || 'admin'}`);
      showToast('Welcome back, Administrator. Control center active.', 'success');
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    logAdminActivity('Administrator Logged Out', 'auth', 'Session ended');
    setIsAdminLoggedIn(false);
    setCurrentView('admin_login');
    showToast('Logged out of Admin Control Center.', 'info');
  };

  const updateAdminProfile = (updates: Partial<AdminProfileData>) => {
    setAdminProfile((prev) => ({ ...prev, ...updates }));
    logAdminActivity('Updated Admin Profile', 'settings', 'Profile credentials updated');
    showToast('Admin Profile updated successfully.', 'success');
  };

  // Active listing compute
  const activeListing = useMemo(() => {
    if (!selectedListingSlug) return null;
    return listings.find((l) => l.slug === selectedListingSlug || l.id === selectedListingSlug) || null;
  }, [selectedListingSlug, listings]);

  // Favorites
  const toggleFavorite = (listingId: string) => {
    const target = listings.find((l) => l.id === listingId);
    setFavorites((prev) => {
      const exists = prev.includes(listingId);
      if (exists) {
        return prev.filter((id) => id !== listingId);
      } else {
        if (target) {
          logUserActivity({
            customerName: customerProfile.name,
            customerEmail: customerProfile.email,
            type: 'favorited',
            listingId: target.id,
            listingTitle: target.title,
            listingImage: target.images[0] || '',
          });
        }
        return [...prev, listingId];
      }
    });
  };

  const isFavorite = (listingId: string) => favorites.includes(listingId);

  // Recently Viewed
  const addToRecentlyViewed = (listing: Listing) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((l) => l.id !== listing.id);
      return [listing, ...filtered].slice(0, 10);
    });
    logUserActivity({
      customerName: customerProfile.name,
      customerEmail: customerProfile.email,
      type: 'viewed',
      listingId: listing.id,
      listingTitle: listing.title,
      listingImage: listing.images[0] || '',
    });
  };

  // Comparison
  const toggleComparison = (listing: Listing) => {
    setComparisonList((prev) => {
      const exists = prev.some((l) => l.id === listing.id);
      if (exists) {
        return prev.filter((l) => l.id !== listing.id);
      }
      if (prev.length >= 4) {
        showToast('You can compare up to 4 listings simultaneously.', 'info');
        return prev;
      }
      logUserActivity({
        customerName: customerProfile.name,
        customerEmail: customerProfile.email,
        type: 'compared',
        listingId: listing.id,
        listingTitle: listing.title,
        listingImage: listing.images[0] || '',
      });
      return [...prev, listing];
    });
  };

  const isInComparison = (listingId: string) => comparisonList.some((l) => l.id === listingId);
  const clearComparison = () => setComparisonList([]);

  // Navigation helpers
  const navigateToListing = (slug: string) => {
    setSelectedListingSlug(slug);
    setCurrentView('listing_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const target = listings.find((l) => l.slug === slug || l.id === slug);
    if (target) {
      addToRecentlyViewed(target);
    }
  };

  const navigateToCategory = (categoryId: CategoryId, subcategoryId?: string) => {
    setSelectedCategoryId(categoryId);
    setFilterState((prev) => ({
      ...prev,
      categoryId,
      subcategoryId: subcategoryId || 'all',
      searchQuery: '',
      specs: {},
    }));
    setCurrentView('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSearch = (query = '', categoryId: CategoryId | 'all' = 'all', city = 'all') => {
    setFilterState((prev) => ({
      ...prev,
      searchQuery: query,
      categoryId,
      city: city || 'all',
    }));
    setCurrentView('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setFilterState(DEFAULT_FILTER_STATE);
  };

  // Filtered listings
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      if (currentView !== 'admin' && (item.status === 'draft' || item.status === 'archived')) {
        return false;
      }

      if (filterState.categoryId && filterState.categoryId !== 'all') {
        if (item.categoryId !== filterState.categoryId) return false;
      }

      if (filterState.subcategoryId && filterState.subcategoryId !== 'all') {
        if (item.subcategoryId !== filterState.subcategoryId) return false;
      }

      if (filterState.city && filterState.city !== 'all') {
        if (item.location.city.toLowerCase() !== filterState.city.toLowerCase()) return false;
      }

      if (filterState.minPrice !== undefined && item.price < filterState.minPrice) return false;
      if (filterState.maxPrice !== undefined && item.price > filterState.maxPrice) return false;

      if (filterState.condition && filterState.condition !== 'all') {
        if (item.condition !== filterState.condition) return false;
      }

      if (filterState.status && filterState.status !== 'all') {
        if (item.status !== filterState.status) return false;
      }

      if (filterState.onlyFeatured && !item.isFeatured) return false;
      if (filterState.allowsViewingOnly && !item.allowsViewing) return false;

      if (filterState.specs && Object.keys(filterState.specs).length > 0) {
        for (const [key, val] of Object.entries(filterState.specs)) {
          if (val === undefined || val === '' || val === 'all') continue;
          const itemVal = item.specifications[key];
          if (Array.isArray(val) && val.length > 0) {
            if (!val.includes(String(itemVal))) return false;
          } else if (typeof val === 'string' && val !== 'all') {
            if (String(itemVal).toLowerCase() !== val.toLowerCase()) return false;
          }
        }
      }

      if (filterState.searchQuery.trim()) {
        const q = filterState.searchQuery.toLowerCase().trim();
        const inTitle = item.title.toLowerCase().includes(q);
        const inSku = item.sku.toLowerCase().includes(q);
        const inDesc = item.description.toLowerCase().includes(q);
        const inCity = item.location.city.toLowerCase().includes(q);
        const inArea = item.location.area.toLowerCase().includes(q);
        const inFeatures = item.features.some((f) => f.toLowerCase().includes(q));
        const inSpecs = Object.values(item.specifications).some((v) => String(v).toLowerCase().includes(q));

        if (!inTitle && !inSku && !inDesc && !inCity && !inArea && !inFeatures && !inSpecs) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (filterState.sortBy === 'newest') {
        return new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime();
      }
      if (filterState.sortBy === 'price_asc') {
        return a.price - b.price;
      }
      if (filterState.sortBy === 'price_desc') {
        return b.price - a.price;
      }
      if (filterState.sortBy === 'popular') {
        return b.viewsCount - a.viewsCount;
      }
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime();
    });
  }, [listings, filterState, currentView]);

  // Inquiries
  const submitInquiry = async (
    inquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'status'>
  ): Promise<boolean> => {
    const newInquiry: Inquiry = {
      ...inquiryData,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    setInquiries((prev) => [newInquiry, ...prev]);

    // Push notification to admin
    const newNotif: AdminNotification = {
      id: `notif-${Date.now()}`,
      title: 'New Customer Inquiry',
      message: `${inquiryData.customerName} sent an inquiry for "${inquiryData.listingTitle}".`,
      type: 'inquiry',
      link: 'inquiries',
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setAdminNotifications((prev) => [newNotif, ...prev]);

    logUserActivity({
      customerName: inquiryData.customerName,
      customerEmail: inquiryData.customerEmail,
      type: 'inquiry_submitted',
      listingId: inquiryData.listingId,
      listingTitle: inquiryData.listingTitle,
      listingImage: inquiryData.listingImage,
    });

    // Background sync to Supabase database
    insertInquiryToSupabase(newInquiry).catch((err) => console.warn('Supabase inquiry background sync:', err));

    showToast('Inquiry submitted successfully! Our showroom team will contact you shortly.', 'success');
    return true;
  };

  const updateInquiryStatus = (id: string, status: Inquiry['status'], notes?: string) => {
    setInquiries((prev) =>
      prev.map((inq) => {
        if (inq.id === id) {
          return {
            ...inq,
            status,
            adminNotes: notes !== undefined ? notes : inq.adminNotes,
          };
        }
        return inq;
      })
    );
    logAdminActivity(`Updated Inquiry Status to ${status}`, 'inquiry', `Inquiry #${id}`);
    showToast(`Inquiry marked as ${status.replace('_', ' ')}.`, 'info');
  };

  const deleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
    logAdminActivity('Deleted Inquiry', 'inquiry', `Inquiry #${id}`);
    showToast('Inquiry deleted.', 'info');
  };

  // Customers
  const updateCustomerProfile = (p: Partial<CustomerProfile>) => {
    setCustomerProfile((prev) => ({ ...prev, ...p }));
  };

  const updateCustomer = (id: string, updates: Partial<CustomerProfile>) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    logAdminActivity('Updated Customer Profile', 'customer', `Customer #${id}`);
    showToast('Customer record updated.', 'success');
  };

  const deleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    logAdminActivity('Deleted Customer', 'customer', `Customer #${id}`);
    showToast('Customer removed.', 'info');
  };

  // Admin Listings CRUD
  const createListing = (l: Omit<Listing, 'id' | 'slug' | 'viewsCount' | 'favoritesCount'>): string => {
    const slug = l.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newId = `list-${Date.now()}`;
    const newListing: Listing = {
      ...l,
      id: newId,
      slug: `${slug}-${Math.floor(1000 + Math.random() * 9000)}`,
      viewsCount: 1,
      favoritesCount: 0,
      inquiriesCount: 0,
      datePosted: l.datePosted || new Date().toISOString().split('T')[0],
      metrics: {
        views: 1,
        favorites: 0,
        inquiries: 0,
        whatsappClicks: 0,
        callClicks: 0,
        shares: 0,
      },
    };
    setListings((prev) => [newListing, ...prev]);
    logAdminActivity('Created Listing', 'listing', newListing.title, newListing.id);
    saveListingToSupabase(newListing).catch((err) => console.warn('Supabase createListing sync:', err));
    showToast(`Listing "${newListing.title}" created successfully!`, 'success');
    return newListing.id;
  };

  const updateListing = (id: string, l: Partial<Listing>) => {
    let updatedListingObj: Listing | null = null;
    setListings((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = {
            ...item,
            ...l,
            updatedAt: new Date().toISOString(),
            soldAt: l.status === 'sold' && item.status !== 'sold' ? new Date().toISOString() : item.soldAt,
          };
          updatedListingObj = updated;
          return updated;
        }
        return item;
      })
    );
    const target = listings.find((item) => item.id === id);
    if (updatedListingObj) {
      saveListingToSupabase(updatedListingObj).catch((err) => console.warn('Supabase updateListing sync:', err));
    }
    logAdminActivity('Updated Listing', 'listing', target ? target.title : id, id);
    showToast('Listing updated successfully.', 'success');
  };

  const deleteListing = (id: string) => {
    const target = listings.find((item) => item.id === id);
    setListings((prev) => prev.filter((item) => item.id !== id));
    deleteListingFromSupabase(id).catch((err) => console.warn('Supabase deleteListing sync:', err));
    logAdminActivity('Deleted Listing', 'listing', target ? target.title : id, id);
    showToast('Listing permanently deleted.', 'info');
  };

  const duplicateListing = (id: string) => {
    const original = listings.find((item) => item.id === id);
    if (!original) return;

    const newId = `list-${Date.now()}`;
    const cleanSlug = original.slug.replace(/-\d+$/, '');
    const duplicated: Listing = {
      ...original,
      id: newId,
      title: `${original.title} (Copy)`,
      sku: `${original.sku}-COPY`,
      slug: `${cleanSlug}-copy-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'draft',
      isFeatured: false,
      datePosted: new Date().toISOString().split('T')[0],
      viewsCount: 0,
      favoritesCount: 0,
      inquiriesCount: 0,
    };
    setListings((prev) => [duplicated, ...prev]);
    logAdminActivity('Duplicated Listing', 'listing', duplicated.title, duplicated.id);
    showToast(`Duplicated as draft: "${duplicated.title}"`, 'success');
  };

  const bulkUpdateListingsStatus = (ids: string[], status: Listing['status']) => {
    setListings((prev) =>
      prev.map((item) =>
        ids.includes(item.id)
          ? {
              ...item,
              status,
              soldAt: status === 'sold' ? new Date().toISOString() : item.soldAt,
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );
    logAdminActivity(`Bulk Updated ${ids.length} Listings to ${status}`, 'listing', `${ids.length} items`);
    showToast(`Updated status of ${ids.length} listings to ${status}.`, 'success');
  };

  const bulkDeleteListings = (ids: string[]) => {
    setListings((prev) => prev.filter((item) => !ids.includes(item.id)));
    logAdminActivity(`Bulk Deleted ${ids.length} Listings`, 'listing', `${ids.length} items`);
    showToast(`Permanently deleted ${ids.length} listings.`, 'info');
  };

  const bulkFeatureListings = (ids: string[], isFeatured: boolean) => {
    setListings((prev) =>
      prev.map((item) =>
        ids.includes(item.id) ? { ...item, isFeatured, updatedAt: new Date().toISOString() } : item
      )
    );
    logAdminActivity(`Bulk ${isFeatured ? 'Featured' : 'Unfeatured'} ${ids.length} Listings`, 'listing', `${ids.length} items`);
    showToast(`${isFeatured ? 'Featured' : 'Unfeatured'} ${ids.length} listings.`, 'success');
  };

  // Categories CRUD
  const createCategory = (cat: Category) => {
    setCategories((prev) => [...prev, cat]);
    logAdminActivity('Created Category', 'category', cat.name, cat.id);
    showToast(`Category "${cat.name}" added.`, 'success');
  };

  const updateCategory = (id: CategoryId, cat: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...cat } : item))
    );
    logAdminActivity('Updated Category', 'category', cat.name || id, id);
    showToast('Category updated.', 'success');
  };

  const deleteCategory = (id: CategoryId) => {
    const activeCount = listings.filter((l) => l.categoryId === id).length;
    if (activeCount > 0) {
      showToast(`Cannot delete category with ${activeCount} active listings. Reassign listings first.`, 'error');
      return { success: false, message: `Category has ${activeCount} active listings.` };
    }
    setCategories((prev) => prev.filter((item) => item.id !== id));
    logAdminActivity('Deleted Category', 'category', id, id);
    showToast('Category removed.', 'info');
    return { success: true };
  };

  // Locations CRUD
  const createLocation = (loc: LocationItem) => {
    setLocations((prev) => [...prev, loc]);
    logAdminActivity('Created Location', 'location', loc.city, loc.id);
    showToast(`Location "${loc.city}" added.`, 'success');
  };

  const updateLocation = (id: string, loc: Partial<LocationItem>) => {
    setLocations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...loc } : item))
    );
    logAdminActivity('Updated Location', 'location', loc.city || id, id);
    showToast('Location updated.', 'success');
  };

  const deleteLocation = (id: string) => {
    setLocations((prev) => prev.filter((item) => item.id !== id));
    logAdminActivity('Deleted Location', 'location', id, id);
    showToast('Location removed.', 'info');
  };

  // Banners CRUD
  const createBanner = (b: Omit<Banner, 'id'>) => {
    const newBanner: Banner = {
      ...b,
      id: `ban-${Date.now()}`,
    };
    setBanners((prev) => [...prev, newBanner]);
    logAdminActivity('Created Banner', 'banner', newBanner.title, newBanner.id);
    showToast('Banner created.', 'success');
  };

  const updateBanner = (id: string, b: Partial<Banner>) => {
    setBanners((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...b } : item))
    );
    logAdminActivity('Updated Banner', 'banner', b.title || id, id);
    showToast('Banner updated.', 'success');
  };

  const deleteBanner = (id: string) => {
    setBanners((prev) => prev.filter((item) => item.id !== id));
    logAdminActivity('Deleted Banner', 'banner', id, id);
    showToast('Banner removed.', 'info');
  };

  // Reviews Moderation
  const updateReviewStatus = (id: string, status: Review['status']) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    logAdminActivity(`Moderated Review: ${status}`, 'review', `Review #${id}`, id);
    showToast(`Review marked as ${status}.`, 'info');
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    logAdminActivity('Deleted Review', 'review', `Review #${id}`, id);
    showToast('Review removed.', 'info');
  };

  // Messages Inbox
  const markMessageAsRead = (id: string, isRead: boolean) => {
    setAdminMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead } : m))
    );
  };

  const toggleMessageImportant = (id: string) => {
    setAdminMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isImportant: !m.isImportant } : m))
    );
  };

  const archiveMessage = (id: string) => {
    setAdminMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isArchived: true, folder: 'archived' } : m))
    );
    showToast('Message archived.', 'info');
  };

  const deleteMessage = (id: string) => {
    setAdminMessages((prev) => prev.filter((m) => m.id !== id));
    showToast('Message deleted.', 'info');
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setAdminNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setAdminNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('All notifications marked as read.', 'info');
  };

  const clearNotifications = () => {
    setAdminNotifications([]);
    showToast('Notifications cleared.', 'info');
  };

  // Settings & CMS
  const updateSiteSettings = (s: Partial<SiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...s }));
    logAdminActivity('Updated Site Settings / CMS', 'settings', 'Site configurations saved');
    showToast('Site settings saved successfully.', 'success');
  };

  const resetToDemoData = () => {
    setListings(INITIAL_LISTINGS);
    setCategories(INITIAL_CATEGORIES);
    setLocations(INITIAL_LOCATIONS);
    setSettings(INITIAL_SETTINGS);
    setBanners(INITIAL_BANNERS);
    setReviews(INITIAL_REVIEWS);
    setAdminMessages(INITIAL_ADMIN_MESSAGES);
    setAdminNotifications(INITIAL_ADMIN_NOTIFICATIONS);
    setActivityLogs(INITIAL_ACTIVITY_LOGS);
    setCustomers(INITIAL_CUSTOMERS);
    setAdminProfile(INITIAL_ADMIN_PROFILE);
    localStorage.clear();
    showToast('Restored demo data and cleared browser storage.', 'info');
  };

  return (
    <MarketplaceContext.Provider
      value={{
        listings,
        categories,
        locations,
        settings,
        activeCurrency,
        setActiveCurrency,
        favorites,
        toggleFavorite,
        isFavorite,
        recentlyViewed,
        addToRecentlyViewed,
        comparisonList,
        toggleComparison,
        isInComparison,
        clearComparison,
        inquiries,
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        customerProfile,
        updateCustomerProfile,
        isCustomerLoggedIn,
        setIsCustomerLoggedIn,
        customers,
        updateCustomer,
        deleteCustomer,
        currentView,
        setCurrentView,
        selectedListingSlug,
        setSelectedListingSlug,
        selectedCategoryId,
        setSelectedCategoryId,
        activeListing,
        navigateToListing,
        navigateToCategory,
        navigateToSearch,
        filterState,
        setFilterState,
        resetFilters,
        filteredListings,

        // Admin Auth & Tab routing
        isAdminLoggedIn,
        adminLogin,
        adminLogout,
        activeAdminTab,
        setActiveAdminTab,
        adminEditingListingId,
        setAdminEditingListingId,
        adminProfile,
        updateAdminProfile,

        // Admin Listings CRUD & Actions
        createListing,
        updateListing,
        deleteListing,
        duplicateListing,
        bulkUpdateListingsStatus,
        bulkDeleteListings,
        bulkFeatureListings,

        // Categories CRUD
        createCategory,
        updateCategory,
        deleteCategory,

        // Locations CRUD
        createLocation,
        updateLocation,
        deleteLocation,

        // Banners CRUD
        banners,
        createBanner,
        updateBanner,
        deleteBanner,

        // Reviews Moderation
        reviews,
        updateReviewStatus,
        deleteReview,

        // Admin Messages
        adminMessages,
        markMessageAsRead,
        toggleMessageImportant,
        archiveMessage,
        deleteMessage,

        // Notifications
        adminNotifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearNotifications,

        // Activities & Logs
        activityLogs,
        userActivities,
        logAdminActivity,

        // Site Settings & CMS
        updateSiteSettings,
        resetToDemoData,

        // Supabase Cloud Integration
        supabaseStatus,
        supabaseMessage,
        supabaseConfig,
        testSupabase,
        pushToSupabase,
        pullFromSupabase,
        saveSupabaseConfig,
        resetSupabaseConfig,

        // Toast System
        toast,
        showToast,

        // Modals & Drawers
        inquiryModalOpen,
        setInquiryModalOpen,
        inquiryTargetListing,
        setInquiryTargetListing,
        inquiryTypeDefault,
        setInquiryTypeDefault,
        quickViewListing,
        setQuickViewListing,
        shareModalListing,
        setShareModalListing,
        filterDrawerOpen,
        setFilterDrawerOpen,
        adminModalOpen,
        setAdminModalOpen,
      }}
    >
      {children}

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-xs font-semibold max-w-md ${
              toast.type === 'error'
                ? 'bg-red-950/90 border-red-500/50 text-red-200'
                : toast.type === 'info'
                ? 'bg-[#1a1a1a] border-white/20 text-white'
                : 'bg-[#161616] border-[#C5A059]/60 text-white'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                toast.type === 'error' ? 'bg-red-400' : toast.type === 'info' ? 'bg-blue-400' : 'bg-[#C5A059]'
              }`}
            />
            <span className="flex-1">{toast.message}</span>
          </div>
        </div>
      )}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};

