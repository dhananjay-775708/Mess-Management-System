import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Download,
  Printer,
  FileSpreadsheet,
  Calendar,
  CheckCircle2,
  Receipt,
  Users,
  Trash2,
  Wallet,
  Package,
  UserCog,
  AlertCircle,
  CalendarClock
} from 'lucide-react';

export const AdminReportsPage: React.FC = () => {
  const { adminMess, adminMessId, students, bills, expenses, inventory, staff, complaints, addToast } = useApp();
  const [selectedReport, setSelectedReport] = useState('billing');

  const reportList = [
    { id: 'students', label: 'Student Report', icon: Users, count: students.filter((s) => s.joinedMessId === adminMessId).length },
    { id: 'attendance', label: 'Attendance Report', icon: Calendar, count: '90 slots' },
    { id: 'leave', label: 'Leave Report', icon: CalendarClock, count: 'Active Cycle' },
    { id: 'billing', label: 'Billing Report', icon: Receipt, count: bills.filter((b) => b.messId === adminMessId).length },
    { id: 'payments', label: 'Payment Report', icon: CheckCircle2, count: 'UPI + Card' },
    { id: 'expense', label: 'Expense Report', icon: Wallet, count: expenses.filter((e) => e.messId === adminMessId).length },
    { id: 'inventory', label: 'Inventory Report', icon: Package, count: inventory.filter((i) => i.messId === adminMessId).length },
    { id: 'staff', label: 'Staff Report', icon: UserCog, count: staff.filter((s) => s.messId === adminMessId).length },
    { id: 'waste', label: 'Food Wastage Report', icon: Trash2, count: '7 Days' },
    { id: 'complaints', label: 'Complaint Report', icon: AlertCircle, count: complaints.filter((c) => c.messId === adminMessId).length },
  ];

  const handleExport = (format: 'PDF' | 'Excel' | 'Print') => {
    if (format === 'Print') {
      window.print();
    } else {
      addToast({
        type: 'success',
        title: `${format} Export Generated`,
        message: `Downloaded ${selectedReport.toUpperCase()} ${format} report for ${adminMess.name}.`,
      });
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Admin Reports & Exports • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Generate all 10 operational and financial statements in PDF or Excel format.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => handleExport('Excel')} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Excel (CSV)</span>
          </button>
          <button onClick={() => handleExport('PDF')} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-700 flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
          <button onClick={() => handleExport('Print')} className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-200">
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {reportList.map((rep) => {
          const Icon = rep.icon;
          const isSelected = selectedReport === rep.id;
          return (
            <div
              key={rep.id}
              onClick={() => setSelectedReport(rep.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                isSelected ? 'border-orange-500 bg-orange-50/40 ring-2 ring-orange-200' : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isSelected ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs text-slate-900">{rep.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Records: {rep.count}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">
            Preview: {reportList.find((r) => r.id === selectedReport)?.label}
          </h3>
          <span className="text-xs font-mono font-bold text-slate-500">December 2026 Cycle</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono space-y-1.5">
          <div className="font-bold text-slate-900">SHIRPUR SMART MESS — OFFICIAL REPORT</div>
          <div>MESS: {adminMess.name.toUpperCase()}</div>
          <div>OWNER: {adminMess.ownerName.toUpperCase()}</div>
          <div>CAPACITY: {adminMess.currentEnrolled} / {adminMess.capacity} ({adminMess.availableSeats} AVAILABLE)</div>
          <div>REPORT TYPE: {selectedReport.toUpperCase()}</div>
          <div>GENERATED AT: {new Date().toLocaleString('en-IN')}</div>
        </div>
      </div>
    </div>
  );
};
