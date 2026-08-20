import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { Lock, ShieldCheck, X, KeyRound } from 'lucide-react';

export const AdminAuthModal: React.FC = () => {
  const { adminModalOpen, setAdminModalOpen, adminLogin, isAdminLoggedIn } = useMarketplace();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!adminModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminLogin(password);
    if (!success) {
      setError('Invalid admin access key. Default key is: admin123');
    } else {
      setError('');
      setPassword('');
    }
  };

  return (
    <div id="admin-auth-modal" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150 text-[#E5E5E5]">
      <div className="relative w-full max-w-sm bg-[#161616] rounded-2xl shadow-2xl border border-white/10 p-6 sm:p-7">
        
        <button
          onClick={() => setAdminModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/5 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-xl bg-[#C5A059] text-black flex items-center justify-center mb-4 mx-auto shadow-md">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <h2 className="text-center font-serif text-xl font-normal text-white tracking-tight mb-1">
          Store Owner Access
        </h2>
        <p className="text-center text-xs text-white/40 mb-6 uppercase tracking-wider text-[10px]">
          Executive Management Console
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-white/70 uppercase tracking-wider mb-1">
              Admin Password / Key
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (admin123)"
                className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl bg-[#0D0D0D] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
              />
            </div>
            {error && <p className="text-[11px] text-rose-400 font-medium mt-1.5">{error}</p>}
            <p className="text-[10px] text-white/40 mt-1">
              * Demo passkey: <code className="font-mono text-[#C5A059] bg-[#C5A059]/10 px-1.5 py-0.5 rounded border border-[#C5A059]/20">admin123</code>
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer"
          >
            Authenticate & Open Dashboard
          </button>
        </form>

      </div>
    </div>
  );
};
