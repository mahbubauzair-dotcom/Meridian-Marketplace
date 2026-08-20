import React, { useState } from 'react';
import { useMarketplace } from '../../../context/MarketplaceContext';
import {
  History,
  ShieldCheck,
  Search,
  Filter,
  Trash2,
  Clock,
  User,
  Activity,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const AdminActivityLogsTab: React.FC = () => {
  const {
    activityLogs,
    userActivities,
  } = useMarketplace();

  const [activeLogType, setActiveLogType] = useState<'admin' | 'user'>('admin');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAdminLogs = activityLogs.filter((log) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return (
        log.adminName.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        log.targetType.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const filteredUserLogs = userActivities.filter((act) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return (
        act.activityType.toLowerCase().includes(q) ||
        act.details.toLowerCase().includes(q) ||
        act.userName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-normal text-white">
            Audit & System Activity Logs
          </h2>
          <p className="text-xs text-white/50">
            Immutable timestamps and transaction logs of administrative actions and customer events
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#141414] border border-white/10 rounded-xl p-1 text-xs">
          <button
            type="button"
            onClick={() => setActiveLogType('admin')}
            className={`px-3 py-1.5 rounded-lg font-semibold uppercase text-[10px] cursor-pointer ${
              activeLogType === 'admin'
                ? 'bg-[#C5A059] text-black font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Admin Security Audit ({activityLogs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveLogType('user')}
            className={`px-3 py-1.5 rounded-lg font-semibold uppercase text-[10px] cursor-pointer ${
              activeLogType === 'user'
                ? 'bg-[#C5A059] text-black font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Customer Events ({userActivities.length})
          </button>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 flex items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search audit trail by actor, action, or target entity..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
          />
        </div>
      </div>

      {/* Log Stream */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#101010] border-b border-white/10 text-[10px] font-bold text-white/40 uppercase tracking-wider">
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-3">Actor / Principal</th>
                <th className="py-3.5 px-3">Action Type</th>
                <th className="py-3.5 px-3">Target Details</th>
                <th className="py-3.5 px-4 text-right">Security Protocol</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5 font-mono">
              {activeLogType === 'admin' ? (
                filteredAdminLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-white/40 font-sans">
                      No admin security logs found.
                    </td>
                  </tr>
                ) : (
                  filteredAdminLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-white/[0.02] text-xs">
                      <td className="py-3.5 px-4 text-white/40 text-[11px]">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-white font-sans font-semibold">
                        {log.adminName}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/30 uppercase">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-white/80 font-sans text-xs max-w-md">
                        {log.details}
                      </td>
                      <td className="py-3.5 px-4 text-right text-[10px] text-emerald-400">
                        VERIFIED_TLS_AUDIT
                      </td>
                    </tr>
                  ))
                )
              ) : filteredUserLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-white/40 font-sans">
                    No customer activity records found.
                  </td>
                </tr>
              ) : (
                filteredUserLogs.map((act) => (
                  <tr key={act.id} className="hover:bg-white/[0.02] text-xs">
                    <td className="py-3.5 px-4 text-white/40 text-[11px]">
                      {new Date(act.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-3 text-white font-sans font-semibold">
                      {act.userName}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/5 text-white/70 border border-white/10 uppercase">
                        {act.activityType}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-white/80 font-sans text-xs max-w-md">
                      {act.details}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[10px] text-white/40">
                      SESSION_ANALYTICS
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
