import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Star, ExternalLink } from 'lucide-react';

export const SuperAdminMessesPage: React.FC = () => {
  const {
    messes,
    approveMessRegistration,
    rejectMessRegistration,
    suspendMess,
    activateMess,
    setSelectedMessId,
    setCurrentRole,
    setPublicPage,
    setAdminMessId,
    setAdminTab
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState('All');

  const filteredMesses = messes.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchArea = areaFilter === 'All' || m.area === areaFilter;
    return matchSearch && matchArea;
  });

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Super Admin Mess Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Approve, reject, suspend, activate, or inspect activity across the 6 official Shirpur demo messes.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 self-start sm:self-auto">
          {messes.length} Official Messes
        </span>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search mess or owner..." className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl" />
        </div>

        <select value={areaFilter} onChange={(e) => setAreaFilter(e.target.value)} className="w-full sm:w-56 px-3 py-2 text-xs bg-slate-50 border rounded-xl font-bold text-slate-700">
          <option value="All">All Shirpur Areas</option>
          <option value="Near R.C. Patel Campus">Near R.C. Patel Campus</option>
          <option value="Karvand Naka">Karvand Naka</option>
          <option value="Nimzari Naka">Nimzari Naka</option>
          <option value="Subhash Nagar">Subhash Nagar</option>
          <option value="Station Road">Station Road</option>
          <option value="Main Market">Main Market</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Mess Name</th>
                <th className="py-3 px-3">Owner (Demo)</th>
                <th className="py-3 px-3">Area</th>
                <th className="py-3 px-3">Students / Cap</th>
                <th className="py-3 px-3">Monthly Fee</th>
                <th className="py-3 px-3">Rating</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMesses.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50/80">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 text-sm">{m.name}</div>
                    <div className="text-[10px] text-slate-400">Reg: {m.registrationDate}</div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-semibold text-slate-800 block">{m.ownerName}</span>
                    <span className="text-[10px] text-slate-400">{m.phone}</span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-700">{m.area}</td>
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900">{m.currentEnrolled}</span> / {m.capacity}
                  </td>
                  <td className="py-3 px-3 font-black text-emerald-600">₹{m.monthlyFee}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1 font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{m.rating}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      m.status === 'active' ? 'bg-emerald-100 text-emerald-800'
                        : m.status === 'paused' ? 'bg-amber-100 text-amber-800'
                        : m.status === 'rejected' ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedMessId(m.id);
                          setCurrentRole('public');
                          setPublicPage('mess-details');
                        }}
                        className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg"
                        title="View Public Details"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          setAdminMessId(m.id);
                          setCurrentRole('admin');
                          setAdminTab('audit-logs');
                        }}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold text-[10px]"
                      >
                        Activity
                      </button>

                      {m.status === 'pending_approval' ? (
                        <>
                          <button onClick={() => approveMessRegistration(m.id)} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold text-[11px]">Approve</button>
                          <button onClick={() => rejectMessRegistration(m.id)} className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-bold text-[11px]">Reject</button>
                        </>
                      ) : m.status === 'active' ? (
                        <button onClick={() => suspendMess(m.id)} className="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg font-bold text-[11px]">
                          Suspend
                        </button>
                      ) : (
                        <button onClick={() => activateMess(m.id)} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold text-[11px]">
                          Activate
                        </button>
                      )}
                    </div>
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
