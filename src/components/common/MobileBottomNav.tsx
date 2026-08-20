import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { Home, Compass, Scale, Heart, User } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    favorites,
    comparisonList,
  } = useMarketplace();

  return (
    <nav id="mobile-bottom-nav" className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#161616]/95 backdrop-blur-md border-t border-white/10 py-1.5 px-2 shadow-2xl">
      <div className="max-w-md mx-auto grid grid-cols-5 gap-1 text-center">
        
        {/* Home */}
        <button
          id="mob-nav-home"
          onClick={() => {
            setCurrentView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors cursor-pointer ${
            currentView === 'home'
              ? 'text-[#C5A059] font-bold'
              : 'text-white/50 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Home</span>
        </button>

        {/* Browse */}
        <button
          id="mob-nav-browse"
          onClick={() => {
            setCurrentView('browse');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors cursor-pointer ${
            currentView === 'browse'
              ? 'text-[#C5A059] font-bold'
              : 'text-white/50 hover:text-white'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Explore</span>
        </button>

        {/* Compare */}
        <button
          id="mob-nav-compare"
          onClick={() => {
            setCurrentView('compare');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`relative flex flex-col items-center justify-center py-1 rounded-xl transition-colors cursor-pointer ${
            currentView === 'compare'
              ? 'text-[#C5A059] font-bold'
              : 'text-white/50 hover:text-white'
          }`}
        >
          <Scale className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Compare</span>
          {comparisonList.length > 0 && (
            <span className="absolute top-0 right-3 bg-[#C5A059] text-black text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {comparisonList.length}
            </span>
          )}
        </button>

        {/* Favorites */}
        <button
          id="mob-nav-favorites"
          onClick={() => {
            setCurrentView('favorites');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`relative flex flex-col items-center justify-center py-1 rounded-xl transition-colors cursor-pointer ${
            currentView === 'favorites'
              ? 'text-[#C5A059] font-bold'
              : 'text-white/50 hover:text-white'
          }`}
        >
          <Heart className={`w-5 h-5 mb-0.5 ${favorites.length > 0 ? 'text-[#C5A059] fill-[#C5A059]' : ''}`} />
          <span className="text-[10px]">Saved</span>
          {favorites.length > 0 && (
            <span className="absolute top-0 right-3 bg-[#C5A059] text-black text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {favorites.length}
            </span>
          )}
        </button>

        {/* Account */}
        <button
          id="mob-nav-account"
          onClick={() => {
            setCurrentView('account');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors cursor-pointer ${
            currentView === 'account'
              ? 'text-[#C5A059] font-bold'
              : 'text-white/50 hover:text-white'
          }`}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Account</span>
        </button>
      </div>
    </nav>
  );
};
