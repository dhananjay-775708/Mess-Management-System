import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Receipt, Download, Bell, Search, CreditCard, CheckCircle2, Clock, Plus, Layers } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const AdminBillingPage: React.FC = () => {
  const {
    adminMess,
    adminMessId,
    students,
    bills,
    sendFeeReminder,
    generateBulkMonthlyBills,
    generateSingleBill,
    setAdminTab
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'pending' | 'overdue' | 'pending_verification'>('all');
  const [singleModalOpen, setSingleModalOpen] = useState(false);
  const [bulkMonth, setBulkMonth] = useState('January 2027');

  const messStudents = students.filter((s) => s.joinedMessId === adminMessId);
  const [selectedStudentId, setSelectedStudentId] = useState(messStudents[0]?.id || '');
  const [extraMeals, setExtraMeals] = useState(0);
  const [discount, setDiscount] = useState(0);

  const messBills = bills.filter((b) => b.messId === adminMessId);
  const filteredBills = messBills.filter((b) => {
    const matchSearch =
      b.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPaid = messBills.filter((b) => b.status === 'paid').reduce((a, b) => a + b.finalAmount, 0);
  const totalPending = messBills.filter((b) => b.status === 'pending' || b.status === 'overdue').reduce((a, b) => a + b.finalAmount, 0);
  const totalDeductions = messBills.reduce((a, b) => a + b.leaveDeduction, 0);

  const handleCreateSingle = (e: React.FormEvent) => {
    e.preventDefault();
    const targetStud = selectedStudentId || messStudents[0]?.id;
    if (!targetStud) return;
    generateSingleBill(targetStud, bulkMonth, extraMeals, discount);
    setSingleModalOpen(false);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Billing & Invoice Management • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Generate monthly bills individually or in bulk with automatic duplicate-billing protection.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={bulkMonth}
            onChange={(e) => setBulkMonth(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold w-32 bg-slate-50"
            title="Target billing month"
          />
          <button
            onClick={() => generateBulkMonthlyBills(bulkMonth)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Bulk Generate Bills</span>
          </button>
          <button
            onClick={() => setSingleModalOpen(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Single Bill</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Invoiced" value={`₹${(totalPaid + totalPending).toLocaleString('en-IN')}`} subtitle={`${messBills.length} Invoices`} icon={Receipt} color="blue" />
        <StatCard title="Collected" value={`₹${totalPaid.toLocaleString('en-IN')}`} subtitle="Confirmed payments" icon={CheckCircle2} color="emerald" />
        <StatCard title="Pending Dues" value={`₹${totalPending.toLocaleString('en-IN')}`} subtitle="Unpaid balance" icon={Clock} color="red" />
        <StatCard title="Leave Deductions" value={`₹${totalDeductions.toLocaleString('en-IN')}`} subtitle="Auto-applied rebates" icon={CreditCard} color="purple" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search student or invoice..." className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl" />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            {(['all', 'paid', 'pending', 'pending_verification', 'overdue'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap ${
                  statusFilter === st ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">Month / Invoice</th>
                <th className="py-3 px-3">Base Fee</th>
                <th className="py-3 px-3">Deduction</th>
                <th className="py-3 px-3">Extra</th>
                <th className="py-3 px-3">Final Bill</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBills.length === 0 ? (
                <tr><td colSpan={8} className="p-8 text-center text-slate-400">No bills found for {adminMess.name}. Use "Bulk Generate Bills" to issue cycle invoices.</td></tr>
              ) : (
                filteredBills.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-900">{b.studentName}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-800">{b.month}</div>
                      <div className="font-mono text-[10px] text-slate-400">{b.invoiceNumber}</div>
                    </td>
                    <td className="py-3 px-3">₹{b.monthlyFee}</td>
                    <td className="py-3 px-3 text-emerald-600 font-semibold">-₹{b.leaveDeduction}</td>
                    <td className="py-3 px-3">+₹{b.extraMeals}</td>
                    <td className="py-3 px-3 font-black text-slate-900 text-sm">₹{b.finalAmount}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        b.status === 'paid' ? 'bg-emerald-100 text-emerald-800'
                          : b.status === 'pending_verification' ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {b.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {b.status === 'pending' && (
                          <button onClick={() => sendFeeReminder(b.id)} className="px-2.5 py-1 text-orange-600 hover:bg-orange-50 rounded-lg font-bold border border-orange-200 text-[11px] flex items-center gap-1">
                            <Bell className="w-3 h-3" /> Remind
                          </button>
                        )}
                        {b.status === 'pending_verification' && (
                          <button onClick={() => setAdminTab('payments')} className="px-2.5 py-1 text-blue-700 bg-blue-50 rounded-lg font-bold text-[11px]">
                            Verify
                          </button>
                        )}
                        <button onClick={() => window.print()} className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg" title="Print Invoice">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={singleModalOpen} onClose={() => setSingleModalOpen(false)} title="Generate Individual Bill">
        <form onSubmit={handleCreateSingle} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold mb-1">Select Student ({adminMess.name})</label>
            <select value={selectedStudentId} onChange={(e) => setSelectedStudentId(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
              {messStudents.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.studentIdCard})</option>)}
            </select>
          </div>
          <div><label className="block font-bold mb-1">Billing Month</label><input type="text" required value={bulkMonth} onChange={(e) => setBulkMonth(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Extra Meals (Plates)</label><input type="number" min="0" value={extraMeals} onChange={(e) => setExtraMeals(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Discount (₹)</label><input type="number" min="0" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setSingleModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Generate Invoice</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
