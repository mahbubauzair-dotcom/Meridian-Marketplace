import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  KeyRound,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Building2,
  Sparkles,
} from 'lucide-react';

export const AdminLoginView: React.FC = () => {
  const { adminLogin, setCurrentView, isAdminLoggedIn } = useMarketplace();

  const [email, setEmail] = useState('admin@meridian-direct.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutSeconds, setLockoutSeconds] = useState(0);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // If already logged in, redirect to admin dashboard
  useEffect(() => {
    if (isAdminLoggedIn) {
      setCurrentView('admin');
    }
  }, [isAdminLoggedIn, setCurrentView]);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutSeconds > 0) {
      const timer = setInterval(() => {
        setLockoutSeconds((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [lockoutSeconds]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutSeconds > 0) return;

    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      const success = adminLogin(email, password);
      setIsLoading(false);

      if (!success) {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);

        if (nextAttempts >= 5) {
          setLockoutSeconds(30);
          setErrorMessage('Too many failed login attempts. Security lockout active for 30 seconds.');
        } else {
          setErrorMessage(
            `Invalid administrator credentials (${5 - nextAttempts} attempts remaining). Use demo key: admin123`
          );
        }
      }
    }, 450);
  };

  const handleQuickDemoFill = () => {
    setEmail('admin@meridian-direct.com');
    setPassword('admin123');
    setErrorMessage('');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
    setTimeout(() => {
      setResetSent(false);
      setForgotModalOpen(false);
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#E5E5E5] flex flex-col justify-between relative overflow-hidden py-10 px-4 sm:px-6">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 bg-[#C5A059]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-96 h-96 bg-amber-600/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Top Header / Return to storefront */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between z-10">
        <button
          onClick={() => setCurrentView('home')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-white/60 hover:text-[#C5A059] transition-colors py-2 px-3 rounded-lg hover:bg-white/5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Customer Storefront
        </button>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#161616] border border-white/10 text-[11px] text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Single-Seller Control Authority</span>
        </div>
      </div>

      {/* Center Auth Card */}
      <div className="w-full max-w-md mx-auto my-auto z-10 py-6">
        <div className="bg-[#121212] border border-white/10 rounded-2xl p-7 sm:p-9 shadow-2xl backdrop-blur-xl relative">
          {/* Top Logo / Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C5A059] to-[#8C6B2D] text-black flex items-center justify-center shadow-lg shadow-[#C5A059]/20">
                <Building2 className="w-7 h-7 stroke-[2.2]" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#0A0A0A] border-2 border-[#121212] flex items-center justify-center text-[#C5A059]">
                <Lock className="w-3 h-3" />
              </div>
            </div>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-serif font-normal text-white tracking-tight">
              Meridian Executive Access
            </h1>
            <p className="text-xs text-white/50 mt-1">
              Store Owner & Administrator Control Center
            </p>
          </div>

          {/* Quick Demo Credentials Banner */}
          <div className="mb-6 p-3.5 rounded-xl bg-[#181818] border border-[#C5A059]/30 flex items-center justify-between gap-3">
            <div className="text-left">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#C5A059] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Demo Credentials Pre-filled
              </div>
              <p className="text-[11px] text-white/60 font-mono mt-0.5">
                admin@meridian-direct.com / admin123
              </p>
            </div>
            <button
              type="button"
              onClick={handleQuickDemoFill}
              className="text-[11px] font-semibold px-2.5 py-1 rounded bg-[#C5A059]/15 text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-colors cursor-pointer"
            >
              Fill Demo
            </button>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-5 p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span>{errorMessage}</span>
                {lockoutSeconds > 0 && (
                  <div className="mt-1 font-mono text-[11px] text-red-300">
                    Lockout active for: {lockoutSeconds}s
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider mb-1.5">
                Administrator Email / Username
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@meridian-direct.com"
                  disabled={lockoutSeconds > 0}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/20 focus:border-[#C5A059] focus:outline-none transition-colors disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider">
                  Admin Passkey
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-[11px] text-[#C5A059] hover:underline cursor-pointer"
                >
                  Forgot Key?
                </button>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password"
                  disabled={lockoutSeconds > 0}
                  className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/20 focus:border-[#C5A059] focus:outline-none transition-colors disabled:opacity-50 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/80 p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-white/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-[#0A0A0A] border-white/20 text-[#C5A059] accent-[#C5A059] focus:ring-0 cursor-pointer"
                />
                <span>Remember session on this device</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading || lockoutSeconds > 0}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#C5A059]/15 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authenticate & Enter Console</span>
                </>
              )}
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-6 pt-5 border-t border-white/5 text-center">
            <p className="text-[10px] text-white/40 leading-relaxed">
              Restricted area. All administrative transactions, inventory publications, and customer inquiries are logged with timestamps and audit trail.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="w-full max-w-5xl mx-auto text-center z-10">
        <p className="text-[11px] text-white/30">
          Meridian Prime Direct &copy; {new Date().getFullYear()} &bull; Single-Seller Marketplace Operating System
        </p>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/10 rounded-2xl max-w-sm w-full p-6 text-left shadow-2xl relative">
            <h3 className="text-base font-serif text-white font-normal mb-1">
              Reset Administrator Passkey
            </h3>
            <p className="text-xs text-white/50 mb-4">
              Enter the primary business email registered to the store owner. A recovery authorization code will be dispatched.
            </p>

            {resetSent ? (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-200 text-xs flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Recovery instructions sent to registered administrator contact. Check inbox or default to demo key <strong>admin123</strong>.</span>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-white/70 uppercase tracking-wider mb-1">
                    Store Primary Email
                  </label>
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="admin@meridian-direct.com"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(false)}
                    className="flex-1 py-2 px-3 rounded-xl border border-white/10 text-xs text-white/70 hover:bg-white/5 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 px-3 rounded-xl bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#d4ae65] cursor-pointer"
                  >
                    Send Recovery
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
