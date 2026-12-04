import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Receipt,
  Download,
  Bell,
  Search,
  Filter,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const AdminBillingPage: React.FC = () => {
  const {
    currentMess,
    bills,
    sendFeeReminder,
    setAdminTab
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all');

  const messBills = bills.filter((b) => b.messId === currentMess.id);

  const filteredBills = messBills.filter((b) => {
    const matchSearch =
      b.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPaid = messBills.filter((b) => b.status === 'paid').reduce((a, b) => a + b.finalAmount, 0);
  const totalPending = messBills.filter((b) => b.status === 'pending').reduce((a, b) => a + b.finalAmount, 0);
  const totalDeductionsGiven = messBills.reduce((a, b) => a + b.leaveDeduction, 0);

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Student Invoices & Bill Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Overview of monthly bill generation, leave rebate deductions, and payment status at {currentMess.name}.
          </p>
        </div>

        <button
          onClick={() => setAdminTab('payments')}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Payment Gateway Records</span>
        </button>
      </div>

      {/* KPI METRICS (Req #24) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Invoiced"
          value={`₹${(totalPaid + totalPending).toLocaleString('en-IN')}`}
          subtitle={`${messBills.length} Monthly Invoices`}
          icon={Receipt}
          color="blue"
        />

        <StatCard
          title="Total Collected"
          value={`₹${totalPaid.toLocaleString('en-IN')}`}
          subtitle="Online UPI & Cash"
          icon={CheckCircle2}
          color="emerald"
        />

        <StatCard
          title="Pending Due"
          value={`₹${totalPending.toLocaleString('en-IN')}`}
          subtitle="Due by 11th Oct"
          icon={Clock}
          color="red"
        />

        <StatCard
          title="Leave Rebates Credited"
          value={`₹${totalDeductionsGiven}`}
          subtitle="Auto-calculated discounts"
          icon={CreditCard}
          color="purple"
        />
      </div>

      {/* BILLING TABLE (Req #24) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        
        {/* Controls */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student or invoice..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {(['all', 'paid', 'pending', 'overdue'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize ${
                  statusFilter === st ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">Invoice #</th>
                <th className="py-3 px-3">Base Fee</th>
                <th className="py-3 px-3">Leave Rebate</th>
                <th className="py-3 px-3">Extra Meals</th>
                <th className="py-3 px-3">Final Amount</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBills.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">
                    {b.studentName}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600">
                    {b.invoiceNumber}
                  </td>
                  <td className="py-3 px-3 text-slate-700">₹{b.monthlyFee}</td>
                  <td className="py-3 px-3 text-emerald-600 font-semibold">
                    {b.leaveDeduction > 0 ? `-₹${b.leaveDeduction}` : '₹0'}
                  </td>
                  <td className="py-3 px-3 text-slate-700">
                    {b.extraMeals > 0 ? `+₹${b.extraMeals}` : '₹0'}
                  </td>
                  <td className="py-3 px-3 font-black text-slate-900 text-sm">
                    ₹{b.finalAmount}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        b.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {b.status === 'pending' && (
                        <button
                          onClick={() => sendFeeReminder(b.id)}
                          className="px-2.5 py-1 text-orange-600 hover:bg-orange-50 rounded-lg font-bold border border-orange-200 text-[11px] flex items-center gap-1"
                        >
                          <Bell className="w-3 h-3" />
                          <span>Remind</span>
                        </button>
                      )}
                      <button
                        onClick={() => window.print()}
                        className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg"
                        title="Download Invoice PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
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
