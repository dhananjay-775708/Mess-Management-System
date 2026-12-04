import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CreditCard, Search, CheckCircle2, Clock, Download, Receipt, RotateCcw } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const AdminPaymentsPage: React.FC = () => {
  const {
    adminMess,
    adminMessId,
    payments,
    bills,
    refundRequests,
    verifyPendingPayment,
    updateRefundStatus
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState<'all' | 'UPI' | 'Debit Card' | 'Credit Card' | 'Net Banking'>('all');

  const messPayments = payments.filter((p) => p.messId === adminMessId);
  const messRefunds = refundRequests.filter((r) => r.messId === adminMessId);
  const pendingVerifications = bills.filter((b) => b.messId === adminMessId && b.status === 'pending_verification');

  const filteredPayments = messPayments.filter((p) => {
    const matchSearch =
      p.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchMethod = methodFilter === 'all' || p.paymentMethod === methodFilter;
    return matchSearch && matchMethod;
  });

  const totalCollected = messPayments.filter((p) => p.status === 'success').reduce((a, b) => a + b.amount, 0);
  const pendingSum = bills.filter((b) => b.messId === adminMessId && b.status === 'pending').reduce((a, b) => a + b.finalAmount, 0);
  const refundedSum = messRefunds.filter((r) => r.status === 'Completed').reduce((a, r) => a + r.amount, 0);

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Payments & Refund Approvals • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track collections, verify pending bank payments, and approve student refunds.
          </p>
        </div>

        <button onClick={() => window.print()} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5 self-start sm:self-auto">
          <Download className="w-3.5 h-3.5" />
          <span>Export Ledger</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Monthly Collection" value={`₹${totalCollected.toLocaleString('en-IN')}`} subtitle="Confirmed transactions" icon={Receipt} color="emerald" />
        <StatCard title="Pending Dues" value={`₹${pendingSum.toLocaleString('en-IN')}`} subtitle="Awaiting payment" icon={Clock} color="red" />
        <StatCard title="Pending Verification" value={pendingVerifications.length} subtitle="Manual bank check" icon={CreditCard} color="blue" />
        <StatCard title="Refunds Completed" value={`₹${refundedSum.toLocaleString('en-IN')}`} subtitle={`${messRefunds.length} refund records`} icon={RotateCcw} color="purple" />
      </div>

      {/* Pending Verification Queue */}
      {pendingVerifications.length > 0 && (
        <div className="bg-blue-50/70 p-5 rounded-2xl border border-blue-200 space-y-3">
          <h3 className="text-sm font-bold text-blue-950">Pending Payment Confirmations ({pendingVerifications.length})</h3>
          {pendingVerifications.map((b) => (
            <div key={b.id} className="p-3 bg-white rounded-xl border border-blue-200 flex items-center justify-between text-xs">
              <div>
                <strong className="text-slate-900">{b.studentName}</strong> — ₹{b.finalAmount} ({b.invoiceNumber})
              </div>
              <button onClick={() => verifyPendingPayment(b.id)} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg font-bold">
                Verify & Mark Paid
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Payment Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search student, TXN or invoice..." className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl" />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            {(['all', 'UPI', 'Debit Card', 'Credit Card', 'Net Banking'] as const).map((m) => (
              <button key={m} onClick={() => setMethodFilter(m)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap ${methodFilter === m ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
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
                <th className="py-3 px-3">Invoice</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Method</th>
                <th className="py-3 px-3">TXN ID</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">No payments recorded yet for {adminMess.name}.</td></tr>
              ) : (
                filteredPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-900">{p.studentName}</td>
                    <td className="py-3 px-3 font-mono text-slate-600">{p.invoiceNumber}</td>
                    <td className="py-3 px-3 font-black text-slate-900">₹{p.amount}</td>
                    <td className="py-3 px-3 text-slate-600">{p.date}</td>
                    <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-slate-100 font-semibold">{p.paymentMethod}</span></td>
                    <td className="py-3 px-3 font-mono text-slate-500">{p.transactionId}</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        p.status === 'success' ? 'bg-emerald-100 text-emerald-800' : p.status === 'pending_verification' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {p.status.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODULE 21: ADMIN REFUND MANAGEMENT QUEUE */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-purple-600" /> Student Refund Requests ({messRefunds.length})
        </h2>
        {messRefunds.length === 0 ? (
          <p className="text-xs text-slate-400">No refund requests for {adminMess.name}.</p>
        ) : (
          <div className="space-y-3 text-xs">
            {messRefunds.map((r) => (
              <div key={r.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-slate-900">{r.studentName} — ₹{r.amount}</div>
                  <div className="text-slate-600">{r.reason}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Requested: {r.requestedAt} • Status: {r.status}</div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {r.status === 'Pending' && (
                    <>
                      <button onClick={() => updateRefundStatus(r.id, 'Approved')} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">Approve</button>
                      <button onClick={() => updateRefundStatus(r.id, 'Rejected')} className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-bold">Reject</button>
                    </>
                  )}
                  {r.status === 'Approved' && (
                    <button onClick={() => updateRefundStatus(r.id, 'Processing')} className="px-3 py-1 bg-blue-600 text-white rounded-lg font-bold">Start Processing</button>
                  )}
                  {r.status === 'Processing' && (
                    <button onClick={() => updateRefundStatus(r.id, 'Completed')} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">Mark Completed</button>
                  )}
                  {r.status === 'Completed' && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">Completed ✓</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
