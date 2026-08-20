import React, { useState } from 'react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { generateShareUrl } from '../../utils/formatters';
import {
  X,
  Copy,
  Check,
  Share2,
  MessageSquare,
  Facebook,
  Twitter,
  Send,
} from 'lucide-react';

export const ShareModal: React.FC = () => {
  const { shareModalListing, setShareModalListing } = useMarketplace();
  const [copied, setCopied] = useState(false);

  if (!shareModalListing) return null;

  const url = generateShareUrl(shareModalListing.slug);
  const shareText = `Check out this listing on Meridian Marketplace: ${shareModalListing.title}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareModalListing.title,
          text: shareText,
          url,
        });
      } catch (err) {
        console.log('Share dismissed');
      }
    } else {
      handleCopy();
    }
  };

  const handleWhatsAppShare = () => {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} \n${url}`)}`;
    window.open(waUrl, '_blank');
  };

  const handleFacebookShare = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    window.open(fbUrl, '_blank');
  };

  const handleTwitterShare = () => {
    const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
    window.open(twUrl, '_blank');
  };

  return (
    <div id="share-modal-backdrop" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150 text-[#E5E5E5]">
      
      <div id="share-modal-content" className="relative w-full max-w-md bg-[#161616] rounded-2xl shadow-2xl border border-white/10 p-6 space-y-5">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#C5A059]" />
            <h3 className="font-serif text-lg font-normal text-white">Share This Listing</h3>
          </div>
          <button
            onClick={() => setShareModalListing(null)}
            className="p-1 rounded-lg text-white/40 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item preview */}
        <div className="flex items-center gap-3 p-3 bg-[#0D0D0D] rounded-xl border border-white/10">
          <img
            src={shareModalListing.images[0]}
            alt={shareModalListing.title}
            className="w-12 h-12 rounded-lg object-cover shrink-0 border border-white/10"
          />
          <div className="min-w-0">
            <h4 className="font-serif text-xs font-medium text-white truncate">
              {shareModalListing.title}
            </h4>
            <span className="text-[11px] text-[#C5A059] font-mono">
              SKU: #{shareModalListing.sku}
            </span>
          </div>
        </div>

        {/* Social Share Buttons */}
        <div className="grid grid-cols-4 gap-2 text-center text-xs">
          <button
            onClick={handleWhatsAppShare}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/20 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-bold">WhatsApp</span>
          </button>

          <button
            onClick={handleFacebookShare}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-blue-950/40 hover:bg-blue-900/60 text-blue-300 border border-blue-500/20 transition-colors cursor-pointer"
          >
            <Facebook className="w-5 h-5 text-blue-400" />
            <span className="text-[10px] font-bold">Facebook</span>
          </button>

          <button
            onClick={handleTwitterShare}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-sky-950/40 hover:bg-sky-900/60 text-sky-300 border border-sky-500/20 transition-colors cursor-pointer"
          >
            <Twitter className="w-5 h-5 text-sky-400" />
            <span className="text-[10px] font-bold">X / Twitter</span>
          </button>

          <button
            onClick={handleNativeShare}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 transition-colors cursor-pointer"
          >
            <Share2 className="w-5 h-5 text-[#C5A059]" />
            <span className="text-[10px] font-bold">More</span>
          </button>
        </div>

        {/* Copy Link Input */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-white/50 uppercase tracking-wider">
            Listing Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={url}
              className="flex-1 px-3 py-2 text-xs font-mono bg-[#0D0D0D] border border-white/10 text-white rounded-xl select-all focus:outline-none"
            />
            <button
              onClick={handleCopy}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md uppercase tracking-wider ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C5A059] hover:bg-[#d4ae65] text-black'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
