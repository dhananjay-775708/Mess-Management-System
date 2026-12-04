import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AlertCircle, Filter, Search, Building, CheckCircle2 } from 'lucide-react';

export const SuperAdminComplaintsPage: React.FC = () => {
  const { complaints, messes } = useApp();
  const [selectedMess, setSelectedMess] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filtered = complaints.filter((c) => {
    const matchMess = selectedMess === 'All' || c.messId === selectedMess;
    const matchStatus = selectedStatus === 'All' || c.status === selectedStatus;
    return matchMess && matchStatus;
  });

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            City-Wide Complaint Monitoring & Food Safety
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit hygiene violations, billing complaints, and student grievances across all Shirpur messes.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800">
          27 Total City Complaints
        </span>
      </div>

      {/* Filter controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <select
          value={selectedMess}
          onChange={(e) => setSelectedMess(e.target.value)}
          className="w-full sm:w-64 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700"
        >
          <option value="All">All Shirpur Messes</option>
          {messes.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="w-full sm:w-48 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Ticket</th>
                <th className="py-3 px-3">Mess Involved</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Title & Summary</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Owner Reply</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">
                    #{c.id.toUpperCase()}
                  </td>
                  <td className="py-3 px-3 font-bold text-slate-900">
                    {c.messName}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                      {c.category}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 font-medium">
                    {c.studentName}
                  </td>
                  <td className="py-3 px-3 max-w-xs text-slate-600">
                    <strong className="text-slate-800 block truncate">{c.title}</strong>
                    <span className="text-[11px] line-clamp-1">{c.description}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-500 text-[11px] max-w-xs truncate">
                    {c.adminReply || 'Pending response'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
