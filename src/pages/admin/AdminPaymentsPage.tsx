import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CreditCard,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Receipt,
  Smartphone,
  Building
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const AdminPaymentsPage: React.FC = () => {
  const { currentMess, payments } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState<'all' | 'UPI' | 'Card' | 'Net Banking'>('all');

  const messPayments = payments.filter((p) => p.messId === currentMess.id);

  const filteredPayments = messPayments.filter((p) => {
    const matchSearch =
      p.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchMethod = methodFilter === 'all' || p.paymentMethod === methodFilter;
    return matchSearch && matchMethod;
  });

  const totalCollected = messPayments.reduce((a, b) => a + b.amount, 0);

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Payment Transactions & Collections
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time settlement ledger for online UPI and card transactions for {currentMess.name}.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Ledger</span>
        </button>
      </div>

      {/* KPI METRICS (Req #25) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Collection"
          value="₹4,800"
          subtitle="2 online payments"
          icon={CreditCard}
          color="emerald"
        />

        <StatCard
          title="This Month Collection"
          value={`₹${totalCollected.toLocaleString('en-IN')}`}
          subtitle="Direct bank settlement"
          icon={Receipt}
          color="blue"
        />

        <StatCard
          title="Pending Amount"
          value="₹18,500"
          subtitle="Uncollected October dues"
          icon={Clock}
          color="red"
        />

        <StatCard
          title="Overdue Amount"
          value="₹0"
          subtitle="Zero bad debts recorded"
          icon={CheckCircle2}
          color="purple"
        />
      </div>

      {/* PAYMENTS TABLE (Req #25) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        
        {/* Controls */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student, TXN or invoice..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="flex items-center gap-2">
            {(['all', 'UPI', 'Card', 'Net Banking'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMethodFilter(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                  methodFilter === m ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">Invoice Number</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Date & Time</th>
                <th className="py-3 px-3">Method</th>
                <th className="py-3 px-3">Transaction ID</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">
                    {p.studentName}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600">
                    {p.invoiceNumber}
                  </td>
                  <td className="py-3 px-3 font-black text-slate-900 text-sm">
                    ₹{p.amount}
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    {p.date}
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                      {p.paymentMethod} {p.upiApp ? `(${p.upiApp})` : ''}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-500">
                    {p.transactionId}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                      Success ✓
                    </span>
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
