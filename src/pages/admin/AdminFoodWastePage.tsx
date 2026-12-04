import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Trash2,
  TrendingDown,
  Sparkles,
  Leaf,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Receipt
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const AdminFoodWastePage: React.FC = () => {
  const { currentMess, foodWasteData } = useApp();

  const latest = foodWasteData[foodWasteData.length - 1];
  const totalWastedKg = foodWasteData.reduce((acc, d) => acc + d.wasteKg, 0);
  const totalLossINR = foodWasteData.reduce((acc, d) => acc + d.estimatedLossINR, 0);

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Food Waste & Preparation Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Optimize kitchen batch sizes by matching daily prep with student skip-meal notifications.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1.5 self-start sm:self-auto">
          <Leaf className="w-3.5 h-3.5 text-emerald-600" />
          <span>Eco-Friendly Mess</span>
        </span>
      </div>

      {/* TOP KPI CARDS (Req #28) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today Meals Prepared"
          value={latest.preparedMeals}
          subtitle="Morning & Noon batches"
          icon={Clock}
          color="blue"
        />

        <StatCard
          title="Meals Consumed"
          value={latest.consumedMeals}
          subtitle="Dined at mess hall"
          icon={CheckCircle2}
          color="emerald"
        />

        <StatCard
          title="Skip Meal Notices"
          value={latest.skippedMeals}
          subtitle="Kitchen warned in advance"
          icon={TrendingDown}
          color="purple"
        />

        <StatCard
          title="Estimated Waste (Today)"
          value={`${latest.wasteKg} kg`}
          subtitle={`₹${latest.estimatedLossINR} raw material loss`}
          icon={Trash2}
          color="red"
        />
      </div>

      {/* CORE INSIGHT CARD (Requirement #28) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-200">
              Kitchen Intelligence Insight
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white mt-0.5">
              Food wastage decreased by 12% compared to last month.
            </h3>
            <p className="text-xs text-emerald-100 mt-1 max-w-2xl leading-relaxed">
              Because 9 students marked "Skip Meal" on their app before 10:00 AM, the kitchen reduced dal and rice boiling portions, preventing ~4 kg excess food loss.
            </p>
          </div>
        </div>
      </div>

      {/* DAILY WASTE TRENDS CHART (Req #28) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-emerald-600" /> Daily Food Wastage Trend (Kilograms)
            </h2>
            <p className="text-xs text-slate-500">Tracked over the past 7 days</p>
          </div>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
            Weekly Waste: {totalWastedKg.toFixed(1)} kg total (₹{totalLossINR} value)
          </span>
        </div>

        {/* Bar chart */}
        <div className="h-56 w-full pt-4">
          <div className="h-full flex items-end justify-between gap-3 sm:gap-6 px-4">
            {foodWasteData.map((d) => {
              const heightPercent = Math.min(100, Math.round((d.wasteKg / 6) * 100));

              return (
                <div key={d.date} className="flex-1 flex flex-col items-center h-full justify-end group">
                  <span className="text-[10px] font-bold text-slate-600 mb-1">
                    {d.wasteKg} kg
                  </span>
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full max-w-[42px] rounded-t-lg transition-all shadow-xs ${
                      d.wasteKg > 4
                        ? 'bg-gradient-to-t from-red-500 to-orange-400'
                        : 'bg-gradient-to-t from-emerald-600 to-teal-400'
                    }`}
                  />
                  <span className="text-[11px] font-bold text-slate-600 mt-2">{d.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Target threshold: Below 3.0 kg per day</span>
          <span className="text-emerald-600 font-bold">Optimal on 06 Oct (1.9 kg)</span>
        </div>
      </div>

    </div>
  );
};
