import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  TrendingUp,
  MapPin,
  Utensils,
  CreditCard,
  Building,
  Sparkles,
  Users
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const SuperAdminAnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Shirpur City Food-Tech Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Aggregated metrics on dining consumption, pricing benchmarks, and mess performance across Shirpur.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
          Fall Semester 2026 Audit
        </span>
      </div>

      {/* BENCHMARK INSIGHT CARDS (Requirement #38) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center gap-2 text-purple-600 mb-1">
            <MapPin className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Most Popular Zone</span>
          </div>
          <div className="text-xl font-black text-slate-900">Near R.C. Patel Campus</div>
          <p className="text-xs text-slate-500 mt-1">1,650 active students • 18 verified dining halls</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center gap-2 text-emerald-600 mb-1">
            <CreditCard className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Average Monthly Mess Fee</span>
          </div>
          <div className="text-xl font-black text-emerald-600">₹2,650 / month</div>
          <p className="text-xs text-slate-500 mt-1">Benchmark across pure veg & non-veg messes in Shirpur</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <Utensils className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Daily Meal Volume</span>
          </div>
          <div className="text-xl font-black text-slate-900">9,240 Meals / Day</div>
          <p className="text-xs text-slate-500 mt-1">Peak lunch serving rush between 12:00 PM and 1:30 PM</p>
        </div>
      </div>

      {/* AREA COMPARISON AND MONTHLY VOLUME CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Fee Benchmarking by Zone */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="font-bold text-base text-slate-900">Average Fee Benchmark by Shirpur Area</h3>
            <p className="text-xs text-slate-500">Comparing living cost indices for students</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-bold text-slate-800">Near R.C. Patel (RCPIT)</span>
              <span className="font-mono font-bold text-emerald-600 text-sm">₹2,400 - ₹2,500</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-bold text-slate-800">Karvand Naka Chowk</span>
              <span className="font-mono font-bold text-emerald-600 text-sm">₹2,600 (AC Halls)</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-bold text-slate-800">Subhash Nagar</span>
              <span className="font-mono font-bold text-emerald-600 text-sm">₹2,200 (Budget)</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-bold text-slate-800">Nimzari Naka (Executive)</span>
              <span className="font-mono font-bold text-emerald-600 text-sm">₹2,800 (Premium)</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-bold text-slate-800">Station Road</span>
              <span className="font-mono font-bold text-emerald-600 text-sm">₹2,500</span>
            </div>
          </div>
        </div>

        {/* Platform Payment Growth */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="font-bold text-base text-slate-900">City Transaction Growth (₹ in Lakhs)</h3>
            <p className="text-xs text-slate-500">UPI digital adoption vs manual cash collections</p>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 px-2 pt-4">
            {[
              { m: 'Jun', vol: 6.2, h: '50%' },
              { m: 'Jul', vol: 8.4, h: '68%' },
              { m: 'Aug', vol: 9.8, h: '79%' },
              { m: 'Sep', vol: 11.2, h: '90%' },
              { m: 'Oct', vol: 12.4, h: '100%' },
            ].map((col) => (
              <div key={col.m} className="flex-1 flex flex-col items-center h-full justify-end">
                <span className="text-[10px] font-bold text-slate-600 mb-1">₹{col.vol}L</span>
                <div
                  style={{ height: col.h }}
                  className="w-full max-w-[42px] bg-gradient-to-t from-purple-600 to-indigo-400 rounded-t-lg shadow-xs"
                />
                <span className="text-xs font-bold text-slate-700 mt-2">{col.m}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 text-[11px] text-slate-500 text-center">
            Zero transaction fees for student UPI transfers through Shirpur Smart Mess.
          </div>
        </div>

      </div>

    </div>
  );
};
