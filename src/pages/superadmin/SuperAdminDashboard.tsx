import React from 'react';
import { useApp } from '../../context/AppContext';
import { Building, Users, Utensils, CreditCard, AlertCircle, Star, MapPin } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const SuperAdminDashboard: React.FC = () => {
  const { messes, students, complaints, payments, setSuperAdminTab } = useApp();

  const activeMesses = messes.filter((m) => m.status === 'active').length;
  const totalEnrolled = messes.reduce((acc, m) => acc + m.currentEnrolled, 0);
  const avgFee = Math.round(messes.reduce((acc, m) => acc + m.monthlyFee, 0) / messes.length);
  const avgRating = (messes.reduce((acc, m) => acc + m.rating, 0) / messes.length).toFixed(1);
  const pendingApprovals = messes.filter((m) => m.status === 'pending_approval').length;
  const totalTxnAmount = payments.reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Shirpur Smart Mess — Super Admin
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">City Command</span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Platform oversight across all {messes.length} official demo messes in Shirpur.
          </p>
        </div>

        <button
          onClick={() => setSuperAdminTab('messes')}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Building className="w-3.5 h-3.5" />
          <span>Manage {messes.length} Messes</span>
        </button>
      </div>

      {/* 9 Platform KPIs (Req #43) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatCard title="Registered Messes" value={messes.length} subtitle="6 official demo messes" icon={Building} color="purple" onClick={() => setSuperAdminTab('messes')} />
        <StatCard title="Active Messes" value={activeMesses} subtitle="Accepting students" icon={Building} color="emerald" onClick={() => setSuperAdminTab('messes')} />
        <StatCard title="Registered Students" value={totalEnrolled} subtitle={`${students.length} detailed demo records`} icon={Users} color="blue" onClick={() => setSuperAdminTab('students')} />
        <StatCard title="Active Students" value={students.filter((s) => s.planStatus === 'active').length} subtitle="Active demo profiles" icon={Users} color="emerald" />
        <StatCard title="Today's Meals" value={Math.round(totalEnrolled * 2.4)} subtitle="City meal estimate" icon={Utensils} color="orange" />
        <StatCard title="Monthly Transactions" value={`₹${totalTxnAmount.toLocaleString('en-IN')}`} subtitle="Recorded demo ledger" icon={CreditCard} color="blue" />
        <StatCard title="Pending Approvals" value={pendingApprovals} subtitle="New mess queue" icon={Building} color="orange" onClick={() => setSuperAdminTab('messes')} />
        <StatCard title="Platform Complaints" value={complaints.length} subtitle="Cross-mess tickets" icon={AlertCircle} color="red" onClick={() => setSuperAdminTab('complaints')} />
        <StatCard title="Average Rating" value={`${avgRating} ⭐`} subtitle="Demo rating average" icon={Star} color="emerald" />
      </div>

      {/* Official 6 Messes Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-purple-600" /> Official 6 Messes — Enrollment & Capacity
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            {messes.map((m) => {
              const pct = Math.round((m.currentEnrolled / m.capacity) * 100);
              return (
                <div key={m.id}>
                  <div className="flex justify-between font-bold text-slate-800 mb-1">
                    <span>{m.name} ({m.area})</span>
                    <span>{m.currentEnrolled} / {m.capacity} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full rounded-full" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Shirpur Demo Benchmarks</h3>
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs">
            <span className="text-[10px] font-bold uppercase text-emerald-700 block">Average Monthly Mess Fee (6 Messes)</span>
            <div className="text-2xl font-black text-slate-900 mt-1">₹{avgFee} / Month</div>
            <p className="text-slate-600 mt-1">Ranges from ₹2,200 (Jogeshwari Mess) to ₹2,800 (Gurukrupa Rajsthani Bhojnalay).</p>
          </div>
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs">
            <span className="text-[10px] font-bold uppercase text-purple-700 block">Data Isolation & Audit Integrity</span>
            <p className="text-slate-600 mt-1">
              Each mess operates with independent admin credentials, billing rules, student rosters, and immutable audit logs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
