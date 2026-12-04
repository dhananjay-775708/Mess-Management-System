import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search } from 'lucide-react';

export const SuperAdminStudentsPage: React.FC = () => {
  const { students, messes } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('All');
  const [messFilter, setMessFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.studentIdCard.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.phone.includes(searchQuery);
    const matchCollege = collegeFilter === 'All' || s.college.includes(collegeFilter);
    const matchMess = messFilter === 'All' || s.joinedMessId === messFilter;
    const matchStatus = statusFilter === 'All' || s.planStatus === statusFilter;
    return matchSearch && matchCollege && matchMess && matchStatus;
  });

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Super Admin Student Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Filter students across all 6 official messes by name, college, mess, or membership status.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 self-start sm:self-auto">
          {filtered.length} of {students.length} Demo Students
        </span>
      </div>

      {/* Filters (Req #45) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search student name or ID..." className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border rounded-xl" />
        </div>

        <select value={collegeFilter} onChange={(e) => setCollegeFilter(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold text-slate-700">
          <option value="All">All Colleges</option>
          <option value="RCPIT">R.C. Patel (RCPIT)</option>
          <option value="SES">SES's Polytechnic</option>
          <option value="IMRD">IMRD Management</option>
          <option value="Pharmaceutical">H.R. Patel Pharmacy</option>
        </select>

        <select value={messFilter} onChange={(e) => setMessFilter(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold text-slate-700">
          <option value="All">All 6 Messes</option>
          {messes.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold text-slate-700">
          <option value="All">All Membership Statuses</option>
          <option value="active">Active</option>
          <option value="pending_payment">Pending Payment</option>
          <option value="on_leave">On Leave</option>
          <option value="paused">Paused</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">Student ID</th>
                <th className="py-3 px-3">College</th>
                <th className="py-3 px-3">Mess</th>
                <th className="py-3 px-3">Mobile</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Due Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((s) => {
                const mess = messes.find((m) => m.id === s.joinedMessId);
                return (
                  <tr key={s.id} className="hover:bg-slate-50/80">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <img src={s.avatar} alt="" className="w-8 h-8 rounded-full object-cover border" />
                        <div>
                          <span className="font-bold text-slate-900 block">{s.name}</span>
                          <span className="text-[10px] text-slate-400">{s.hostelRoom}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono font-semibold text-slate-700">{s.studentIdCard}</td>
                    <td className="py-3 px-3 text-slate-700">{s.college.split(',')[0]}</td>
                    <td className="py-3 px-3 font-bold text-slate-900">{mess?.name || '—'}</td>
                    <td className="py-3 px-3 text-slate-600">{s.phone}</td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                        {s.planStatus.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold">
                      {s.amountDue > 0 ? <span className="text-red-600">₹{s.amountDue} Due</span> : <span className="text-emerald-600">Clear ✓</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
