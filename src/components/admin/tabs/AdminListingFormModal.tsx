import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Listing, CategoryId } from '../../../types';
import {
  X,
  Plus,
  Trash2,
  Image as ImageIcon,
  Check,
  Sparkles,
  Info,
  DollarSign,
  MapPin,
  Layers,
  FileText,
  Sliders,
  ShieldCheck,
  Eye,
  Star,
  Link,
  ChevronDown,
} from 'lucide-react';

interface ListingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingListingId: string | null;
}

const PRESET_GALLERIES: Record<string, string[]> = {
  luxury_car: [
    'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
  ],
  real_estate_villa: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
  ],
  flagship_tech: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80',
  ],
  swiss_watch: [
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1547996160-71dfabbce5d7?auto=format&fit=crop&w=1200&q=80',
  ],
};

const COMMON_TAGS = [
  '100% Single-Owner Verified',
  'Physical Showroom Viewing',
  'Original Box & Papers',
  'Direct Company Warranty',
  'Zero Accident Inspection',
  'Clear Title Paperwork',
  'Doorstep Insured Courier',
  'Escrow Protection',
  'Immediate Handover',
  'Exchange Option Available',
];

export const AdminListingFormModal: React.FC<ListingFormModalProps> = ({
  isOpen,
  onClose,
  editingListingId,
}) => {
  const {
    listings,
    createListing,
    updateListing,
    categories,
    locations,
    settings,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'basic' | 'pricing' | 'location' | 'media' | 'specs' | 'details' | 'seo'>('basic');

  // Form Fields
  const [title, setTitle] = useState('');
  const [sku, setSku] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId>('motors');
  const [subcategoryId, setSubcategoryId] = useState('');
  const [condition, setCondition] = useState('Brand New');
  const [status, setStatus] = useState<Listing['status']>('active');
  const [isFeatured, setIsFeatured] = useState(false);
  const [allowsViewing, setAllowsViewing] = useState(true);

  // Pricing
  const [price, setPrice] = useState<number>(1000000);
  const [originalPrice, setOriginalPrice] = useState<number | undefined>(undefined);
  const [currency, setCurrency] = useState('PKR');
  const [priceType, setPriceType] = useState<Listing['priceType']>('fixed');

  // Location
  const [city, setCity] = useState('Islamabad');
  const [area, setArea] = useState('Blue Area Executive Showroom');
  const [address, setAddress] = useState('');

  // Media
  const [images, setImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Specs & Features
  const [specifications, setSpecifications] = useState<Record<string, any>>({});
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeatureInput, setNewFeatureInput] = useState('');
  const [specKeyInput, setSpecKeyInput] = useState('');
  const [specValInput, setSpecValInput] = useState('');

  // Description & Notes
  const [description, setDescription] = useState('');
  const [sellerNotes, setSellerNotes] = useState('');

  // SEO
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');

  // Populate when editing
  useEffect(() => {
    if (editingListingId) {
      const target = listings.find((l) => l.id === editingListingId);
      if (target) {
        setTitle(target.title);
        setSku(target.sku || '');
        setCategoryId(target.categoryId);
        setSubcategoryId(target.subcategoryId || '');
        setCondition(target.condition);
        setStatus(target.status);
        setIsFeatured(target.isFeatured);
        setAllowsViewing(target.allowsViewing);
        setPrice(target.price);
        setOriginalPrice(target.originalPrice);
        setCurrency(target.currency);
        setPriceType(target.priceType);
        setCity(target.location.city);
        setArea(target.location.area);
        setAddress(target.location.address || '');
        setImages(target.images || []);
        setSpecifications(target.specifications || {});
        setFeatures(target.features || []);
        setDescription(target.description || '');
        setSellerNotes(target.sellerNotes || '');
        setMetaTitle(target.metaTitle || '');
        setMetaDescription(target.metaDescription || '');
        return;
      }
    }

    // Default values for new listing
    const defaultSku = `MRD-${Math.floor(1000 + Math.random() * 9000)}`;
    setTitle('');
    setSku(defaultSku);
    setCategoryId('motors');
    setSubcategoryId('Suvs & 4x4');
    setCondition('Brand New');
    setStatus('active');
    setIsFeatured(false);
    setAllowsViewing(true);
    setPrice(15000000);
    setOriginalPrice(undefined);
    setCurrency('PKR');
    setPriceType('fixed');
    setCity('Islamabad');
    setArea('Blue Area');
    setAddress('Meridian Executive Center, Sector F-6');
    setImages(PRESET_GALLERIES.luxury_car);
    setSpecifications({
      Make: 'Toyota',
      Model: 'Land Cruiser',
      Year: '2024',
      Transmission: 'Automatic',
      Engine: '3.5L Twin-Turbo V6',
      Mileage: '0 km (Brand New)',
    });
    setFeatures([
      '100% Single-Owner Verified',
      'Physical Showroom Viewing',
      'Original Box & Papers',
      'Direct Company Warranty',
      'Clear Title Paperwork',
    ]);
    setDescription('Direct showroom verified unit. Complete import documentation and official manufacturer guarantee included.');
    setSellerNotes('Stored in climate-controlled bay 2.');
    setMetaTitle('');
    setMetaDescription('');
  }, [editingListingId, isOpen, listings]);

  if (!isOpen) return null;

  const currentCategory = categories.find((c) => c.id === categoryId);

  const handleCategoryChange = (newCat: CategoryId) => {
    setCategoryId(newCat);
    const catObj = categories.find((c) => c.id === newCat);
    if (catObj && catObj.subcategories.length > 0) {
      setSubcategoryId(catObj.subcategories[0].name);
    }

    // Load sensible default specs & gallery
    if (newCat === 'motors') {
      setImages(PRESET_GALLERIES.luxury_car);
      setSpecifications({
        Make: 'Mercedes-Benz',
        Model: 'G63 AMG',
        Year: '2024',
        Transmission: '9G-Tronic Automatic',
        Engine: '4.0L V8 Biturbo',
        Mileage: '500 km',
      });
    } else if (newCat === 'property') {
      setImages(PRESET_GALLERIES.real_estate_villa);
      setSpecifications({
        PropertyType: 'Luxury Villa',
        Bedrooms: '5 Beds',
        Bathrooms: '6 Baths',
        AreaSqft: '4,500 sq ft (1 Kanal)',
        Furnishing: 'Fully Designer Furnished',
        Completion: 'Ready to Move',
      });
    } else if (newCat === 'electronics') {
      setImages(PRESET_GALLERIES.flagship_tech);
      setSpecifications({
        Brand: 'Apple',
        Model: 'MacBook Pro 16" M3 Max',
        RAM: '36GB Unified Memory',
        Storage: '1TB SSD',
        Display: '16.2" Liquid Retina XDR',
        Condition: 'Factory Sealed',
      });
    } else if (newCat === 'fashion-watches') {
      setImages(PRESET_GALLERIES.swiss_watch);
      setSpecifications({
        Brand: 'Rolex',
        Model: 'Submariner Date 41mm',
        ReferenceNumber: '126610LN',
        CaseMaterial: 'Oystersteel',
        Year: '2024',
        ScopeOfDelivery: 'Original Box & Papers (Full Set)',
      });
    }
  };

  const handleAddImage = (url: string) => {
    if (!url.trim()) return;
    setImages((prev) => [...prev, url.trim()]);
    setNewImageUrl('');
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSetPrimaryImage = (index: number) => {
    if (index === 0) return;
    const target = images[index];
    const rest = images.filter((_, i) => i !== index);
    setImages([target, ...rest]);
  };

  const handleToggleTag = (tag: string) => {
    setFeatures((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddCustomFeature = () => {
    if (!newFeatureInput.trim()) return;
    if (!features.includes(newFeatureInput.trim())) {
      setFeatures((prev) => [...prev, newFeatureInput.trim()]);
    }
    setNewFeatureInput('');
  };

  const handleAddSpecKey = () => {
    if (!specKeyInput.trim()) return;
    setSpecifications((prev) => ({
      ...prev,
      [specKeyInput.trim()]: specValInput.trim() || 'N/A',
    }));
    setSpecKeyInput('');
    setSpecValInput('');
  };

  const handleRemoveSpec = (key: string) => {
    setSpecifications((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please provide a listing title.');
      setActiveTab('basic');
      return;
    }

    if (images.length === 0) {
      alert('Please provide at least one photo URL for the listing.');
      setActiveTab('media');
      return;
    }

    const payload = {
      title: title.trim(),
      sku: sku.trim() || `MRD-${Math.floor(1000 + Math.random() * 9000)}`,
      categoryId,
      subcategoryId: subcategoryId || (currentCategory?.subcategories[0]?.name || ''),
      price: Number(price) || 0,
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      currency,
      priceType,
      condition,
      status,
      isFeatured,
      allowsViewing,
      location: {
        city,
        area,
        address,
        country: 'Pakistan',
      },
      images,
      specifications,
      features,
      description: description.trim(),
      sellerNotes: sellerNotes.trim(),
      metaTitle: metaTitle.trim() || title.trim(),
      metaDescription: metaDescription.trim() || description.slice(0, 160),
      sellerType: 'direct_business' as const,
      inquiriesCount: 0,
      datePosted: new Date().toISOString().split('T')[0],
    };

    if (editingListingId) {
      updateListing(editingListingId, payload);
    } else {
      createListing(payload);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative text-[#E5E5E5] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#181818]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C5A059] text-black flex items-center justify-center font-bold">
              {editingListingId ? <Sliders className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-base font-serif font-normal text-white">
                {editingListingId ? 'Edit Store Inventory Asset' : 'Publish New Direct Showroom Listing'}
              </h2>
              <p className="text-[11px] text-white/50">
                Official single-seller catalog entry with verified inspection guarantees
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 py-2 bg-[#101010] border-b border-white/10 flex items-center gap-1 overflow-x-auto custom-scrollbar">
          {[
            { id: 'basic', label: '1. Basic Info', icon: Layers },
            { id: 'pricing', label: '2. Pricing & Terms', icon: DollarSign },
            { id: 'location', label: '3. Showroom Location', icon: MapPin },
            { id: 'media', label: `4. Gallery (${images.length})`, icon: ImageIcon },
            { id: 'specs', label: '5. Specifications', icon: Sliders },
            { id: 'details', label: '6. Features & Text', icon: FileText },
            { id: 'seo', label: '7. SEO & Status', icon: ShieldCheck },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#C5A059] text-black font-bold shadow-md shadow-[#C5A059]/15'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-white/40'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          
          {/* TAB 1: BASIC INFO */}
          {activeTab === 'basic' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1.5">
                  Asset Title <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. 2024 Toyota Land Cruiser ZX V6 Twin-Turbo Official"
                  className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Category / Department
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => handleCategoryChange(e.target.value as CategoryId)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id} className="bg-[#161616]">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Subcategory
                  </label>
                  <select
                    value={subcategoryId}
                    onChange={(e) => setSubcategoryId(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    {currentCategory?.subcategories.map((sub) => (
                      <option key={sub.id} value={sub.name} className="bg-[#161616]">
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Inventory SKU Code
                  </label>
                  <input
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="e.g. MRD-8840"
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono uppercase focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Item Condition
                  </label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    <option value="Brand New" className="bg-[#161616]">Brand New (Factory Sealed / Unregistered)</option>
                    <option value="Mint / Like New" className="bg-[#161616]">Mint / Like New (Collector Grade)</option>
                    <option value="Excellent" className="bg-[#161616]">Excellent (Showroom Inspected)</option>
                    <option value="Certified Pre-Owned" className="bg-[#161616]">Certified Pre-Owned (With Warranty)</option>
                    <option value="Off-Plan / Under Construction" className="bg-[#161616]">Off-Plan / Under Construction</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Viewing Appointments
                  </label>
                  <div className="p-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 flex items-center justify-between">
                    <span className="text-xs text-white/80">Allow customers to book physical viewing / test drive</span>
                    <input
                      type="checkbox"
                      checked={allowsViewing}
                      onChange={(e) => setAllowsViewing(e.target.checked)}
                      className="w-4 h-4 rounded text-[#C5A059] accent-[#C5A059] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRICING */}
          {activeTab === 'pricing' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1.5">
                    Listed Price <span className="text-[#C5A059]">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono text-base font-bold focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Currency Code
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    <option value="PKR" className="bg-[#161616]">PKR (Pakistani Rupee)</option>
                    <option value="AED" className="bg-[#161616]">AED (UAE Dirham)</option>
                    <option value="USD" className="bg-[#161616]">USD (US Dollar)</option>
                    <option value="EUR" className="bg-[#161616]">EUR (Euro)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Price Terms Type
                  </label>
                  <select
                    value={priceType}
                    onChange={(e) => setPriceType(e.target.value as any)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    <option value="fixed" className="bg-[#161616]">Fixed Price (Non-Negotiable)</option>
                    <option value="negotiable" className="bg-[#161616]">Negotiable (Open to Counter-Offers)</option>
                    <option value="on_call" className="bg-[#161616]">Price on Call / Direct Concierge</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                  Original / Comparison Price (Optional for showing discount)
                </label>
                <input
                  type="number"
                  value={originalPrice || ''}
                  onChange={(e) => setOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="e.g. 125000000 (shows strike-through markdown)"
                  className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#161616] border border-white/5 text-xs space-y-1">
                <div className="font-semibold text-[#C5A059]">Escrow & Direct Payment Protection</div>
                <p className="text-white/60 text-[11px]">
                  All high-ticket motor and property assets listed on Meridian are verified directly through company bank escrow and pay-order before dispatch.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: LOCATION */}
          {activeTab === 'location' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1.5">
                    City / Showroom Branch
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.city} className="bg-[#161616]">
                        {loc.city} ({loc.country})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Area / Sector
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. Blue Area, DHA Phase 2, Downtown"
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                  Showroom Address / Inspection Facility
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Meridian Executive Gallery, Ground Floor, Tower 4, Blue Area"
                  className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 4: MEDIA */}
          {activeTab === 'media' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1.5">
                  Add Photo URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Paste image link (https://images.unsplash.com/...)"
                    className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddImage(newImageUrl)}
                    className="px-4 py-2.5 rounded-xl bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#d4ae65] transition-colors cursor-pointer"
                  >
                    Add URL
                  </button>
                </div>
              </div>

              {/* Presets */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="text-white/40 text-[11px]">Load Sample Luxury Preset:</span>
                {Object.keys(PRESET_GALLERIES).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setImages(PRESET_GALLERIES[k])}
                    className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/70 hover:text-white cursor-pointer capitalize"
                  >
                    {k.replace('_', ' ')}
                  </button>
                ))}
              </div>

              {/* Photo Thumbnails */}
              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-2">
                  Gallery Photos ({images.length}) &bull; Drag or click 'Make Primary'
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {images.map((url, idx) => (
                    <div
                      key={idx}
                      className="relative rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0A] group aspect-video"
                    >
                      <img src={url} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                      {idx === 0 && (
                        <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-[#C5A059] text-black text-[9px] font-bold uppercase tracking-wider shadow">
                          Primary Cover
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        {idx !== 0 && (
                          <button
                            type="button"
                            onClick={() => handleSetPrimaryImage(idx)}
                            className="px-2 py-1 rounded bg-[#C5A059] text-black font-bold text-[10px] uppercase cursor-pointer"
                          >
                            Set Cover
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SPECIFICATIONS */}
          {activeTab === 'specs' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#161616] border border-white/10 flex items-center gap-3">
                <div className="flex-1">
                  <div className="text-xs font-bold text-white uppercase tracking-wider">
                    Add Specification Field
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                    <input
                      type="text"
                      value={specKeyInput}
                      onChange={(e) => setSpecKeyInput(e.target.value)}
                      placeholder="Property (e.g. Engine, Mileage, Year, Beds)"
                      className="px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={specValInput}
                      onChange={(e) => setSpecValInput(e.target.value)}
                      placeholder="Value (e.g. 4.0L V8, 5,000 km, 2024)"
                      className="px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddSpecKey}
                  className="px-4 py-2 mt-5 rounded-xl bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#d4ae65] transition-colors cursor-pointer"
                >
                  Add Spec
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-2">
                  Configured Specifications
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.entries(specifications).map(([key, val]) => (
                    <div
                      key={key}
                      className="p-3 rounded-xl bg-[#0A0A0A] border border-white/5 flex items-center justify-between"
                    >
                      <div>
                        <span className="text-[10px] text-white/40 uppercase tracking-wider block">{key}</span>
                        <span className="text-xs font-semibold text-white">{String(val)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSpec(key)}
                        className="text-white/30 hover:text-red-400 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: DETAILS & FEATURES */}
          {activeTab === 'details' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1.5">
                  Detailed Showroom Description
                </label>
                <textarea
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide comprehensive details about condition, maintenance record, warranty, and handover process..."
                  className="w-full px-4 py-3 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-2">
                  Trust Badges & Highlights
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {COMMON_TAGS.map((tag) => {
                    const isSelected = features.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleToggleTag(tag)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#C5A059] text-black font-bold shadow'
                            : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newFeatureInput}
                    onChange={(e) => setNewFeatureInput(e.target.value)}
                    placeholder="Add custom highlight (e.g. Ceramic Coated, B&O Audio)..."
                    className="flex-1 px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomFeature}
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                  >
                    Add Highlight
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                  Internal Private Notes (Only visible to Admin)
                </label>
                <input
                  type="text"
                  value={sellerNotes}
                  onChange={(e) => setSellerNotes(e.target.value)}
                  placeholder="e.g. Purchased from diplomat in F-7; cost basis PKR 95M; reserve price PKR 112M."
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white/60 focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 7: SEO & VISIBILITY */}
          {activeTab === 'seo' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1.5">
                    Publishing Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
                  >
                    <option value="active" className="bg-[#161616]">Active (Live on Storefront)</option>
                    <option value="draft" className="bg-[#161616]">Draft (Internal Staging Only)</option>
                    <option value="pending" className="bg-[#161616]">Pending Inspection</option>
                    <option value="sold" className="bg-[#161616]">Sold Out (Display with Sold Badge)</option>
                    <option value="archived" className="bg-[#161616]">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1.5">
                    Featured Placement
                  </label>
                  <div className="p-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 flex items-center justify-between">
                    <span className="text-xs text-white/80">Promote to 'Showroom Featured Highlights'</span>
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="w-4 h-4 rounded text-[#C5A059] accent-[#C5A059] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                  Custom SEO Meta Title (Optional)
                </label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder={title || 'Meridian Prime Direct Listing'}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                  Custom SEO Meta Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Meta description for search engine rich snippets..."
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-white/10 text-xs font-semibold text-white/70 hover:text-white hover:bg-white/5 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#C5A059]/20 transition-all cursor-pointer"
            >
              {editingListingId ? 'Save Changes' : 'Publish to Storefront'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
