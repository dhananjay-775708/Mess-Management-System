import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Check, QrCode, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const AdminAttendancePage: React.FC = () => {
  const {
    students,
    adminMess,
    adminMessId,
    markStudentAttendanceToday,
    scanStudentQR,
    qrScanLogs,
    addToast
  } = useApp();

  const [selectedDate, setSelectedDate] = useState('2026-12-04');
  const [selectedMeal, setSelectedMeal] = useState<'Breakfast' | 'Lunch' | 'Dinner'>('Lunch');
  const [qrInput, setQrInput] = useState('');
  const [scanResult, setScanResult] = useState<{ ok: boolean; message: string } | null>(null);

  const messStudents = students.filter((s) => s.joinedMessId === adminMessId);
  const messScanLogs = qrScanLogs.filter((q) => q.messId === adminMessId);

  const [statusMatrix, setStatusMatrix] = useState<Record<string, { breakfast: string; lunch: string; dinner: string }>>({});

  const toggleStatus = (studentId: string, meal: 'breakfast' | 'lunch' | 'dinner') => {
    const current = statusMatrix[studentId]?.[meal] || 'present';
    const next = current === 'present' ? 'absent' : current === 'absent' ? 'leave' : 'present';
    setStatusMatrix((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], [meal]: next },
    }));
    markStudentAttendanceToday(studentId, meal, next as any);
  };

  const handleMarkAllPresent = () => {
    const updated = { ...statusMatrix };
    const mealKey = selectedMeal.toLowerCase() as 'breakfast' | 'lunch' | 'dinner';
    messStudents.forEach((s) => {
      if (!updated[s.id]) updated[s.id] = { breakfast: 'present', lunch: 'present', dinner: 'present' };
      updated[s.id][mealKey] = 'present';
    });
    setStatusMatrix(updated);
    addToast({ type: 'success', message: `Marked all ${adminMess.name} students PRESENT for ${selectedMeal}.` });
  };

  const handleQRScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qrInput.trim()) return;
    const res = scanStudentQR(qrInput, selectedMeal);
    setScanResult({ ok: res.ok, message: res.message });
  };

  const mealKey = selectedMeal.toLowerCase() as 'breakfast' | 'lunch' | 'dinner';

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            QR Scanner & Meal Attendance • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Verify student QR meal passes at the counter with automatic duplicate-scan prevention.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold" />
          <button onClick={handleMarkAllPresent} className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            <span>Mark All Present</span>
          </button>
        </div>
      </div>

      {/* MODULE 23: QR MEAL COUNTER SCANNER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold flex items-center gap-2">
              <QrCode className="w-5 h-5 text-emerald-400" /> Counter QR Scanner
            </h2>
            <div className="flex gap-1 bg-slate-800 p-1 rounded-xl">
              {(['Breakfast', 'Lunch', 'Dinner'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMeal(m)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    selectedMeal === m ? 'bg-emerald-600 text-white' : 'text-slate-400'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleQRScan} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Scan QR Token or Select Enrolled Student (Demo Scanner)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  placeholder="Enter QR token (e.g. SSM-QR-STUD101-UJWAL)..."
                  className="flex-1 px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white font-mono text-xs"
                />
                <button type="submit" className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl">
                  Scan QR
                </button>
              </div>
            </div>

            {messStudents.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[10px] text-slate-400 w-full">Quick-fill enrolled student QR:</span>
                {messStudents.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setQrInput(s.qrCodeToken)}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-emerald-300 font-mono"
                  >
                    {s.name.split(' ')[0]} ({s.qrCodeToken})
                  </button>
                ))}
              </div>
            )}
          </form>

          {scanResult && (
            <div className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
              scanResult.ok ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300' : 'bg-amber-950/80 border-amber-500/40 text-amber-300'
            }`}>
              {scanResult.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <ShieldAlert className="w-4 h-4 shrink-0" />}
              <span className="font-bold">{scanResult.message}</span>
            </div>
          )}
        </div>

        {/* Live Scan Verification Log */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Counter QR Verification Log ({messScanLogs.length})</h3>
          {messScanLogs.length === 0 ? (
            <p className="text-xs text-slate-400">No QR scans logged yet for {adminMess.name}.</p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto text-xs">
              {messScanLogs.map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900">{log.studentName}</div>
                    <div className="text-[11px] text-slate-500">{log.meal} • {log.scannedAt}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    log.status === 'Recorded'
                      ? 'bg-emerald-100 text-emerald-800'
                      : log.status === 'Duplicate Prevented'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Attendance Roster Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Manual Attendance Roster • {selectedMeal}</h2>
          <span className="text-xs text-slate-400">{messStudents.length} students in {adminMess.name}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">Student ID</th>
                <th className="py-3 px-3 text-center">Breakfast</th>
                <th className="py-3 px-3 text-center">Lunch</th>
                <th className="py-3 px-3 text-center">Dinner</th>
                <th className="py-3 px-4 text-right">Quick Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messStudents.map((stud) => {
                const s = statusMatrix[stud.id] || { breakfast: 'present', lunch: 'present', dinner: 'present' };
                const getPill = (val: string) =>
                  val === 'present' ? 'bg-emerald-100 text-emerald-800' : val === 'leave' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800';
                return (
                  <tr key={stud.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-900">{stud.name}</td>
                    <td className="py-3 px-3 font-mono text-slate-600">{stud.studentIdCard}</td>
                    <td className="py-3 px-3 text-center">
                      <button onClick={() => toggleStatus(stud.id, 'breakfast')} className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${getPill(s.breakfast)}`}>{s.breakfast}</button>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <button onClick={() => toggleStatus(stud.id, 'lunch')} className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${getPill(s.lunch)}`}>{s.lunch}</button>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <button onClick={() => toggleStatus(stud.id, 'dinner')} className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${getPill(s.dinner)}`}>{s.dinner}</button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => toggleStatus(stud.id, mealKey)} className="text-xs font-semibold text-orange-600 hover:underline">
                        Toggle {selectedMeal}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
