import React from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, CheckCircle2, Clock, CalendarDays, QrCode, ShieldCheck, Copy } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';

export const StudentAttendancePage: React.FC = () => {
  const { attendance, currentStudent, studentMess, qrScanLogs, addToast } = useApp();

  const totalDays = attendance.length;
  let mealsTaken = 0;
  let mealsSkipped = 0;
  let mealsOnLeave = 0;
  let mealsAbsent = 0;

  attendance.forEach((d) => {
    ['breakfast', 'lunch', 'dinner'].forEach((m) => {
      const status = d[m as 'breakfast' | 'lunch' | 'dinner'];
      if (status === 'present') mealsTaken++;
      if (status === 'skipped') mealsSkipped++;
      if (status === 'leave') mealsOnLeave++;
      if (status === 'absent') mealsAbsent++;
    });
  });

  const totalEvaluatedMeals = mealsTaken + mealsSkipped + mealsOnLeave + mealsAbsent;
  const attendancePercentage = totalEvaluatedMeals > 0 ? Math.round((mealsTaken / totalEvaluatedMeals) * 100) : 85;
  const myScanLogs = qrScanLogs.filter((q) => q.studentId === currentStudent.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'bg-emerald-500 text-white';
      case 'leave':
        return 'bg-orange-500 text-white';
      case 'absent':
        return 'bg-red-500 text-white';
      case 'skipped':
        return 'bg-amber-400 text-slate-900';
      case 'holiday':
        return 'bg-purple-500 text-white';
      default:
        return 'bg-slate-100 text-slate-400 border border-slate-200';
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Attendance & Personal QR Meal Pass
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Show your QR code at {studentMess.name} meal counter. Only your own account can display this pass.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 self-start sm:self-auto">
          {attendancePercentage}% Attendance Rate
        </span>
      </div>

      {/* MODULE 23: PERSONAL QR MEAL PASS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-lg flex flex-col sm:flex-row items-center gap-6">
          {/* Crisp SVG QR Code Visual */}
          <div className="bg-white p-3 rounded-2xl shrink-0 shadow-md">
            <svg width="120" height="120" viewBox="0 0 24 24" className="text-slate-900">
              <path fill="currentColor" d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm10-2h2v2h-2v-2zm4 0h2v2h-2v-2zm-4 4h2v3h-2v-3zm4 0h2v3h-2v-3zm-2-2h2v2h-2v-2zm-3-4h2v2h-2v-2zm-2 4h2v2h-2v-2z" />
            </svg>
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified QR Pass
            </div>
            <h3 className="text-lg font-black text-white">{currentStudent.name}</h3>
            <p className="text-xs text-slate-400">{studentMess.name} • {currentStudent.planStatus.toUpperCase()}</p>
            <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
              <code className="text-[11px] font-mono bg-slate-800 text-emerald-300 px-2.5 py-1 rounded-lg">
                {currentStudent.qrCodeToken}
              </code>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(currentStudent.qrCodeToken);
                  addToast({ type: 'info', message: 'QR token copied for counter scanner demo!' });
                }}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Copy QR Token"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Recent Counter QR Scans */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <QrCode className="w-4 h-4 text-emerald-600" /> Recent QR Counter Check-ins
            </h3>
            <span className="text-[11px] text-slate-400">Duplicate scans blocked automatically</span>
          </div>
          {myScanLogs.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">No QR counter scans recorded today yet.</p>
          ) : (
            <div className="space-y-2 text-xs">
              {myScanLogs.slice(0, 4).map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900">{log.meal} Counter</span>
                    <span className="text-slate-400 ml-2">{log.date} at {log.scannedAt}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    log.status === 'Recorded' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Scheduled Meals" value={totalDays * 3} subtitle="Breakfast, Lunch & Dinner" icon={CalendarDays} color="blue" />
        <StatCard title="Meals Taken" value={mealsTaken} subtitle="Checked in" icon={CheckCircle2} color="emerald" trend={{ value: `${attendancePercentage}%`, isPositive: true, label: 'rate' }} />
        <StatCard title="Meals Skipped" value={mealsSkipped} subtitle="Advance skip toggle" icon={Clock} color="orange" />
        <StatCard title="Approved Leave" value={`${Math.round(mealsOnLeave / 3)} Days`} subtitle="Rebate applied" icon={Calendar} color="purple" />
      </div>

      {/* 30-Day Calendar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600" /> Monthly Dining Calendar (December 2026)
          </h2>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-500"></span> Present</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-orange-500"></span> Leave</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-400"></span> Skipped</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-purple-500"></span> Holiday</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500"></span> Absent</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3">
          {attendance.map((dayItem, index) => {
            const dayNum = index + 1;
            return (
              <div key={dayItem.date} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-extrabold text-xs text-slate-900">{dayNum} Dec</span>
                </div>
                <div className="space-y-1 text-[10px]">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">B:</span>
                    <span className={`px-1.5 rounded font-bold ${getStatusColor(dayItem.breakfast)}`}>{dayItem.breakfast.substring(0, 4)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">L:</span>
                    <span className={`px-1.5 rounded font-bold ${getStatusColor(dayItem.lunch)}`}>{dayItem.lunch.substring(0, 4)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">D:</span>
                    <span className={`px-1.5 rounded font-bold ${getStatusColor(dayItem.dinner)}`}>{dayItem.dinner.substring(0, 4)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
