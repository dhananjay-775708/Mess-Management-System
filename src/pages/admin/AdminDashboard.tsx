import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Utensils,
  Receipt,
  CreditCard,
  AlertCircle,
  Building,
  CalendarCheck,
  TrendingUp,
  Clock,
  Trash2,
  Wallet,
  Package
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const AdminDashboard: React.FC = () => {
  const {
    adminMess,
    adminMessId,
    students,
    leaveRequests,
    bills,
    complaints,
    expenses,
    inventory,
    setAdminTab,
    setPermissionDeniedModalOpen
  } = useApp();

  const messStudents = students.filter((s) => s.joinedMessId === adminMessId);
  const activeStudents = messStudents.filter((s) => s.planStatus === 'active');
  const pendingLeaves = leaveRequests.filter((l) => l.messId === adminMessId && l.status === 'pending');
  const pendingComplaints = complaints.filter((c) => c.messId === adminMessId && c.status === 'Pending');
  const messExpenses = expenses.filter((e) => e.messId === adminMessId);
  const totalExpenses = messExpenses.reduce((acc, e) => acc + e.amount, 0);
  const lowStockItems = inventory.filter((i) => i.messId === adminMessId && i.quantity <= i.minStock);

  const totalPendingFees = bills
    .filter((b) => b.messId === adminMessId && (b.status === 'pending' || b.status === 'overdue'))
    .reduce((acc, b) => acc + b.finalAmount, 0);

  const totalCollectedFees = bills
    .filter((b) => b.messId === adminMessId && b.status === 'paid')
    .reduce((acc, b) => acc + b.finalAmount, 0);

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {adminMess.name} — Admin Portal
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-800">
              Isolated Mess Workspace
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Manager: <strong className="text-slate-800">{adminMess.ownerName}</strong> • {adminMess.area} • Monthly Fee: ₹{adminMess.billingRule.monthlyFee}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setPermissionDeniedModalOpen(true)}
            className="px-3 py-2 rounded-xl text-[11px] font-bold border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            Test Isolation Guard
          </button>
          <button
            onClick={() => setAdminTab('attendance')}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-50 text-orange-700 hover:bg-orange-100 flex items-center gap-1.5"
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>QR & Attendance</span>
          </button>
          <button
            onClick={() => setAdminTab('billing-rules')}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs"
          >
            Configure Billing Rules
          </button>
        </div>
      </div>

      {/* ALL 10 REQUIRED KPI CARDS (Req #31) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatCard
          title="Total Students"
          value={adminMess.currentEnrolled}
          subtitle={`${messStudents.length} demo records`}
          icon={Users}
          color="emerald"
          onClick={() => setAdminTab('students')}
        />
        <StatCard
          title="Active Students"
          value={activeStudents.length}
          subtitle="Active memberships"
          icon={Users}
          color="blue"
          onClick={() => setAdminTab('students')}
        />
        <StatCard
          title="Today's Meals"
          value={Math.max(12, Math.round(adminMess.currentEnrolled * 0.85))}
          subtitle="Lunch bookings"
          icon={Utensils}
          color="orange"
          onClick={() => setAdminTab('attendance')}
        />
        <StatCard
          title="Pending Leaves"
          value={pendingLeaves.length}
          subtitle="Awaiting approval"
          icon={CalendarCheck}
          color="purple"
          onClick={() => setAdminTab('leave')}
        />
        <StatCard
          title="Pending Payments"
          value={`₹${totalPendingFees.toLocaleString('en-IN')}`}
          subtitle="Due invoices"
          icon={CreditCard}
          color="red"
          onClick={() => setAdminTab('billing')}
        />
        <StatCard
          title="Monthly Collection"
          value={`₹${totalCollectedFees.toLocaleString('en-IN')}`}
          subtitle="Verified receipts"
          icon={Receipt}
          color="emerald"
          onClick={() => setAdminTab('payments')}
        />
        <StatCard
          title="Monthly Expenses"
          value={`₹${totalExpenses.toLocaleString('en-IN')}`}
          subtitle="Kitchen & payroll"
          icon={Wallet}
          color="orange"
          onClick={() => setAdminTab('expenses')}
        />
        <StatCard
          title="Available Seats"
          value={adminMess.availableSeats}
          subtitle={`Capacity: ${adminMess.capacity}`}
          icon={Building}
          color="purple"
          onClick={() => setAdminTab('profile')}
        />
        <StatCard
          title="Complaints"
          value={pendingComplaints.length}
          subtitle="Open tickets"
          icon={AlertCircle}
          color={pendingComplaints.length > 0 ? 'red' : 'emerald'}
          onClick={() => setAdminTab('complaints')}
        />
        <StatCard
          title="Inventory Alerts"
          value={lowStockItems.length}
          subtitle="Low stock items"
          icon={Package}
          color={lowStockItems.length > 0 ? 'red' : 'emerald'}
          onClick={() => setAdminTab('inventory')}
        />
      </div>

      {/* Charts: Revenue, Expenses & Meal Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" /> Revenue vs Expenses ({adminMess.name})
              </h2>
              <p className="text-xs text-slate-500">6-month financial comparison</p>
            </div>
            <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              Fee Rule: ₹{adminMess.billingRule.monthlyFee}/mo
            </span>
          </div>

          <div className="h-56 w-full pt-4">
            <div className="h-full flex items-end justify-between gap-2 sm:gap-4 px-2">
              {[
                { month: 'Jul', rev: '64%', exp: '42%' },
                { month: 'Aug', rev: '72%', exp: '48%' },
                { month: 'Sep', rev: '79%', exp: '51%' },
                { month: 'Oct', rev: '85%', exp: '54%' },
                { month: 'Nov', rev: '91%', exp: '56%' },
                { month: 'Dec', rev: '94%', exp: '58%' },
              ].map((bar) => (
                <div key={bar.month} className="flex-1 flex flex-col items-center h-full justify-end">
                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    <div style={{ height: bar.rev }} className="w-4 sm:w-6 bg-emerald-600 rounded-t-md" title="Revenue" />
                    <div style={{ height: bar.exp }} className="w-4 sm:w-6 bg-orange-400 rounded-t-md" title="Expenses" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 mt-2">{bar.month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-600"></span> Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-orange-400"></span> Expenses</span>
            </div>
            <button onClick={() => setAdminTab('expenses')} className="text-orange-600 font-bold hover:underline">
              Open Expense P&L →
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-5">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Meal Attendance & Waste</h3>
            <p className="text-xs text-slate-500">Real-time dining distribution</p>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-semibold mb-1"><span>Breakfast</span><span>88%</span></div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full"><div className="bg-emerald-500 h-full rounded-full" style={{ width: '88%' }} /></div>
            </div>
            <div>
              <div className="flex justify-between font-semibold mb-1"><span>Lunch</span><span>86%</span></div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full"><div className="bg-emerald-600 h-full rounded-full" style={{ width: '86%' }} /></div>
            </div>
            <div>
              <div className="flex justify-between font-semibold mb-1"><span>Dinner</span><span>92%</span></div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full"><div className="bg-orange-500 h-full rounded-full" style={{ width: '92%' }} /></div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/70 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900 mb-1">
              <Trash2 className="w-4 h-4 text-emerald-600" />
              <span>Waste Optimization</span>
            </div>
            <p className="text-emerald-800 text-[11px]">
              Advance skip-meal alerts helped save ~3.4 kg food today.
            </p>
          </div>

          <button
            onClick={() => setAdminTab('food-waste')}
            className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200"
          >
            View Food Waste Analytics
          </button>
        </div>
      </div>

      {/* Pending Leaves & Quick Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-orange-600" /> Pending Leaves ({adminMess.name})
            </h3>
            <button onClick={() => setAdminTab('leave')} className="text-xs font-bold text-orange-600">Review All</button>
          </div>
          {pendingLeaves.length === 0 ? (
            <p className="text-xs text-slate-400">No pending leave requests for {adminMess.name}.</p>
          ) : (
            <div className="space-y-2.5">
              {pendingLeaves.map((l) => (
                <div key={l.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">{l.studentName}</span>
                    <span className="text-slate-500">{l.fromDate} → {l.toDate} ({l.daysCount} days)</span>
                  </div>
                  <button onClick={() => setAdminTab('leave')} className="px-3 py-1 bg-orange-600 text-white rounded-lg font-bold text-[11px]">
                    Review
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" /> Low Stock & Operational Alerts
            </h3>
            <button onClick={() => setAdminTab('inventory')} className="text-xs font-bold text-emerald-600">Inventory</button>
          </div>
          {lowStockItems.length === 0 ? (
            <p className="text-xs text-slate-500">All kitchen inventory levels look healthy for {adminMess.name}.</p>
          ) : (
            <div className="space-y-2.5">
              {lowStockItems.map((item) => (
                <div key={item.id} className="p-3 rounded-xl bg-red-50/70 border border-red-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-red-900 block">{item.name}</span>
                    <span className="text-red-700 text-[11px]">Only {item.quantity} {item.unit} left (Min: {item.minStock} {item.unit})</span>
                  </div>
                  <button onClick={() => setAdminTab('inventory')} className="px-3 py-1 bg-red-600 text-white rounded-lg font-bold text-[11px]">
                    Restock
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
