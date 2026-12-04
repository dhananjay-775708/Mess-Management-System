import React from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, CreditCard, Utensils, Star, Trash2, Users } from 'lucide-react';

export const SuperAdminAnalyticsPage: React.FC = () => {
  const { messes, payments, foodWasteData } = useApp();

  const avgFee = Math.round(messes.reduce((a, m) => a + m.monthlyFee, 0) / messes.length);
  const avgRating = (messes.reduce((a, m) => a + m.rating, 0) / messes.length).toFixed(1);
  const totalEnrolled = messes.reduce((a, m) => a + m.currentEnrolled, 0);
  const totalWasteKg = foodWasteData.reduce((a, f) => a + f.wasteKg, 0).toFixed(1);

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          City-Wide Analytics (6 Official Demo Messes)
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Distribution, average mess fee, active memberships, meal consumption, ratings & food waste.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200">
          <div className="flex items-center gap-2 text-emerald-600 mb-1"><CreditCard className="w-4 h-4" /><span className="text-[10px] font-bold uppercase">Average Mess Fee</span></div>
          <div className="text-2xl font-black text-emerald-600">₹{avgFee} / mo</div>
          <p className="text-xs text-slate-500 mt-1">Computed across all 6 official demo messes</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200">
          <div className="flex items-center gap-2 text-purple-600 mb-1"><Users className="w-4 h-4" /><span className="text-[10px] font-bold uppercase">Active Memberships</span></div>
          <div className="text-2xl font-black text-slate-900">{totalEnrolled} Seats</div>
          <p className="text-xs text-slate-500 mt-1">Across 6 Shirpur dining halls</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200">
          <div className="flex items-center gap-2 text-amber-600 mb-1"><Star className="w-4 h-4" /><span className="text-[10px] font-bold uppercase">Average Demo Rating</span></div>
          <div className="text-2xl font-black text-slate-900">{avgRating} ⭐</div>
          <p className="text-xs text-slate-500 mt-1">Platform-wide weekly waste: {totalWasteKg} kg</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
          <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-purple-600" /> Monthly Fee & Capacity Breakdown
          </h3>
          <div className="space-y-2.5 text-xs">
            {messes.map((m) => (
              <div key={m.id} className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">{m.name}</span>
                  <span className="text-[10px] text-slate-500">{m.area} • {m.currentEnrolled}/{m.capacity} students</span>
                </div>
                <span className="font-mono font-bold text-emerald-600 text-sm">₹{m.monthlyFee}/mo</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
          <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <Utensils className="w-4 h-4 text-orange-600" /> Meal Consumption & Waste Summary
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border flex justify-between">
              <span>Daily Meal Consumption Estimate:</span>
              <strong className="text-slate-900">{Math.round(totalEnrolled * 2.4)} plates/day</strong>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border flex justify-between">
              <span>Tracked Payment Volume (Demo):</span>
              <strong className="text-emerald-600">₹{payments.reduce((a, p) => a + p.amount, 0).toLocaleString('en-IN')}</strong>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-900">
              <Trash2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>QR Check-ins + Skip Meal toggles keep average wastage under 3.2 kg/day per mess.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
