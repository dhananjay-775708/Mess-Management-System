import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const SuperAdminComplaintsPage: React.FC = () => {
  const { complaints, messes } = useApp();
  const [selectedMess, setSelectedMess] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');

  const filtered = complaints.filter((c) => {
    const matchMess = selectedMess === 'All' || c.messId === selectedMess;
    const matchCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchStatus = selectedStatus === 'All' || c.status === selectedStatus;
    const matchDate = !selectedDate || c.createdAt.startsWith(selectedDate);
    return matchMess && matchCategory && matchStatus && matchDate;
  });

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Super Admin Complaint Monitoring
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor complaints across all 6 official messes by mess, category, status, and date.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 self-start sm:self-auto">
          {filtered.length} Complaints Shown
        </span>
      </div>

      {/* Filters (Req #46) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <select value={selectedMess} onChange={(e) => setSelectedMess(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold text-slate-700">
          <option value="All">All 6 Messes</option>
          {messes.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>

        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold text-slate-700">
          <option value="All">All Categories</option>
          <option value="Food Quality">Food Quality</option>
          <option value="Hygiene">Hygiene</option>
          <option value="Staff Behaviour">Staff Behaviour</option>
          <option value="Menu">Menu</option>
          <option value="Billing">Billing</option>
          <option value="Other">Other</option>
        </select>

        <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold text-slate-700">
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border rounded-xl" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-3">Mess</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Student</th>
                <th className="py-3 px-3">Title</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Owner Reply</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">#{c.id.toUpperCase()}</td>
                  <td className="py-3 px-3 font-bold text-slate-900">{c.messName}</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-[10px]">{c.category}</span></td>
                  <td className="py-3 px-3 text-slate-700">{c.studentName}</td>
                  <td className="py-3 px-3 font-semibold text-slate-800 max-w-xs truncate">{c.title}</td>
                  <td className="py-3 px-3 text-slate-500">{c.createdAt.split(' ')[0]}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>{c.status}</span>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-500 text-[11px] max-w-xs truncate">{c.adminReply || 'Pending'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
