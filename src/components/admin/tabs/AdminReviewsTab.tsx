import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import { Review } from '../../../types';
import {
  Star,
  CheckCircle2,
  XCircle,
  Trash2,
  Search,
  Filter,
  Check,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';

export const AdminReviewsTab: React.FC = () => {
  const {
    reviews,
    updateReviewStatus,
    deleteReview,
  } = useMarketplace();

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReviews = reviews.filter((r) => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = r.authorName.toLowerCase().includes(q);
      const matchComment = r.comment.toLowerCase().includes(q);
      if (!matchName && !matchComment) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Customer Reviews & Feedback ({reviews.length})
          </h2>
          <p className="text-xs text-white/50">
            Moderate verified buyer ratings, testimonials, and customer inspection feedback
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-yellow-950/60 border border-yellow-500/30 text-yellow-300 text-xs font-semibold">
            {reviews.filter((r) => r.status === 'pending').length} Pending Approval
          </span>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by author name or review content..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
          />
        </div>

        <div className="w-full md:w-48">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white focus:border-[#C5A059] focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-[#161616]">All Reviews</option>
            <option value="pending" className="bg-[#161616]">Pending Approval</option>
            <option value="approved" className="bg-[#161616]">Approved (Published)</option>
            <option value="rejected" className="bg-[#161616]">Rejected</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReviews.length === 0 ? (
          <div className="col-span-2 py-12 text-center text-white/40 bg-[#141414] rounded-2xl border border-white/10">
            No reviews found matching criteria.
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#141414] border border-white/10 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#C5A059]/30 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-xs">{rev.authorName}</span>
                      {rev.isVerifiedPurchase && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-[9px] font-semibold uppercase flex items-center gap-1">
                          <ShieldCheck className="w-2.5 h-2.5" />
                          Verified
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-white/40 font-mono">{rev.date}</span>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-white/80 leading-relaxed bg-[#0A0A0A] p-3 rounded-xl border border-white/5 italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Moderation Controls */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                    rev.status === 'approved'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                      : rev.status === 'rejected'
                      ? 'bg-red-950 text-red-300 border border-red-500/30'
                      : 'bg-yellow-950 text-yellow-300 border border-yellow-500/30'
                  }`}
                >
                  {rev.status}
                </span>

                <div className="flex items-center gap-2">
                  {rev.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => updateReviewStatus(rev.id, 'approved')}
                      className="px-2.5 py-1 rounded bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300 text-xs font-semibold cursor-pointer"
                    >
                      Approve
                    </button>
                  )}
                  {rev.status !== 'rejected' && (
                    <button
                      type="button"
                      onClick={() => updateReviewStatus(rev.id, 'rejected')}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-white/70 text-xs font-semibold cursor-pointer"
                    >
                      Reject
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm('Delete this review permanently?')) {
                        deleteReview(rev.id);
                      }
                    }}
                    className="p-1.5 rounded bg-red-950/40 hover:bg-red-900 text-red-400 hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
