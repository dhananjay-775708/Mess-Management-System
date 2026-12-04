import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Utensils,
  Receipt,
  CalendarCheck,
  Calendar,
  AlertCircle,
  Clock,
  AlertTriangle,
  Building,
  Star,
  ChevronRight,
  Check,
  X,
  CreditCard,
  Compass,
  QrCode,
  Repeat
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const StudentDashboard: React.FC = () => {
  const {
    currentStudent,
    studentMess,
    bills,
    leaveRequests,
    subscriptions,
    holidays,
    setStudentTab,
    todayMealStatus,
    toggleMealSkip,
    setActiveBillForPayment,
    setPaymentModalOpen,
    setSelectedMessId,
    setPublicPage,
    setCurrentRole
  } = useApp();

  const todayStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const currentPendingBill = bills.find(
    (b) => b.studentId === currentStudent.id && b.status === 'pending'
  );

  const approvedLeaves = leaveRequests.filter(
    (l) => l.studentId === currentStudent.id && l.status === 'approved'
  );
  const totalApprovedDays = approvedLeaves.reduce((acc, l) => acc + l.daysCount, 0);

  const activeSub = subscriptions.find((s) => s.studentId === currentStudent.id);
  const messHolidays = holidays.filter((h) => h.messId === studentMess.id);

  const handlePayNow = () => {
    if (currentPendingBill) {
      setActiveBillForPayment(currentPendingBill);
      setPaymentModalOpen(true);
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Top Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Welcome, {currentStudent.name.split(' ')[0]} 👋
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
              {activeSub?.status || 'Active'} Membership
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {todayStr} • {currentStudent.college.split(',')[0]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStudentTab('attendance')}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5"
          >
            <QrCode className="w-3.5 h-3.5 text-emerald-400" />
            <span>Show QR Pass</span>
          </button>
          <button
            onClick={() => setStudentTab('menu')}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Today's Menu</span>
          </button>
        </div>
      </div>

      {/* Upcoming Payment Banner */}
      {currentPendingBill && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">
                Upcoming Payment: ₹{currentPendingBill.finalAmount} due on {currentPendingBill.dueDate}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Invoice <span className="font-mono font-semibold">{currentPendingBill.invoiceNumber}</span> ({currentPendingBill.month}) • Includes{' '}
                <span className="text-emerald-700 font-bold">-₹{currentPendingBill.leaveDeduction} leave deduction</span>.
              </p>
            </div>
          </div>

          <button
            onClick={handlePayNow}
            className="w-full sm:w-auto px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-xl shadow-xs shrink-0 flex items-center justify-center gap-1.5"
          >
            <CreditCard className="w-4 h-4" />
            <span>Pay ₹{currentPendingBill.finalAmount} Now</span>
          </button>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatCard
          title="Current Mess"
          value={studentMess.name.split(' ')[0]}
          subtitle={studentMess.name}
          icon={Building}
          color="emerald"
          onClick={() => {
            setSelectedMessId(studentMess.id);
            setCurrentRole('public');
            setPublicPage('mess-details');
          }}
        />
        <StatCard
          title="Monthly Fee"
          value={`₹${studentMess.billingRule.monthlyFee}`}
          subtitle="Configured Base Fee"
          icon={Receipt}
          color="orange"
        />
        <StatCard
          title="Pending Amount"
          value={`₹${currentStudent.amountDue}`}
          subtitle={currentStudent.amountDue > 0 ? 'Payment due' : 'All Dues Paid ✓'}
          icon={CreditCard}
          color={currentStudent.amountDue > 0 ? 'red' : 'emerald'}
          onClick={() => setStudentTab('billing')}
        />
        <StatCard
          title="Approved Leave"
          value={`${totalApprovedDays} Days`}
          subtitle="Rebate applied"
          icon={CalendarCheck}
          color="purple"
          onClick={() => setStudentTab('leave')}
        />
        <StatCard
          title="Attendance"
          value="88%"
          subtitle={`${currentStudent.mealsTakenThisMonth} meals taken`}
          icon={Utensils}
          color="blue"
          onClick={() => setStudentTab('attendance')}
        />
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Today's Menu */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Utensils className="w-4 h-4 text-emerald-600" /> Today's Menu at {studentMess.name}
              </h2>
              <p className="text-xs text-slate-500">Toggle Taking / Skip Meal or pre-book tomorrow's meal</p>
            </div>
            <button
              onClick={() => setStudentTab('menu')}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
              <span>Full Menu & Pre-Book</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['breakfast', 'lunch', 'dinner'] as const).map((slot) => (
              <div
                key={slot}
                className={`p-4 rounded-xl border transition-all ${
                  todayMealStatus[slot] ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 bg-slate-50 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-extrabold text-xs text-slate-900 uppercase">{slot}</span>
                  <span className="text-[10px] text-slate-400">{studentMess.timings[slot]}</span>
                </div>
                <ul className="text-xs text-slate-700 space-y-1 mb-3">
                  {studentMess.todayMenu[slot].slice(0, 4).map((it, i) => (
                    <li key={i} className="line-clamp-1">• {it}</li>
                  ))}
                </ul>
                <button
                  onClick={() => toggleMealSkip(slot)}
                  className={`w-full py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    todayMealStatus[slot]
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {todayMealStatus[slot] ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  <span>{todayMealStatus[slot] ? 'Taking Meal' : 'Skipped Meal'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Subscription & Mess</span>
                <h3 className="font-bold text-base text-slate-900 mt-0.5">{studentMess.name}</h3>
                <p className="text-xs text-slate-500">{studentMess.area}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{studentMess.rating}</span>
              </div>
            </div>
            {activeSub && (
              <div className="mt-3 pt-3 border-t border-slate-100 text-xs flex items-center justify-between">
                <span className="text-slate-500">Valid till {activeSub.endDate}</span>
                <span className="font-bold text-emerald-600">{activeSub.status}</span>
              </div>
            )}
            <button
              onClick={() => setStudentTab('subscription')}
              className="mt-3 w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center justify-center gap-1.5"
            >
              <Repeat className="w-3.5 h-3.5 text-emerald-600" />
              <span>Manage Subscription / Checkout</span>
            </button>
          </div>

          {/* All 6 Required Quick Actions */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => { setCurrentRole('public'); setPublicPage('explore'); }}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 font-semibold text-slate-700 flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-emerald-600" />
                <span>Explore Mess</span>
              </button>
              <button
                onClick={() => setStudentTab('menu')}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 font-semibold text-slate-700 flex items-center gap-2"
              >
                <Utensils className="w-4 h-4 text-orange-600" />
                <span>View Menu</span>
              </button>
              <button
                onClick={() => setStudentTab('leave')}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 font-semibold text-slate-700 flex items-center gap-2"
              >
                <CalendarCheck className="w-4 h-4 text-purple-600" />
                <span>Apply Leave</span>
              </button>
              <button
                onClick={() => setStudentTab('billing')}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 font-semibold text-slate-700 flex items-center gap-2"
              >
                <Receipt className="w-4 h-4 text-emerald-600" />
                <span>Pay Fees</span>
              </button>
              <button
                onClick={() => setStudentTab('attendance')}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 font-semibold text-slate-700 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Attendance</span>
              </button>
              <button
                onClick={() => setStudentTab('complaints')}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 font-semibold text-slate-700 flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 text-red-600" />
                <span>Complaints</span>
              </button>
            </div>
          </div>

          {/* Upcoming Holiday Notice */}
          {messHolidays.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1.5">
                <Clock className="w-4 h-4 text-orange-600" />
                <span>Upcoming Holiday Notice</span>
              </div>
              <div className="p-2.5 rounded-xl bg-orange-50/70 border border-orange-200">
                <div className="font-bold text-orange-950">{messHolidays[0].title}</div>
                <div className="text-[11px] text-orange-800 mt-0.5">
                  {messHolidays[0].startDate} • Cancelled: {messHolidays[0].mealsCancelled.join(', ')}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
