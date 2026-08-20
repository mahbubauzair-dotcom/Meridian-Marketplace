import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { SiteSettings } from '../../../types';
import { SUPABASE_SQL_SCHEMA } from '../../../lib/supabase';
import {
  Settings,
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  DollarSign,
  Globe,
  ShieldCheck,
  Save,
  CheckCircle2,
  RotateCcw,
  User,
  KeyRound,
  Sparkles,
  Database,
  RefreshCw,
  UploadCloud,
  DownloadCloud,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
  Server,
  Code,
} from 'lucide-react';

export const AdminSettingsTab: React.FC = () => {
  const {
    settings,
    updateSiteSettings,
    adminProfile,
    updateAdminProfile,
    resetToDemoData,
    supabaseStatus,
    supabaseMessage,
    supabaseConfig,
    testSupabase,
    pushToSupabase,
    pullFromSupabase,
    saveSupabaseConfig,
    resetSupabaseConfig,
  } = useMarketplace();

  const [activeSubTab, setActiveSubTab] = useState<'business' | 'hours' | 'currencies' | 'seo' | 'profile' | 'supabase' | 'system'>('business');
  
  // Store Settings Form State
  const [formData, setFormData] = useState<SiteSettings>(settings);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Admin Profile Form State
  const [adminName, setAdminName] = useState(adminProfile.name);
  const [adminEmail, setAdminEmail] = useState(adminProfile.email);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Supabase UI States
  const [supabaseUrlInput, setSupabaseUrlInput] = useState(supabaseConfig.url);
  const [supabaseKeyInput, setSupabaseKeyInput] = useState(supabaseConfig.key);
  const [isTestingSupabase, setIsTestingSupabase] = useState(false);
  const [isPushingSupabase, setIsPushingSupabase] = useState(false);
  const [isPullingSupabase, setIsPullingSupabase] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<{ success: boolean; text: string } | null>(null);

  const handleSaveStoreSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    updateAdminProfile({
      name: adminName.trim(),
      email: adminEmail.trim(),
      password: newPassword ? newPassword : adminProfile.password,
    });

    setNewPassword('');
    setConfirmPassword('');
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleResetData = () => {
    if (confirm('CAUTION: Reset all inventory, inquiries, reviews and categories back to standard factory demo state?')) {
      resetToDemoData();
      alert('Storefront database reset to default demo data.');
    }
  };

  const handleTestConnection = async () => {
    setIsTestingSupabase(true);
    setSyncFeedback(null);
    await testSupabase();
    setIsTestingSupabase(false);
  };

  const handleSaveSupabaseCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    saveSupabaseConfig(supabaseUrlInput.trim(), supabaseKeyInput.trim());
  };

  const handlePushAllToCloud = async () => {
    if (!confirm('Push all local listings, categories, locations, inquiries and settings to Supabase cloud?')) return;
    setIsPushingSupabase(true);
    setSyncFeedback(null);
    const result = await pushToSupabase();
    setSyncFeedback({ success: result.success, text: result.message });
    setIsPushingSupabase(false);
  };

  const handlePullFromCloud = async () => {
    setIsPullingSupabase(true);
    setSyncFeedback(null);
    const result = await pullFromSupabase();
    setSyncFeedback({ success: result.success, text: result.message });
    setIsPullingSupabase(false);
  };

  const handleCopySchema = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Store Settings & Business Profile
          </h2>
          <p className="text-xs text-white/50">
            Configure single-seller contact channels, physical showroom hours, SEO metadata and Supabase cloud persistence
          </p>
        </div>

        {saveSuccess && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Store settings saved successfully.</span>
          </div>
        )}
      </div>

      {/* Sub-tab Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {[
          { id: 'business', label: '1. Business Profile & Contact', icon: Building2 },
          { id: 'hours', label: '2. Showroom Hours', icon: Clock },
          { id: 'currencies', label: '3. Currency Rates', icon: DollarSign },
          { id: 'seo', label: '4. SEO & Metadata', icon: Globe },
          { id: 'profile', label: '5. Admin Security', icon: ShieldCheck },
          { id: 'supabase', label: '6. Supabase Cloud DB', icon: Database },
          { id: 'system', label: '7. Maintenance & Reset', icon: RotateCcw },
        ].map((t) => {
          const isActive = activeSubTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveSubTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#C5A059] text-black font-bold shadow-md shadow-[#C5A059]/15'
                  : 'bg-[#141414] border border-white/10 text-white/70 hover:text-white'
              }`}
            >
              <t.icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-white/40'}`} />
              <span>{t.label}</span>
              {t.id === 'supabase' && (
                <span className={`w-2 h-2 rounded-full ${supabaseStatus === 'connected' ? 'bg-emerald-400' : supabaseStatus === 'error' ? 'bg-red-400' : 'bg-[#C5A059]'}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* 1. BUSINESS PROFILE & CONTACT */}
      {activeSubTab === 'business' && (
        <form onSubmit={handleSaveStoreSettings} className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Business / Store Name
              </label>
              <input
                type="text"
                required
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Tagline / Brand Slogan
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Primary Contact Phone
              </label>
              <input
                type="text"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Direct WhatsApp Hotline
              </label>
              <input
                type="text"
                value={formData.contactWhatsapp}
                onChange={(e) => setFormData({ ...formData, contactWhatsapp: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white font-mono focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Support / Concierge Email
              </label>
              <input
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
              Headquarters / Main Showroom Address
            </label>
            <input
              type="text"
              value={formData.showroomAddress}
              onChange={(e) => setFormData({ ...formData, showroomAddress: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
              Top Announcement Banner Text
            </label>
            <input
              type="text"
              value={formData.announcementText}
              onChange={(e) => setFormData({ ...formData, announcementText: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Business Profile</span>
            </button>
          </div>
        </form>
      )}

      {/* 2. SHOWROOM HOURS */}
      {activeSubTab === 'hours' && (
        <form onSubmit={handleSaveStoreSettings} className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
            Weekly Inspection & Showroom Operating Hours
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { day: 'Monday - Friday', val: formData.operatingHours?.mon_fri || '9:00 AM - 8:00 PM' },
              { day: 'Saturday (VIP Appointments)', val: formData.operatingHours?.sat || '10:00 AM - 6:00 PM' },
              { day: 'Sunday (By Prior Booking)', val: formData.operatingHours?.sun || '12:00 PM - 5:00 PM' },
            ].map((slot, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-[#0A0A0A] border border-white/5 space-y-1">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">{slot.day}</span>
                <input
                  type="text"
                  defaultValue={slot.val}
                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-[#161616] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Update Operating Hours</span>
            </button>
          </div>
        </form>
      )}

      {/* 3. CURRENCIES & EXCHANGE RATES */}
      {activeSubTab === 'currencies' && (
        <form onSubmit={handleSaveStoreSettings} className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-5 text-xs">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Exchange Rates relative to 1 USD
            </h3>
            <p className="text-xs text-white/50 mt-0.5">
              Live multi-currency converter rates used across the storefront
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            {Object.entries(formData.currencyRates || { PKR: 278.5, USD: 1.0, AED: 3.67, EUR: 0.92 }).map(([curr, rate]) => (
              <div key={curr} className="p-3.5 rounded-xl bg-[#0A0A0A] border border-white/5 space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase block">{curr} Rate (per $1 USD)</span>
                <input
                  type="number"
                  step="0.01"
                  value={rate}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      currencyRates: {
                        ...formData.currencyRates,
                        [curr]: Number(e.target.value),
                      },
                    });
                  }}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#161616] border border-white/10 text-white font-bold focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Currency Rates</span>
            </button>
          </div>
        </form>
      )}

      {/* 4. SEO & METADATA */}
      {activeSubTab === 'seo' && (
        <form onSubmit={handleSaveStoreSettings} className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
              Storefront Meta Title
            </label>
            <input
              type="text"
              value={formData.seo?.metaTitle || 'Meridian Prime Direct | Single-Seller Luxury Classifieds Storefront'}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seo: { ...formData.seo, metaTitle: e.target.value, metaDescription: formData.seo?.metaDescription || '' },
                })
              }
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
              Default Meta Description
            </label>
            <textarea
              rows={3}
              value={formData.seo?.metaDescription || 'Exclusive single-seller classifieds and luxury motor storefront.'}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seo: { ...formData.seo, metaTitle: formData.seo?.metaTitle || '', metaDescription: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save SEO Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* 5. ADMIN PROFILE & SECURITY */}
      {activeSubTab === 'profile' && (
        <form onSubmit={handleSaveProfile} className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-4 text-xs">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Store Owner Admin Credentials
            </h3>
            <p className="text-xs text-white/50 mt-0.5">
              Manage master credentials and authorization keys
            </p>
          </div>

          {profileSuccess && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Administrator profile credentials updated.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Owner Full Name
              </label>
              <input
                type="text"
                required
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Owner Email (Login ID)
              </label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                New Passkey (Leave blank to keep current)
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new passkey..."
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Confirm New Passkey
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new passkey..."
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Update Security Passkey</span>
            </button>
          </div>
        </form>
      )}

      {/* 6. SUPABASE CLOUD DATABASE INTEGRATION */}
      {activeSubTab === 'supabase' && (
        <div className="space-y-6 text-xs">
          {/* Status Banner */}
          <div className={`p-5 rounded-2xl border ${
            supabaseStatus === 'connected'
              ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
              : supabaseStatus === 'error'
              ? 'bg-red-950/20 border-red-500/30 text-red-300'
              : 'bg-[#141414] border-white/10 text-white'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className={`p-2.5 rounded-xl ${
                  supabaseStatus === 'connected'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : supabaseStatus === 'error'
                    ? 'bg-red-500/20 text-red-400'
                    : 'bg-[#C5A059]/20 text-[#C5A059]'
                }`}>
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold tracking-wide">
                      {supabaseStatus === 'connected'
                        ? 'Supabase Cloud Database Online'
                        : supabaseStatus === 'error'
                        ? 'Connection Attention Required'
                        : 'Supabase Cloud Integration'}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      supabaseStatus === 'connected'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : supabaseStatus === 'error'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {supabaseStatus}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    {supabaseMessage}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={isTestingSupabase}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/10 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTestingSupabase ? 'animate-spin' : ''}`} />
                  <span>{isTestingSupabase ? 'Testing...' : 'Test Connection'}</span>
                </button>
                <a
                  href="https://supabase.com/dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-2 rounded-xl bg-[#C5A059]/15 hover:bg-[#C5A059]/25 text-[#C5A059] font-semibold text-xs border border-[#C5A059]/30 transition-colors"
                >
                  <span>Supabase Dashboard</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {syncFeedback && (
              <div className={`mt-4 p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                syncFeedback.success
                  ? 'bg-emerald-900/40 border-emerald-500/40 text-emerald-200'
                  : 'bg-red-900/40 border-red-500/40 text-red-200'
              }`}>
                {syncFeedback.success ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{syncFeedback.text}</span>
              </div>
            )}
          </div>

          {/* 1-Click Sync Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#141414] border border-white/10 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#C5A059]/10 text-[#C5A059]">
                  <UploadCloud className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Push to Cloud</h4>
                  <p className="text-[11px] text-white/50">Sync local inventory, categories & inquiries to Supabase</p>
                </div>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Uploads all local inventory listings, showroom locations, active hero banners, and customer leads directly into your remote Supabase PostgreSQL tables.
              </p>
              <button
                type="button"
                onClick={handlePushAllToCloud}
                disabled={isPushingSupabase}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer disabled:opacity-50"
              >
                <UploadCloud className={`w-4 h-4 ${isPushingSupabase ? 'animate-bounce' : ''}`} />
                <span>{isPushingSupabase ? 'Syncing to Supabase...' : 'Push All Local Data to Supabase'}</span>
              </button>
            </div>

            <div className="bg-[#141414] border border-white/10 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <DownloadCloud className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Pull from Cloud</h4>
                  <p className="text-[11px] text-white/50">Load latest listings & leads from remote Supabase</p>
                </div>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Downloads live inventory records and customer inquiries from Supabase database to refresh the storefront and dashboard views.
              </p>
              <button
                type="button"
                onClick={handlePullFromCloud}
                disabled={isPullingSupabase}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/10 shadow cursor-pointer disabled:opacity-50"
              >
                <DownloadCloud className={`w-4 h-4 ${isPullingSupabase ? 'animate-bounce' : ''}`} />
                <span>{isPullingSupabase ? 'Pulling from Cloud...' : 'Pull Live Data from Supabase'}</span>
              </button>
            </div>
          </div>

          {/* Credentials Config */}
          <form onSubmit={handleSaveSupabaseCredentials} className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#C5A059]" />
                  <span>Supabase API Credentials</span>
                </h3>
                <p className="text-xs text-white/50 mt-0.5">
                  Configure your project endpoint URL and public publishable API key
                </p>
              </div>
              <button
                type="button"
                onClick={resetSupabaseConfig}
                className="text-[11px] text-white/50 hover:text-white underline cursor-pointer"
              >
                Reset to default project credentials
              </button>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                  Supabase Project URL
                </label>
                <input
                  type="url"
                  required
                  value={supabaseUrlInput}
                  onChange={(e) => setSupabaseUrlInput(e.target.value)}
                  placeholder="https://your-project.supabase.co"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                  Publishable / Anon API Key
                </label>
                <input
                  type="text"
                  required
                  value={supabaseKeyInput}
                  onChange={(e) => setSupabaseKeyInput(e.target.value)}
                  placeholder="sb_publishable_..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Credentials & Reconnect</span>
              </button>
            </div>
          </form>

          {/* SQL Schema Script Helper */}
          <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Code className="w-4 h-4 text-[#C5A059]" />
                  <span>Database Schema & Table Setup Script</span>
                </h3>
                <p className="text-xs text-white/50 mt-0.5">
                  Execute this SQL script once in your Supabase SQL Editor to provision all tables and security policies.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopySchema}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                {copiedSchema ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSchema ? 'SQL Copied!' : 'Copy SQL Schema'}</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] text-white/80 max-h-72 overflow-y-auto custom-scrollbar">
              <pre className="whitespace-pre">{SUPABASE_SQL_SCHEMA}</pre>
            </div>

            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 text-amber-200 text-xs space-y-2">
              <div className="font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Quick Setup Guide:</span>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-white/70 text-[11px]">
                <li>Click <strong>&quot;Copy SQL Schema&quot;</strong> above.</li>
                <li>Open your <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="text-[#C5A059] underline">Supabase Project SQL Editor</a>.</li>
                <li>Paste the SQL statements and click <strong>&quot;Run&quot;</strong>.</li>
                <li>Return here and click <strong>&quot;Push All Local Data to Supabase&quot;</strong> to initialize your inventory and showroom data!</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* 7. SYSTEM RESET */}
      {activeSubTab === 'system' && (
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 space-y-4 text-xs">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              System Maintenance & Database Reset
            </h3>
            <p className="text-xs text-white/50 mt-0.5">
              Reset store demo state or wipe temporary browser cache
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/30 space-y-3">
            <div className="font-semibold text-red-200">Reset to Initial Factory Demo Seed</div>
            <p className="text-white/60 text-[11px] leading-relaxed">
              This will restore all inventory listings, inquiries, hero banners, and customer records to their default state.
            </p>
            <button
              type="button"
              onClick={handleResetData}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
            >
              Reset All Demo Data
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
