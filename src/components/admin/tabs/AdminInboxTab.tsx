import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { AdminMessage } from '../../../types';
import {
  Mail,
  Search,
  Star,
  Trash2,
  Send,
  Reply,
  CheckCircle2,
  Clock,
  User,
  ShieldCheck,
  ChevronRight,
  X,
  Archive,
} from 'lucide-react';

export const AdminInboxTab: React.FC = () => {
  const {
    adminMessages,
    markMessageAsRead,
    toggleMessageStar,
    deleteAdminMessage,
    sendAdminReply,
  } = useMarketplace();

  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'starred'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);

  const filteredMessages = adminMessages.filter((m) => {
    if (filter === 'unread' && m.isRead) return false;
    if (filter === 'starred' && !m.isStarred) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchSender = m.senderName.toLowerCase().includes(q);
      const matchSubject = m.subject.toLowerCase().includes(q);
      const matchBody = m.body.toLowerCase().includes(q);
      if (!matchSender && !matchSubject && !matchBody) return false;
    }
    return true;
  });

  const handleSelect = (m: AdminMessage) => {
    setSelectedMessage(m);
    if (!m.isRead) {
      markMessageAsRead(m.id);
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMessage || !replyText.trim()) return;

    sendAdminReply(selectedMessage.id, replyText.trim());
    setReplyText('');
    setReplySent(true);
    setTimeout(() => setReplySent(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Direct Trade & Concierge Inbox ({adminMessages.length})
          </h2>
          <p className="text-xs text-white/50">
            Institutional inquiries, diplomatic sales requests, and VIP private messaging
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              filter === 'all' ? 'bg-[#C5A059] text-black font-bold' : 'bg-white/5 text-white/70'
            }`}
          >
            All Messages
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              filter === 'unread' ? 'bg-[#C5A059] text-black font-bold' : 'bg-white/5 text-white/70'
            }`}
          >
            Unread ({adminMessages.filter((m) => !m.isRead).length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('starred')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              filter === 'starred' ? 'bg-[#C5A059] text-black font-bold' : 'bg-white/5 text-white/70'
            }`}
          >
            Starred
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left Column: Messages list */}
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
            />
          </div>

          <div className="space-y-2 max-h-[580px] overflow-y-auto custom-scrollbar">
            {filteredMessages.length === 0 ? (
              <p className="text-xs text-white/40 text-center py-10">No messages in inbox.</p>
            ) : (
              filteredMessages.map((m) => {
                const isSelected = selectedMessage?.id === m.id;
                return (
                  <div
                    key={m.id}
                    onClick={() => handleSelect(m)}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#C5A059]/10 border-[#C5A059]'
                        : m.isRead
                        ? 'bg-white/[0.02] border-white/5 hover:bg-white/5'
                        : 'bg-[#1C1C1C] border-[#C5A059]/30 hover:bg-[#222]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className={`text-xs ${m.isRead ? 'font-medium text-white/80' : 'font-bold text-white'}`}>
                        {m.senderName}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleMessageStar(m.id);
                          }}
                          className="text-white/30 hover:text-amber-400 p-0.5 cursor-pointer"
                        >
                          <Star className={`w-3.5 h-3.5 ${m.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>
                        <span className="text-[10px] text-white/40 font-mono">
                          {new Date(m.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>

                    <h4 className={`text-xs truncate ${m.isRead ? 'text-white/70' : 'text-[#C5A059] font-semibold'}`}>
                      {m.subject}
                    </h4>

                    <p className="text-[11px] text-white/50 line-clamp-1 mt-1">
                      {m.body}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right 2 Columns: Message Reading & Reply Pane */}
        <div className="lg:col-span-2 bg-[#141414] border border-white/10 rounded-2xl p-6 flex flex-col justify-between min-h-[580px]">
          {selectedMessage ? (
            <div className="space-y-5 flex-1 flex flex-col justify-between">
              <div>
                {/* Header */}
                <div className="flex items-start justify-between pb-4 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/30 text-[10px] font-bold uppercase tracking-wider">
                        {selectedMessage.senderRole || 'Client Concierge'}
                      </span>
                      <span className="text-[11px] text-white/40 font-mono">
                        {new Date(selectedMessage.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif text-white font-normal mt-2">
                      {selectedMessage.subject}
                    </h3>
                    <div className="text-xs text-white/60 mt-1">
                      From: <strong>{selectedMessage.senderName}</strong> &bull;{' '}
                      <span className="font-mono text-white/40">{selectedMessage.senderEmail}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleMessageStar(selectedMessage.id)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-amber-400 cursor-pointer"
                    >
                      <Star className={`w-4 h-4 ${selectedMessage.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Delete this message?')) {
                          deleteAdminMessage(selectedMessage.id);
                          setSelectedMessage(null);
                        }
                      }}
                      className="p-2 rounded-lg bg-red-950/30 hover:bg-red-900 border border-red-500/20 text-red-400 hover:text-white cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Body Content */}
                <div className="py-5 text-xs text-white/90 leading-relaxed space-y-3">
                  <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/5 whitespace-pre-wrap">
                    {selectedMessage.body}
                  </div>
                </div>
              </div>

              {/* Reply Box */}
              <div className="pt-4 border-t border-white/10">
                {replySent && (
                  <div className="mb-3 p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Official response transmitted to {selectedMessage.senderEmail}.</span>
                  </div>
                )}
                <form onSubmit={handleSendReply} className="space-y-3">
                  <label className="block text-[11px] font-bold text-white/70 uppercase tracking-wider">
                    Executive Reply to {selectedMessage.senderName}
                  </label>
                  <textarea
                    rows={3}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write official store owner response..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4ae65] text-black font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Direct Response</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-white/40 space-y-2 py-20">
              <Mail className="w-12 h-12 stroke-1 text-white/20" />
              <p className="text-xs">Select a conversation from the left to view message details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
