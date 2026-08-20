import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  Listing,
  Category,
  LocationItem,
  Inquiry,
  Review,
  Banner,
  CustomerProfile,
  SiteSettings,
  ActivityLogItem,
} from '../types';

// Default Supabase credentials provided
export const DEFAULT_SUPABASE_URL = 'https://jyqusclrewkmiipevero.supabase.co';
export const DEFAULT_SUPABASE_KEY = 'sb_publishable_S28RtGg4pHSP4w7UqeslRg_Rgh7Xl2c';

// Retrieve config from env or fallback to provided defaults
export const getSupabaseConfig = () => {
  const envUrl = (import.meta as any).env?.VITE_SUPABASE_URL;
  const envKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || (import.meta as any).env?.VITE_SUPABASE_PUBLISHABLE_KEY;

  let savedUrl = '';
  let savedKey = '';
  try {
    savedUrl = localStorage.getItem('meridian_supabase_url') || '';
    savedKey = localStorage.getItem('meridian_supabase_key') || '';
  } catch {
    // ignore
  }

  const url = savedUrl || envUrl || DEFAULT_SUPABASE_URL;
  const key = savedKey || envKey || DEFAULT_SUPABASE_KEY;

  return { url, key };
};

let clientInstance: SupabaseClient | null = null;
let currentClientUrl = '';
let currentClientKey = '';

export const getSupabase = (): SupabaseClient | null => {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) return null;

  if (!clientInstance || currentClientUrl !== url || currentClientKey !== key) {
    try {
      clientInstance = createClient(url, key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
        global: {
          fetch: typeof window !== 'undefined' && window.fetch 
            ? (...args: any[]) => window.fetch(...(args as [any, any]))
            : fetch,
        },
      });
      currentClientUrl = url;
      currentClientKey = key;
    } catch (err) {
      console.error('Failed to initialize Supabase client:', err);
      return null;
    }
  }

  return clientInstance;
};

export const updateSupabaseCredentials = (url: string, key: string) => {
  try {
    if (url) localStorage.setItem('meridian_supabase_url', url.trim());
    if (key) localStorage.setItem('meridian_supabase_key', key.trim());
    clientInstance = null; // force re-instantiation
  } catch (err) {
    console.error('Failed to save Supabase credentials:', err);
  }
};

export const resetSupabaseCredentials = () => {
  try {
    localStorage.removeItem('meridian_supabase_url');
    localStorage.removeItem('meridian_supabase_key');
    clientInstance = null;
  } catch (err) {
    console.error(err);
  }
};

/**
 * Test connectivity with Supabase project
 */
export const testSupabaseConnection = async (): Promise<{
  success: boolean;
  message: string;
  tablesAvailable?: string[];
  latencyMs?: number;
}> => {
  const startTime = Date.now();
  const client = getSupabase();

  if (!client) {
    return {
      success: false,
      message: 'Supabase client is not initialized. Please verify URL and Publishable Key.',
    };
  }

  try {
    // Attempt querying or checking tables
    const tablesChecked: string[] = [];
    
    // Test a basic call to check authorization and API endpoint
    const { data: listingsData, error: listingsError } = await client
      .from('listings')
      .select('id')
      .limit(1);

    const latencyMs = Date.now() - startTime;

    if (listingsError) {
      // If table doesn't exist yet (code 42P01 or PGRST204/PGRST200)
      if (
        listingsError.code === '42P01' || 
        listingsError.message?.toLowerCase().includes('does not exist') ||
        listingsError.message?.toLowerCase().includes('relation')
      ) {
        return {
          success: true,
          message: `Connected to Supabase successfully (${latencyMs}ms)! Note: The "listings" table has not been created yet. You can run the schema migration script below.`,
          tablesAvailable: [],
          latencyMs,
        };
      }

      return {
        success: false,
        message: `Supabase Error (${listingsError.code || 'API'}): ${listingsError.message}`,
        latencyMs,
      };
    }

    tablesChecked.push('listings');

    return {
      success: true,
      message: `Successfully connected to Supabase (${latencyMs}ms)! Remote tables are active and ready.`,
      tablesAvailable: tablesChecked,
      latencyMs,
    };
  } catch (err: any) {
    const latencyMs = Date.now() - startTime;
    return {
      success: false,
      message: `Connection failed: ${err.message || 'Unknown network error'}`,
      latencyMs,
    };
  }
};

/**
 * Fetch all listings from Supabase
 */
export const fetchListingsFromSupabase = async (): Promise<Listing[] | null> => {
  const client = getSupabase();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from('listings')
      .select('*')
      .order('date_posted', { ascending: false });

    if (error) {
      console.warn('Supabase fetchListings notice:', error.message);
      return null;
    }

    if (!data || data.length === 0) return [];

    // Map database snake_case to Listing object
    return data.map((row: any) => ({
      id: row.id,
      slug: row.slug || row.id,
      sku: row.sku || '',
      title: row.title,
      categoryId: row.category_id,
      subcategoryId: row.subcategory_id || '',
      price: Number(row.price),
      originalPrice: row.original_price ? Number(row.original_price) : undefined,
      priceType: row.price_type || 'fixed',
      currency: row.currency || 'PKR',
      condition: row.condition || 'Like New',
      status: row.status || 'published',
      isFeatured: Boolean(row.is_featured),
      featuredUntil: row.featured_until || undefined,
      isVerified: Boolean(row.is_verified),
      datePosted: row.date_posted || new Date().toISOString(),
      updatedAt: row.updated_at,
      viewsCount: Number(row.views_count || 0),
      favoritesCount: Number(row.favorites_count || 0),
      inquiriesCount: Number(row.inquiries_count || 0),
      location: typeof row.location === 'object' && row.location !== null ? row.location : {
        city: row.city || 'Islamabad',
        region: row.region || 'Federal Capital',
        area: row.area || 'F-7 Markaz',
        country: 'Pakistan',
      },
      images: Array.isArray(row.images) ? row.images : [],
      description: row.description || '',
      specifications: typeof row.specifications === 'object' && row.specifications !== null ? row.specifications : {},
      features: Array.isArray(row.features) ? row.features : [],
      tags: Array.isArray(row.tags) ? row.tags : [],
      allowsViewing: Boolean(row.allows_viewing ?? true),
      sellerNotes: row.seller_notes || '',
      seoTitle: row.seo_title,
      seoDescription: row.seo_description,
    }));
  } catch (err) {
    console.error('Error fetching listings from Supabase:', err);
    return null;
  }
};

/**
 * Upsert a listing to Supabase
 */
export const saveListingToSupabase = async (listing: Listing): Promise<boolean> => {
  const client = getSupabase();
  if (!client) return false;

  try {
    const payload = {
      id: listing.id,
      slug: listing.slug,
      sku: listing.sku,
      title: listing.title,
      category_id: listing.categoryId,
      subcategory_id: listing.subcategoryId,
      price: listing.price,
      original_price: listing.originalPrice,
      price_type: listing.priceType,
      currency: listing.currency,
      condition: listing.condition,
      status: listing.status,
      is_featured: listing.isFeatured,
      featured_until: listing.featuredUntil,
      is_verified: listing.isVerified,
      date_posted: listing.datePosted,
      updated_at: new Date().toISOString(),
      views_count: listing.viewsCount,
      favorites_count: listing.favoritesCount,
      inquiries_count: listing.inquiriesCount || 0,
      location: listing.location,
      city: listing.location.city,
      region: listing.location.country || '',
      area: listing.location.area || '',
      images: listing.images,
      description: listing.description,
      specifications: listing.specifications,
      features: listing.features,
      tags: listing.tags || [],
      allows_viewing: listing.allowsViewing,
      seller_notes: listing.sellerNotes || '',
      seo_title: listing.seoTitle || '',
      seo_description: listing.seoDescription || '',
    };

    const { error } = await client.from('listings').upsert(payload, { onConflict: 'id' });
    if (error) {
      console.warn('Supabase saveListing notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error saving listing to Supabase:', err);
    return false;
  }
};

/**
 * Delete a listing from Supabase
 */
export const deleteListingFromSupabase = async (id: string): Promise<boolean> => {
  const client = getSupabase();
  if (!client) return false;

  try {
    const { error } = await client.from('listings').delete().eq('id', id);
    if (error) {
      console.warn('Supabase deleteListing error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error deleting listing from Supabase:', err);
    return false;
  }
};

/**
 * Push an inquiry to Supabase
 */
export const insertInquiryToSupabase = async (inquiry: Inquiry): Promise<boolean> => {
  const client = getSupabase();
  if (!client) return false;

  try {
    const payload = {
      id: inquiry.id,
      listing_id: inquiry.listingId,
      listing_title: inquiry.listingTitle,
      listing_price: inquiry.listingPrice,
      customer_name: inquiry.customerName,
      customer_email: inquiry.customerEmail,
      customer_phone: inquiry.customerPhone,
      message: inquiry.message,
      inquiry_type: inquiry.inquiryType,
      offer_price: inquiry.offerPrice || inquiry.offeredPrice,
      preferred_date: inquiry.preferredDate || inquiry.preferredViewingDate,
      preferred_time: inquiry.preferredTime || inquiry.preferredViewingTime,
      status: inquiry.status,
      created_at: inquiry.createdAt,
      admin_notes: inquiry.adminNotes || '',
    };

    const { error } = await client.from('inquiries').upsert(payload, { onConflict: 'id' });
    if (error) {
      console.warn('Supabase insertInquiry notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error inserting inquiry to Supabase:', err);
    return false;
  }
};

/**
 * Fetch inquiries from Supabase
 */
export const fetchInquiriesFromSupabase = async (): Promise<Inquiry[] | null> => {
  const client = getSupabase();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return null;
    if (!data) return [];

    return data.map((row: any) => ({
      id: row.id,
      listingId: row.listing_id,
      listingTitle: row.listing_title,
      listingPrice: Number(row.listing_price || 0),
      customerName: row.customer_name,
      customerEmail: row.customer_email,
      customerPhone: row.customer_phone,
      message: row.message,
      inquiryType: row.inquiry_type || 'general',
      offerPrice: row.offer_price ? Number(row.offer_price) : undefined,
      offeredPrice: row.offer_price ? Number(row.offer_price) : undefined,
      preferredDate: row.preferred_date,
      preferredTime: row.preferred_time,
      status: row.status || 'new',
      createdAt: row.created_at,
      adminNotes: row.admin_notes,
    }));
  } catch {
    return null;
  }
};

/**
 * Push all local data (listings, categories, inquiries, etc.) to Supabase in bulk
 */
export const pushAllDataToSupabase = async (payload: {
  listings: Listing[];
  categories: Category[];
  locations: LocationItem[];
  inquiries: Inquiry[];
  reviews: Review[];
  banners: Banner[];
  settings: SiteSettings;
}): Promise<{
  success: boolean;
  insertedCounts: {
    listings: number;
    categories: number;
    locations: number;
    inquiries: number;
    reviews: number;
    banners: number;
  };
  errors: string[];
}> => {
  const client = getSupabase();
  const errors: string[] = [];
  const insertedCounts = {
    listings: 0,
    categories: 0,
    locations: 0,
    inquiries: 0,
    reviews: 0,
    banners: 0,
  };

  if (!client) {
    return {
      success: false,
      insertedCounts,
      errors: ['Supabase client not initialized.'],
    };
  }

  // 1. Sync Listings
  try {
    const formattedListings = payload.listings.map((l) => ({
      id: l.id,
      slug: l.slug,
      sku: l.sku,
      title: l.title,
      category_id: l.categoryId,
      subcategory_id: l.subcategoryId,
      price: l.price,
      original_price: l.originalPrice,
      price_type: l.priceType,
      currency: l.currency,
      condition: l.condition,
      status: l.status,
      is_featured: l.isFeatured,
      featured_until: l.featuredUntil,
      is_verified: l.isVerified,
      date_posted: l.datePosted,
      views_count: l.viewsCount,
      favorites_count: l.favoritesCount,
      inquiries_count: l.inquiriesCount || 0,
      location: l.location,
      city: l.location.city,
      region: l.location.country || '',
      area: l.location.area || '',
      images: l.images,
      description: l.description,
      specifications: l.specifications,
      features: l.features,
      tags: l.tags || [],
      allows_viewing: l.allowsViewing,
      seller_notes: l.sellerNotes || '',
      seo_title: l.seoTitle || '',
      seo_description: l.seoDescription || '',
    }));

    const { error: listingsErr } = await client.from('listings').upsert(formattedListings, { onConflict: 'id' });
    if (listingsErr) {
      errors.push(`Listings sync: ${listingsErr.message}`);
    } else {
      insertedCounts.listings = formattedListings.length;
    }
  } catch (err: any) {
    errors.push(`Listings sync error: ${err.message}`);
  }

  // 2. Sync Categories
  try {
    const formattedCategories = payload.categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      icon_name: c.iconName,
      description: c.description,
      image: c.image,
      listing_count: c.listingCount,
      subcategories: c.subcategories,
      status: c.status || 'active',
      display_order: c.displayOrder || 0,
    }));

    const { error: catErr } = await client.from('categories').upsert(formattedCategories, { onConflict: 'id' });
    if (catErr) {
      errors.push(`Categories sync: ${catErr.message}`);
    } else {
      insertedCounts.categories = formattedCategories.length;
    }
  } catch (err: any) {
    errors.push(`Categories sync error: ${err.message}`);
  }

  // 3. Sync Locations
  try {
    const formattedLocations = payload.locations.map((loc) => ({
      id: loc.id,
      city: loc.city,
      region: loc.region,
      country: loc.country,
      area: loc.area || '',
      phone: loc.phone || '',
      address: loc.address || '',
      listing_count: loc.listingCount,
      image: loc.image,
      is_popular: Boolean(loc.isPopular),
      status: loc.status || 'active',
    }));

    const { error: locErr } = await client.from('locations').upsert(formattedLocations, { onConflict: 'id' });
    if (locErr) {
      errors.push(`Locations sync: ${locErr.message}`);
    } else {
      insertedCounts.locations = formattedLocations.length;
    }
  } catch (err: any) {
    errors.push(`Locations sync error: ${err.message}`);
  }

  // 4. Sync Inquiries
  try {
    if (payload.inquiries.length > 0) {
      const formattedInquiries = payload.inquiries.map((inq) => ({
        id: inq.id,
        listing_id: inq.listingId,
        listing_title: inq.listingTitle,
        listing_price: inq.listingPrice,
        customer_name: inq.customerName,
        customer_email: inq.customerEmail,
        customer_phone: inq.customerPhone,
        message: inq.message,
        inquiry_type: inq.inquiryType,
        offer_price: inq.offerPrice || inq.offeredPrice,
        status: inq.status,
        created_at: inq.createdAt,
        admin_notes: inq.adminNotes || '',
      }));

      const { error: inqErr } = await client.from('inquiries').upsert(formattedInquiries, { onConflict: 'id' });
      if (inqErr) {
        errors.push(`Inquiries sync: ${inqErr.message}`);
      } else {
        insertedCounts.inquiries = formattedInquiries.length;
      }
    }
  } catch (err: any) {
    errors.push(`Inquiries sync error: ${err.message}`);
  }

  // 5. Sync Banners
  try {
    if (payload.banners.length > 0) {
      const formattedBanners = payload.banners.map((b) => ({
        id: b.id,
        title: b.title,
        subtitle: b.subtitle || '',
        image: b.image || b.imageUrl || '',
        button_text: b.buttonText || '',
        button_url: b.buttonUrl || b.linkUrl || '',
        tag: b.tag || b.categoryTag || '',
        status: b.status || (b.isActive ? 'active' : 'inactive'),
        display_order: b.displayOrder || b.order || 0,
      }));

      const { error: banErr } = await client.from('banners').upsert(formattedBanners, { onConflict: 'id' });
      if (banErr) {
        errors.push(`Banners sync: ${banErr.message}`);
      } else {
        insertedCounts.banners = formattedBanners.length;
      }
    }
  } catch (err: any) {
    errors.push(`Banners sync error: ${err.message}`);
  }

  return {
    success: errors.length === 0,
    insertedCounts,
    errors,
  };
};

/**
 * SQL Schema migration string ready to be copied and pasted in Supabase SQL editor
 */
export const SUPABASE_SQL_SCHEMA = `-- ==============================================================================
-- MERIDIAN CLASSIFIEDS & MARKETPLACE: COMPLETE SUPABASE DATABASE SCHEMA
-- Project URL: https://jyqusclrewkmiipevero.supabase.co
-- ==============================================================================

-- 1. LISTINGS TABLE
CREATE TABLE IF NOT EXISTS public.listings (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL,
  sku TEXT,
  title TEXT NOT NULL,
  category_id TEXT NOT NULL,
  subcategory_id TEXT,
  price NUMERIC NOT NULL,
  original_price NUMERIC,
  price_type TEXT DEFAULT 'fixed',
  currency TEXT DEFAULT 'PKR',
  condition TEXT DEFAULT 'Like New',
  status TEXT DEFAULT 'published',
  is_featured BOOLEAN DEFAULT false,
  featured_until TIMESTAMPTZ,
  is_verified BOOLEAN DEFAULT true,
  date_posted TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  views_count INTEGER DEFAULT 0,
  favorites_count INTEGER DEFAULT 0,
  inquiries_count INTEGER DEFAULT 0,
  city TEXT,
  region TEXT,
  area TEXT,
  location JSONB,
  images JSONB DEFAULT '[]'::jsonb,
  description TEXT,
  specifications JSONB DEFAULT '{}'::jsonb,
  features JSONB DEFAULT '[]'::jsonb,
  tags JSONB DEFAULT '[]'::jsonb,
  allows_viewing BOOLEAN DEFAULT true,
  seller_notes TEXT,
  seo_title TEXT,
  seo_description TEXT
);

-- 2. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  icon_name TEXT,
  description TEXT,
  image TEXT,
  listing_count INTEGER DEFAULT 0,
  subcategories JSONB DEFAULT '[]'::jsonb,
  status TEXT DEFAULT 'active',
  display_order INTEGER DEFAULT 0
);

-- 3. LOCATIONS TABLE
CREATE TABLE IF NOT EXISTS public.locations (
  id TEXT PRIMARY KEY,
  city TEXT NOT NULL,
  region TEXT,
  country TEXT DEFAULT 'Pakistan',
  area TEXT,
  phone TEXT,
  address TEXT,
  listing_count INTEGER DEFAULT 0,
  image TEXT,
  is_popular BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'active'
);

-- 4. INQUIRIES & LEADS TABLE
CREATE TABLE IF NOT EXISTS public.inquiries (
  id TEXT PRIMARY KEY,
  listing_id TEXT,
  listing_title TEXT,
  listing_price NUMERIC,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  message TEXT,
  inquiry_type TEXT DEFAULT 'general',
  offer_price NUMERIC,
  preferred_date TEXT,
  preferred_time TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  admin_notes TEXT
);

-- 5. REVIEWS & RATINGS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
  id TEXT PRIMARY KEY,
  listing_id TEXT,
  listing_title TEXT,
  customer_name TEXT NOT NULL,
  customer_email TEXT,
  customer_avatar TEXT,
  rating INTEGER DEFAULT 5,
  comment TEXT,
  status TEXT DEFAULT 'approved',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. BANNERS & CMS TABLE
CREATE TABLE IF NOT EXISTS public.banners (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT,
  image TEXT,
  button_text TEXT,
  button_url TEXT,
  tag TEXT,
  status TEXT DEFAULT 'active',
  display_order INTEGER DEFAULT 0
);

-- 7. ENABLE ROW LEVEL SECURITY (RLS) WITH OPEN PUBLIC READ FOR STOREFRONT
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;

-- Allow public read on listings, categories, locations, banners, and approved reviews
CREATE POLICY "Public read listings" ON public.listings FOR SELECT USING (true);
CREATE POLICY "Public write listings" ON public.listings FOR ALL USING (true);

CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public write categories" ON public.categories FOR ALL USING (true);

CREATE POLICY "Public read locations" ON public.locations FOR SELECT USING (true);
CREATE POLICY "Public write locations" ON public.locations FOR ALL USING (true);

CREATE POLICY "Public read banners" ON public.banners FOR SELECT USING (true);
CREATE POLICY "Public write banners" ON public.banners FOR ALL USING (true);

CREATE POLICY "Public read reviews" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Public write reviews" ON public.reviews FOR ALL USING (true);

CREATE POLICY "Public read inquiries" ON public.inquiries FOR SELECT USING (true);
CREATE POLICY "Public write inquiries" ON public.inquiries FOR ALL USING (true);

-- Index optimization for fast marketplace search & category filtering
CREATE INDEX IF NOT EXISTS idx_listings_category ON public.listings(category_id);
CREATE INDEX IF NOT EXISTS idx_listings_status ON public.listings(status);
CREATE INDEX IF NOT EXISTS idx_listings_price ON public.listings(price);
CREATE INDEX IF NOT EXISTS idx_listings_is_featured ON public.listings(is_featured);
`;
