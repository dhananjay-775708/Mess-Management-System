import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Wallet, Plus, Edit, TrendingUp, TrendingDown, Receipt } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { ExpenseItem } from '../../types';

const CATEGORIES: ExpenseItem['category'][] = [
  'Vegetables',
  'Rice',
  'Wheat',
  'Oil',
  'Gas',
  'Milk',
  'Spices',
  'Staff salary',
  'Electricity',
  'Maintenance',
  'Other',
];

export const AdminExpensesPage: React.FC = () => {
  const { adminMess, adminMessId, expenses, bills, addExpense, editExpense } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ExpenseItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const [category, setCategory] = useState<ExpenseItem['category']>('Vegetables');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState(1200);
  const [date, setDate] = useState('2026-12-04');
  const [receiptRef, setReceiptRef] = useState('');
  const [notes, setNotes] = useState('');

  const messExpenses = expenses.filter((e) => e.messId === adminMessId);
  const filtered = messExpenses.filter((e) => categoryFilter === 'All' || e.category === categoryFilter);

  const totalExpenses = messExpenses.reduce((acc, e) => acc + e.amount, 0);
  const todayExpenses = messExpenses.filter((e) => e.date === '2026-12-04').reduce((acc, e) => acc + e.amount, 0);
  const monthlyRevenue = bills
    .filter((b) => b.messId === adminMessId && b.status === 'paid')
    .reduce((acc, b) => acc + b.finalAmount, 0) + adminMess.currentEnrolled * adminMess.billingRule.monthlyFee * 0.4;
  const netProfit = Math.round(monthlyRevenue - totalExpenses);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setTitle('');
    setAmount(1200);
    setReceiptRef('');
    setNotes('');
    setModalOpen(true);
  };

  const handleOpenEdit = (item: ExpenseItem) => {
    setEditingItem(item);
    setCategory(item.category);
    setTitle(item.title);
    setAmount(item.amount);
    setDate(item.date);
    setReceiptRef(item.receiptRef || '');
    setNotes(item.notes || '');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      editExpense(editingItem.id, { category, title, amount, date, receiptRef, notes });
    } else {
      addExpense({ category, title, amount, date, receiptRef, notes });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Expense Management & P&L • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track kitchen raw materials, LPG cylinders, staff salaries, electricity, and profit/loss summary.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Expense</span>
        </button>
      </div>

      {/* Profit & Loss Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Today's Expense" value={`₹${todayExpenses.toLocaleString('en-IN')}`} subtitle="04 Dec 2026" icon={Wallet} color="orange" />
        <StatCard title="Monthly Expenses" value={`₹${totalExpenses.toLocaleString('en-IN')}`} subtitle={`${messExpenses.length} entries`} icon={Receipt} color="red" />
        <StatCard title="Est. Gross Revenue" value={`₹${Math.round(monthlyRevenue).toLocaleString('en-IN')}`} subtitle="Collections + accruals" icon={TrendingUp} color="blue" />
        <StatCard
          title="Profit / Loss Summary"
          value={`${netProfit >= 0 ? '+' : '-'}₹${Math.abs(netProfit).toLocaleString('en-IN')}`}
          subtitle={netProfit >= 0 ? 'Net Monthly Profit' : 'Net Monthly Deficit'}
          icon={netProfit >= 0 ? TrendingUp : TrendingDown}
          color={netProfit >= 0 ? 'emerald' : 'red'}
        />
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${
              categoryFilter === cat ? 'bg-orange-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Expense Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Expense Title</th>
                <th className="py-3 px-3">Receipt Ref</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-4 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400">No expenses logged in this category for {adminMess.name}.</td></tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-medium text-slate-700">{item.date}</td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-800 font-bold text-[10px]">{item.category}</span>
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900">
                      {item.title}
                      {item.notes && <div className="text-[10px] font-normal text-slate-400">{item.notes}</div>}
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-500">{item.receiptRef || '—'}</td>
                    <td className="py-3 px-3 font-black text-red-600">₹{item.amount.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => handleOpenEdit(item)} className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingItem ? 'Edit Expense' : 'Add Kitchen / Mess Expense'}>
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">Date</label>
              <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" />
            </div>
          </div>
          <div>
            <label className="block font-bold mb-1">Expense Title</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Fresh Vegetables Shirpur Mandi" className="w-full px-3 py-2 bg-slate-50 border rounded-xl" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold mb-1">Amount (₹)</label>
              <input type="number" min="1" required value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold" />
            </div>
            <div>
              <label className="block font-bold mb-1">Upload Receipt Ref (Optional)</label>
              <input type="text" value={receiptRef} onChange={(e) => setReceiptRef(e.target.value)} placeholder="RCPT-502" className="w-full px-3 py-2 bg-slate-50 border rounded-xl" />
            </div>
          </div>
          <div>
            <label className="block font-bold mb-1">Notes</label>
            <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Save Expense</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
