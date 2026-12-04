import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, ShieldCheck, Save, Clock, Lock } from 'lucide-react';

export const SuperAdminSettingsPage: React.FC = () => {
  const { addToast, setSessionExpiredModalOpen, setPermissionDeniedModalOpen, supportTickets, replySupportTicket } = useApp();

  const [platformName, setPlatformName] = useState('SHIRPUR SMART MESS');
  const [tagline, setTagline] = useState('One Platform for Every Mess in Shirpur');
  const [enforceAgreements, setEnforceAgreements] = useState(true);
  const [preventDuplicateBills, setPreventDuplicateBills] = useState(true);
  const [readOnlyAuditLogs, setReadOnlyAuditLogs] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({ type: 'success', title: 'Platform Settings Saved', message: 'Global Shirpur Smart Mess governance rules updated.' });
  };

  return (
    <div className="space-y-6 text-left max-w-5xl">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-purple-600" /> Platform Settings & Governance
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure global platform policies, security safeguards, and moderate support tickets.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-5 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Platform Title</label>
            <input type="text" value={platformName} onChange={(e) => setPlatformName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold" />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Tagline</label>
            <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" />
          </div>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border cursor-pointer">
            <span className="font-semibold text-slate-800">Require Digital Joining Agreement before Mess Admission</span>
            <input type="checkbox" checked={enforceAgreements} onChange={(e) => setEnforceAgreements(e.target.checked)} className="w-4 h-4 accent-purple-600" />
          </label>
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border cursor-pointer">
            <span className="font-semibold text-slate-800">Enforce Duplicate Billing & Duplicate Leave Deduction Lock</span>
            <input type="checkbox" checked={preventDuplicateBills} onChange={(e) => setPreventDuplicateBills(e.target.checked)} className="w-4 h-4 accent-purple-600" />
          </label>
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border cursor-pointer">
            <span className="font-semibold text-slate-800">Make Mess Admin Audit Logs Strictly Read-Only</span>
            <input type="checkbox" checked={readOnlyAuditLogs} onChange={(e) => setReadOnlyAuditLogs(e.target.checked)} className="w-4 h-4 accent-purple-600" />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button type="submit" className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl flex items-center gap-1.5">
            <Save className="w-4 h-4" /> Save Platform Settings
          </button>
          <button type="button" onClick={() => setSessionExpiredModalOpen(true)} className="px-4 py-2.5 border border-slate-200 rounded-xl font-bold text-slate-700 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Test Session Expiry UI
          </button>
          <button type="button" onClick={() => setPermissionDeniedModalOpen(true)} className="px-4 py-2.5 border border-slate-200 rounded-xl font-bold text-slate-700 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Test Permission Denied UI
          </button>
        </div>
      </form>

      {/* Support Tickets Moderation */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-purple-600" /> Platform Support Queue ({supportTickets.length})
        </h3>
        <div className="space-y-2.5 text-xs">
          {supportTickets.map((t) => (
            <div key={t.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div>
                <div className="font-bold text-slate-900">{t.id}: {t.subject}</div>
                <div className="text-slate-500">{t.userName} ({t.userRole}) • {t.description}</div>
              </div>
              {t.status !== 'Resolved' ? (
                <button
                  onClick={() => replySupportTicket(t.id, 'Reviewed & resolved by Shirpur Smart Mess Super Admin.')}
                  className="px-3 py-1.5 bg-purple-600 text-white rounded-lg font-bold shrink-0"
                >
                  Resolve Ticket
                </button>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">Resolved</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
