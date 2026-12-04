import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Search, Filter, School, Building, Phone } from 'lucide-react';

export const SuperAdminStudentsPage: React.FC = () => {
  const { students, messes } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('All');

  const filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.studentIdCard.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.phone.includes(searchQuery);
    const matchCollege = collegeFilter === 'All' || s.college.includes(collegeFilter);
    return matchSearch && matchCollege;
  });

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Shirpur Student Registry (Platform Level)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Cross-institution directory of 3,850 registered students across all Shirpur colleges and messes.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
          3,850 Registered Students
        </span>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student name, phone or PRN..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>

        <select
          value={collegeFilter}
          onChange={(e) => setCollegeFilter(e.target.value)}
          className="w-full sm:w-64 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700"
        >
          <option value="All">All Shirpur Colleges</option>
          <option value="RCPIT">R.C. Patel (RCPIT Engineering)</option>
          <option value="SES">SES's Polytechnic</option>
          <option value="IMRD">IMRD Management</option>
          <option value="Pharmacy">H.R. Patel Pharmacy</option>
        </select>
      </div>

      {/* STUDENTS TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">PRN Card</th>
                <th className="py-3 px-3">Enrolled College</th>
                <th className="py-3 px-3">Active Mess</th>
                <th className="py-3 px-3">Mobile Contact</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Fee Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((s) => {
                const mess = messes.find((m) => m.id === s.joinedMessId);

                return (
                  <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <img src={s.avatar} alt="" className="w-8 h-8 rounded-full object-cover border" />
                        <div>
                          <span className="font-bold text-slate-900 block">{s.name}</span>
                          <span className="text-[10px] text-slate-400">{s.hostelRoom}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono font-semibold text-slate-700">
                      {s.studentIdCard}
                    </td>
                    <td className="py-3 px-3 text-slate-700">
                      {s.college.split(',')[0]}
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900">
                      {mess?.name || 'Assigned Mess'}
                    </td>
                    <td className="py-3 px-3 text-slate-600">
                      {s.phone}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                        Active
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold">
                      {s.amountDue > 0 ? (
                        <span className="text-red-600">₹{s.amountDue} Due</span>
                      ) : (
                        <span className="text-emerald-600">Clear ✓</span>
                      )}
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
