import React from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { Sparkles, ArrowRight, X } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const { settings, setCurrentView } = useMarketplace();
  const [dismissed, setDismissed] = React.useState(false);

  if (!settings.announcement?.enabled || dismissed) return null;

  return (
    <div id="announcement-bar" className="bg-[#111111] text-[#E5E5E5] text-xs sm:text-sm py-2 px-4 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-center pr-6">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <span>{settings.announcement.text}</span>
        </span>
        {settings.announcement.linkText && (
          <button
            id="announcement-cta-btn"
            onClick={() => {
              if (settings.announcement.linkUrl === 'browse') {
                setCurrentView('browse');
              }
            }}
            className="hidden sm:inline-flex items-center gap-1 font-semibold text-[#C5A059] hover:text-[#e0bb73] underline underline-offset-2 transition-colors cursor-pointer"
          >
            {settings.announcement.linkText}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      <button
        id="dismiss-announcement-btn"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/40 hover:text-white rounded transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
