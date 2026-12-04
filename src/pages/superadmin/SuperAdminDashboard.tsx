import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Shield,
  Building,
  Users,
  Utensils,
  CreditCard,
  AlertCircle,
  Star,
  MapPin,
  TrendingUp,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const SuperAdminDashboard: React.FC = () => {
  const { messes, students, complaints, setSuperAdminTab } = useApp();

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Shirpur City Administration Console
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">
              City Level
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Ecosystem overview across 42 registered messes and 3,850 college students in Shirpur.
          </p>
        </div>

        <button
          onClick={() => setSuperAdminTab('messes')}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
        >
          <Building className="w-3.5 h-3.5" />
          <span>Manage All Messes</span>
        </button>
      </div>

      {/* CITY-LEVEL KPIS (Requirement #34) */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        <StatCard
          title="Registered Messes"
          value="42"
          subtitle="Across 5 city zones"
          icon={Building}
          color="purple"
          onClick={() => setSuperAdminTab('messes')}
        />

        <StatCard
          title="Active Students"
          value="3,850"
          subtitle="RCPIT & SES campuses"
          icon={Users}
          color="emerald"
          onClick={() => setSuperAdminTab('students')}
        />

        <StatCard
          title="Today's Total Meals"
          value="9,240"
          subtitle="Breakfast, lunch, dinner"
          icon={Utensils}
          color="orange"
        />

        <StatCard
          title="Monthly Volume"
          value="₹12.4 Lakh"
          subtitle="Zero cash leakage"
          icon={CreditCard}
          color="blue"
        />

        <StatCard
          title="City Complaints"
          value="27"
          subtitle="Cross-mess tickets"
          icon={AlertCircle}
          color="red"
          onClick={() => setSuperAdminTab('complaints')}
        />

        <StatCard
          title="Avg Mess Rating"
          value="4.1 ⭐"
          subtitle="City food quality index"
          icon={Star}
          color="emerald"
        />
      </div>

      {/* CHARTS: AREA DISTRIBUTION & STUDENT GROWTH (Req #34 & #38) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Area Distribution */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-600" /> Area-Wise Mess Distribution in Shirpur
              </h2>
              <p className="text-xs text-slate-500">Student hostel density vs mess concentration</p>
            </div>
            <span className="text-xs font-mono font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">
              42 Total
            </span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Near R.C. Patel Campus (RCPIT)</span>
                <span>18 Messes (43%)</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-purple-600 h-full rounded-full" style={{ width: '43%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Karvand Naka & Chowk</span>
                <span>10 Messes (24%)</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full rounded-full" style={{ width: '24%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Subhash Nagar & Shivaji Chowk</span>
                <span>6 Messes (14%)</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full" style={{ width: '14%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Nimzari Naka (Girls Hostel Hub)</span>
                <span>5 Messes (12%)</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-orange-500 h-full rounded-full" style={{ width: '12%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Station Road / Old Bus Stand</span>
                <span>3 Messes (7%)</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-slate-500 h-full rounded-full" style={{ width: '7%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* City Fee Benchmark & Platform Insights */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Shirpur Market Insights</h3>
            <p className="text-xs text-slate-500">Economic benchmarks across messes</p>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200/70 text-xs">
              <span className="text-[10px] uppercase font-bold text-purple-700 block tracking-wider">
                Most Popular Student Hub
              </span>
              <div className="text-base font-black text-slate-900 mt-0.5">Near R.C. Patel Campus</div>
              <p className="text-slate-600 mt-1 text-[11px]">
                Accounts for 43% of total student dining volume and fastest admissions fill rate.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/70 text-xs">
              <span className="text-[10px] uppercase font-bold text-emerald-700 block tracking-wider">
                Average Monthly Mess Fee
              </span>
              <div className="text-base font-black text-slate-900 mt-0.5">₹2,650 / Month</div>
              <p className="text-slate-600 mt-1 text-[11px]">
                Ranges from ₹2,200 (Annapurna Homestyle) to ₹2,800 (Shivneri Executive AC).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/70 text-xs">
              <span className="text-[10px] uppercase font-bold text-blue-700 block tracking-wider">
                Platform Payment Health
              </span>
              <div className="text-base font-black text-slate-900 mt-0.5">96.4% On-Time Clearance</div>
              <p className="text-slate-600 mt-1 text-[11px]">
                UPI automated billing reminders reduced delayed payments by 38% this semester.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
