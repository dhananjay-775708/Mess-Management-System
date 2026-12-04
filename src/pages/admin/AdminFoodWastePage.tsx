import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trash2, TrendingDown, Sparkles, Leaf, Clock, CheckCircle2 } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const AdminFoodWastePage: React.FC = () => {
  const { adminMess, foodWasteData } = useApp();

  const latest = foodWasteData[foodWasteData.length - 1];
  const totalWastedKg = foodWasteData.reduce((acc, d) => acc + d.wasteKg, 0);
  const totalLossINR = foodWasteData.reduce((acc, d) => acc + d.estimatedLossINR, 0);

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Food Waste Analytics • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track meals prepared, served, unused, and daily/weekly wastage trends.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1.5 self-start sm:self-auto">
          <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Smart Kitchen Savings
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Meals Prepared" value={latest.preparedMeals} subtitle="Daily batch" icon={Clock} color="blue" />
        <StatCard title="Meals Served" value={latest.consumedMeals} subtitle="Checked in" icon={CheckCircle2} color="emerald" />
        <StatCard title="Unused / Skipped" value={latest.skippedMeals} subtitle="Skip alerts received" icon={TrendingDown} color="purple" />
        <StatCard title="Estimated Wastage" value={`${latest.wasteKg} kg`} subtitle={`₹${latest.estimatedLossINR} value`} icon={Trash2} color="red" />
      </div>

      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-md flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <span className="text-xs font-mono font-bold uppercase text-emerald-200">Waste Reduction Insight</span>
          <h3 className="text-lg font-black mt-0.5">Food wastage decreased by 12% compared to last month.</h3>
          <p className="text-xs text-emerald-100 mt-1">
            Advance "Skip Meal" toggles and Meal Pre-bookings allow {adminMess.name} cooks to calibrate rice, dal, and chapati dough accurately.
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">Daily Wastage Trend (kg)</h2>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
            Weekly Total: {totalWastedKg.toFixed(1)} kg (₹{totalLossINR})
          </span>
        </div>

        <div className="h-56 w-full pt-4">
          <div className="h-full flex items-end justify-between gap-3 sm:gap-6 px-4">
            {foodWasteData.map((d) => {
              const heightPercent = Math.min(100, Math.round((d.wasteKg / 6) * 100));
              return (
                <div key={d.date} className="flex-1 flex flex-col items-center h-full justify-end">
                  <span className="text-[10px] font-bold text-slate-600 mb-1">{d.wasteKg}kg</span>
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full max-w-[42px] rounded-t-lg ${
                      d.wasteKg > 4 ? 'bg-red-500' : 'bg-emerald-600'
                    }`}
                  />
                  <span className="text-[11px] font-bold text-slate-600 mt-2">{d.date}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
