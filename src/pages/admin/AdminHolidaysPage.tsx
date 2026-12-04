import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { CalendarOff, Plus, Bell, Info } from 'lucide-react';
import { HolidayItem } from '../../types';

export const AdminHolidaysPage: React.FC = () => {
  const { adminMess, adminMessId, holidays, addHoliday } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<HolidayItem['type']>('Festival');
  const [startDate, setStartDate] = useState('2026-12-31');
  const [endDate, setEndDate] = useState('2026-12-31');
  const [mealsCancelled, setMealsCancelled] = useState<('Breakfast' | 'Lunch' | 'Dinner')[]>(['Dinner']);
  const [billingImpact, setBillingImpact] = useState<HolidayItem['billingImpact']>('No Rebate');
  const [description, setDescription] = useState('');

  const messHolidays = holidays.filter((h) => h.messId === adminMessId);

  const toggleMeal = (meal: 'Breakfast' | 'Lunch' | 'Dinner') => {
    setMealsCancelled((prev) => (prev.includes(meal) ? prev.filter((m) => m !== meal) : [...prev, meal]));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addHoliday({
      title,
      type,
      startDate,
      endDate,
      mealsCancelled,
      billingImpact,
      description,
      noticeSent: true,
    });
    setModalOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Holiday & Closure Management • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Schedule weekly holidays, festival breaks, or meal cancellations and broadcast notifications to students.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Publish Holiday Notice</span>
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-start gap-3 text-xs text-blue-900">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <span>
          Holiday billing adjustments strictly follow <strong>{adminMess.name}'s</strong> configured billing policy (No Rebate, Pro-rata Rebate, or Per-Meal Credit).
        </span>
      </div>

      <div className="space-y-4">
        {messHolidays.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl border text-center text-xs text-slate-500">
            No upcoming holidays scheduled for {adminMess.name}.
          </div>
        ) : (
          messHolidays.map((h) => (
            <div key={h.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold text-[10px] uppercase">{h.type}</span>
                  <span className="text-xs font-mono font-bold text-slate-600">{h.startDate} {h.endDate !== h.startDate ? `→ ${h.endDate}` : ''}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{h.title}</h3>
                <p className="text-xs text-slate-600">{h.description}</p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 font-semibold">Cancelled: {h.mealsCancelled.join(', ')}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">Billing Policy: {h.billingImpact}</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full self-start sm:self-center">
                <Bell className="w-3.5 h-3.5" /> Students Notified
              </span>
            </div>
          ))
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Schedule Holiday / Closure">
        <form onSubmit={handleAdd} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Holiday Title</label><input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. New Year Break" className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div>
              <label className="block font-bold mb-1">Holiday Type</label>
              <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
                <option value="Weekly">Weekly Holiday</option>
                <option value="Festival">Festival Holiday</option>
                <option value="Special">Special Holiday</option>
                <option value="Temporary Closure">Temporary Closure</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-bold mb-1">Start Date</label><input type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">End Date</label><input type="date" required value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          </div>
          <div>
            <label className="block font-bold mb-1.5">Meals Cancelled</label>
            <div className="flex gap-2">
              {(['Breakfast', 'Lunch', 'Dinner'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => toggleMeal(m)}
                  className={`px-3 py-1.5 rounded-lg border font-bold ${mealsCancelled.includes(m) ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 text-slate-700'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block font-bold mb-1">Billing Policy Impact</label>
            <select value={billingImpact} onChange={(e) => setBillingImpact(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
              <option value="No Rebate">No Rebate (Per Standard Policy)</option>
              <option value="Pro-rata Rebate">Pro-rata Daily Rebate</option>
              <option value="Per-Meal Credit">Per-Meal Credit Applied</option>
            </select>
          </div>
          <div><label className="block font-bold mb-1">Notice Message to Students</label><textarea rows={2} required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Publish & Notify Students</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
