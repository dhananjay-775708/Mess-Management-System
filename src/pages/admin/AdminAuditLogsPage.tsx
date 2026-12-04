import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { History, Lock, Search } from 'lucide-react';

export const AdminAuditLogsPage: React.FC = () => {
  const { adminMess, adminMessId, auditLogs, setPermissionDeniedModalOpen } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const messLogs = auditLogs.filter((a) => a.messId === adminMessId);
  const filtered = messLogs.filter((a) => {
    const matchSearch =
      a.action.toLowerCase().includes(search.toLowerCase()) ||
      a.user.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || a.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Audit Logs • {adminMess.name}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 text-white flex items-center gap-1">
              <Lock className="w-3 h-3" /> Read-Only
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable security log tracking billing changes, fees, admissions, leaves, payments, refunds, and menus.
          </p>
        </div>

        <button
          onClick={() => setPermissionDeniedModalOpen(true)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 self-start sm:self-auto"
        >
          Attempt Edit (Security Test)
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search action or user..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full sm:w-48 px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold">
          <option value="All">All Categories</option>
          <option value="Billing">Billing Rules</option>
          <option value="Student">Admissions / Removals</option>
          <option value="Leave">Leave Approvals</option>
          <option value="Payment">Payments</option>
          <option value="Refund">Refunds</option>
          <option value="Menu">Menu Updates</option>
          <option value="Profile">Profile Changes</option>
          <option value="Holiday">Holidays</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-3">User</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Action</th>
                <th className="py-3 px-3">Previous Value</th>
                <th className="py-3 px-4">Updated Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400">No audit entries yet for {adminMess.name}.</td></tr>
              ) : (
                filtered.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-600">
                      <div>{log.date}</div>
                      <div className="text-slate-400">{log.time}</div>
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900">{log.user}</td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[10px]">{log.category}</span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{log.action}</td>
                    <td className="py-3 px-3 text-slate-500">{log.previousValue}</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">{log.updatedValue}</td>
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
