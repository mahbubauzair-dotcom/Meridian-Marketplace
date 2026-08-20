export type CategoryId = 'motors' | 'property' | 'electronics' | 'home-furniture' | 'fashion-watches' | 'commercial-services';

export type CurrencyCode = 'PKR' | 'AED' | 'USD' | 'EUR';

export type ListingCondition = 'Brand New' | 'Like New' | 'Excellent' | 'Good' | 'Fair' | 'N/A';

export type ListingStatus = 'published' | 'featured' | 'sold' | 'reserved' | 'draft' | 'archived' | 'expired' | 'pending';

export type PriceType = 'fixed' | 'negotiable' | 'contact_for_price';

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  iconName?: string;
  itemCount?: number;
}

export interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  iconName: string;
  description: string;
  image: string;
  listingCount: number;
  status?: 'active' | 'inactive';
  displayOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  subcategories: Subcategory[];
  icon?: string;
  isPopular?: boolean;
}

export interface ListingLocation {
  country: string;
  city: string;
  area: string;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface ListingPerformanceMetrics {
  views: number;
  favorites: number;
  inquiries: number;
  whatsappClicks: number;
  callClicks: number;
  shares: number;
}

export interface Listing {
  id: string;
  slug: string;
  sku: string;
  title: string;
  categoryId: CategoryId;
  subcategoryId: string;
  price: number;
  originalPrice?: number;
  priceType: PriceType;
  currency: CurrencyCode;
  condition: ListingCondition;
  status: ListingStatus;
  isFeatured: boolean;
  featuredUntil?: string;
  isVerified: boolean;
  datePosted: string;
  updatedAt?: string;
  soldAt?: string;
  expiresAt?: string;
  viewsCount: number;
  favoritesCount: number;
  inquiriesCount?: number;
  location: ListingLocation;
  images: string[];
  description: string;
  specifications: Record<string, string | number | boolean>;
  features: string[];
  tags?: string[];
  allowsViewing: boolean;
  sellerNotes?: string;
  seoTitle?: string;
  seoDescription?: string;
  metrics?: ListingPerformanceMetrics;
}

export interface LocationItem {
  id: string;
  city: string;
  region: string;
  area?: string;
  country: string;
  listingCount: number;
  image: string;
  isPopular?: boolean;
  status?: 'active' | 'inactive';
  displayOrder?: number;
  phone?: string;
  address?: string;
  managerName?: string;
}

export type Location = LocationItem;

export interface Inquiry {
  id: string;
  listingId: string;
  listingTitle: string;
  listingImage?: string;
  listingPrice: number;
  listingCurrency?: CurrencyCode;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  message: string;
  inquiryType: 'general' | 'price_offer' | 'schedule_viewing' | 'availability';
  offerPrice?: number;
  offeredPrice?: number;
  preferredDate?: string;
  preferredTime?: string;
  preferredViewingDate?: string;
  preferredViewingTime?: string;
  status: 'new' | 'in_progress' | 'scheduled' | 'contacted' | 'resolved' | 'closed';
  createdAt: string;
  adminNotes?: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  avatar?: string;
  joinedDate: string;
  status: 'active' | 'blocked' | 'disabled';
  notificationsEnabled?: boolean;
  emailUpdates?: boolean;
  smsAlerts?: boolean;
  favoritesCount?: number;
  inquiriesCount?: number;
  lastActivity?: string;
  notes?: string;
  adminNotes?: string;
}

export type Customer = CustomerProfile;

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageUrl?: string;
  buttonText?: string;
  buttonUrl?: string;
  linkUrl?: string;
  tag?: string;
  categoryTag?: string;
  status?: 'active' | 'inactive';
  isActive?: boolean;
  startDate?: string;
  endDate?: string;
  order?: number;
  displayOrder?: number;
}

export interface Review {
  id: string;
  authorName?: string;
  customerName?: string;
  customerEmail?: string;
  customerAvatar?: string;
  rating: number;
  comment?: string;
  reviewText?: string;
  date?: string;
  listingId: string;
  listingTitle: string;
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
  isVerifiedPurchase?: boolean;
}

export interface AdminMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  senderRole?: string;
  subject: string;
  body?: string;
  content?: string;
  listingId?: string;
  listingTitle?: string;
  createdAt: string;
  isRead: boolean;
  isStarred?: boolean;
  isImportant?: boolean;
  isArchived?: boolean;
  folder?: 'inbox' | 'archived' | 'trash';
}

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  type: 'inquiry' | 'customer' | 'listing_expiring' | 'listing_sold' | 'review' | 'system';
  link?: string;
  createdAt: string;
  isRead: boolean;
}

export interface ActivityLogItem {
  id: string;
  action: string;
  adminName: string;
  targetType: string;
  targetTitle?: string;
  details?: string;
  targetId?: string;
  timestamp: string;
  ip?: string;
}

export type ActivityLog = ActivityLogItem;

export interface UserActivityEvent {
  id: string;
  customerId?: string;
  userName?: string;
  customerName?: string;
  customerEmail?: string;
  type?: string;
  activityType?: string;
  details?: string;
  listingId?: string;
  listingTitle?: string;
  listingImage?: string;
  timestamp: string;
}

export interface BusinessDayHours {
  open: boolean;
  openTime: string;
  closeTime: string;
}

export interface BusinessHoursSchedule {
  monday: BusinessDayHours;
  tuesday: BusinessDayHours;
  wednesday: BusinessDayHours;
  thursday: BusinessDayHours;
  friday: BusinessDayHours;
  saturday: BusinessDayHours;
  sunday: BusinessDayHours;
}

export interface HomepageSectionConfig {
  id: string;
  name: string;
  enabled: boolean;
  title: string;
  subtitle?: string;
  displayOrder: number;
}

export interface HomepageCMS {
  hero: {
    heading: string;
    description: string;
    backgroundImage: string;
    searchPlaceholder: string;
    ctaPrimaryText: string;
    ctaSecondaryText: string;
    badgeText: string;
  };
  sections: {
    hero: HomepageSectionConfig;
    popularCategories: HomepageSectionConfig;
    featuredListings: HomepageSectionConfig;
    latestListings: HomepageSectionConfig;
    locationSection: HomepageSectionConfig;
    promotionalBanner: HomepageSectionConfig;
    whyChooseUs: HomepageSectionConfig;
    customerCta: HomepageSectionConfig;
  };
}

export interface SEOSettings {
  metaTitle?: string;
  metaDescription?: string;
  siteTitle?: string;
  defaultOgImage?: string;
  twitterCardImage?: string;
  defaultKeywords?: string;
  canonicalUrl?: string;
  homepageTitle?: string;
  homepageDescription?: string;
  categoriesTitle?: string;
  categoriesDescription?: string;
}

export interface AdminProfileData {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  lastLogin: string;
  phone?: string;
  password?: string;
}

export interface SiteSettings {
  businessName: string;
  tagline: string;
  badgeText: string;
  logoUrl?: string;
  faviconUrl?: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  country: string;
  operatingHours: any;
  businessHours?: BusinessHoursSchedule;
  defaultCurrency: CurrencyCode;
  currencyRates: Record<CurrencyCode, number>;
  defaultCountry: string;
  defaultCity: string;
  listingsPerPage: number;
  primaryColor?: string;
  accentColor?: string;
  contactPhone?: string;
  contactWhatsapp?: string;
  contactEmail?: string;
  showroomAddress?: string;
  announcementText?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    youtube?: string;
    tiktok?: string;
  };
  announcement?: {
    enabled: boolean;
    text: string;
    linkText?: string;
    linkUrl?: string;
  };
  trustPoints?: {
    title: string;
    description: string;
    icon: string;
  }[];
  homepageCMS?: HomepageCMS;
  seo?: SEOSettings;
  notificationsConfig?: {
    emailOnNewInquiry: boolean;
    smsOnNewInquiry: boolean;
    alertOnExpiringListing: boolean;
    weeklySummary: boolean;
  };
}

export interface FilterState {
  searchQuery: string;
  categoryId?: CategoryId | 'all';
  subcategoryId?: string | 'all';
  city?: string | 'all';
  minPrice?: number;
  maxPrice?: number;
  condition?: string | 'all';
  status?: string | 'all';
  onlyFeatured?: boolean;
  allowsViewingOnly?: boolean;
  specs: Record<string, string | number | boolean>;
  sortBy: 'recommended' | 'newest' | 'price_asc' | 'price_desc' | 'popular';
}

export type AdminTab = 
  | 'dashboard'
  | 'listings'
  | 'create_listing'
  | 'categories'
  | 'locations'
  | 'inquiries'
  | 'customers'
  | 'activity'
  | 'banners'
  | 'homepage'
  | 'reviews'
  | 'messages'
  | 'reports'
  | 'seo'
  | 'notifications'
  | 'activity_log'
  | 'activity_logs'
  | 'analytics'
  | 'settings'
  | 'profile';

export type ActiveView = 
  | 'home'
  | 'browse'
  | 'category'
  | 'listing_detail'
  | 'favorites'
  | 'compare'
  | 'account'
  | 'contact'
  | 'about'
  | 'terms'
  | 'admin_login'
  | 'admin';
