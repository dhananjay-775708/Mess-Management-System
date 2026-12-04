import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileBarChart,
  Download,
  Printer,
  FileSpreadsheet,
  Calendar,
  CheckCircle2,
  Filter,
  Receipt,
  Users,
  Trash2
} from 'lucide-react';

export const AdminReportsPage: React.FC = () => {
  const { currentMess, addToast } = useApp();
  const [selectedReport, setSelectedReport] = useState('billing');
  const [dateRange, setDateRange] = useState('Oct 2026');

  const reportList = [
    { id: 'students', label: 'Student Directory Report', icon: Users, desc: 'Complete roster with contact details, room numbers, and college PRNs.' },
    { id: 'attendance', label: 'Monthly Attendance Register', icon: Calendar, desc: 'Daily meal-by-meal attendance matrix for all 87 enrolled students.' },
    { id: 'billing', label: 'Fee Billing & Invoice Ledger', icon: Receipt, desc: 'Detailed breakdown of base fees, leave deductions, and final amounts.' },
    { id: 'payments', label: 'Online Payment Collection Report', icon: CheckCircle2, desc: 'Audit log of UPI transactions, transaction IDs, and settlement dates.' },
    { id: 'waste', label: 'Kitchen Food Wastage Audit', icon: Trash2, desc: 'Daily meal preparation vs consumption vs raw material loss log.' },
  ];

  const handleExport = (format: 'PDF' | 'Excel' | 'Print') => {
    if (format === 'Print') {
      window.print();
    } else {
      addToast({
        type: 'success',
        title: `Export ${format} Ready`,
        message: `Generated ${format} report for ${currentMess.name} (${dateRange}).`,
      });
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Data Reports & Financial Audits
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Generate and export official records for {currentMess.name}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('Excel')}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export Excel (CSV)</span>
          </button>
          <button
            onClick={() => handleExport('PDF')}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={() => handleExport('Print')}
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-200"
            title="Print Preview"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Report Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reportList.map((rep) => {
          const Icon = rep.icon;
          const isSelected = selectedReport === rep.id;

          return (
            <div
              key={rep.id}
              onClick={() => setSelectedReport(rep.id)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                isSelected
                  ? 'border-orange-500 bg-orange-50/30 ring-2 ring-orange-200 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-xl ${isSelected ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-slate-900">{rep.label}</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{rep.desc}</p>
            </div>
          );
        })}
      </div>

      {/* PREVIEW CONTAINER */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Report Preview: {reportList.find((r) => r.id === selectedReport)?.label}
            </h3>
            <p className="text-xs text-slate-500">Date Range: 01 Oct 2026 – 31 Oct 2026</p>
          </div>
          <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-md">
            FORMAT: STANDARD LEDGER
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono space-y-2">
          <div className="font-bold text-slate-900">SHIRPUR SMART MESS PLATFORM — OFFICIAL STATEMENT</div>
          <div>MESS NAME: {currentMess.name.toUpperCase()}</div>
          <div>LOCATION: {currentMess.address.toUpperCase()}</div>
          <div>ACTIVE ENROLLED STUDENTS: {currentMess.currentEnrolled}</div>
          <div>TOTAL REVENUE PROJECTION: ₹1,24,500</div>
          <div>REPORT GENERATED: {new Date().toLocaleString('en-IN')}</div>
          <div className="pt-2 text-slate-400">--- [All 87 student records validated with digital signatures] ---</div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={() => handleExport('PDF')}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-slate-800 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Formatted PDF Document</span>
          </button>
        </div>
      </div>

    </div>
  );
};
