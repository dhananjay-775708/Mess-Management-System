import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { CalendarClock, Plus, AlertTriangle, CheckCircle2, XCircle, Clock, Info, Ban } from 'lucide-react';

export const StudentLeavePage: React.FC = () => {
  const {
    currentStudent,
    studentMess,
    leaveRequests,
    applyLeave,
    cancelLeaveRequest
  } = useApp();

  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [fromDate, setFromDate] = useState('2026-12-22');
  const [toDate, setToDate] = useState('2026-12-27');
  const [reason, setReason] = useState('Semester vacation & visiting hometown');
  const [notes, setNotes] = useState('');

  const myLeaves = leaveRequests.filter((l) => l.studentId === currentStudent.id);

  const start = new Date(fromDate);
  const end = new Date(toDate);
  const daysDiff = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);

  const rules = studentMess.billingRule;
  const isEligible = daysDiff >= rules.minLeaveDays;
  const calculatedDeduction = isEligible
    ? rules.deductionType === 'per_day'
      ? Math.min(daysDiff * rules.deductionPerDay, rules.maxDeduction)
      : rules.maxDeduction
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyLeave(fromDate, toDate, reason, notes);
    if (ok) setApplyModalOpen(false);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">My Leave Management</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Apply for leave, check expected fee deduction, or cancel eligible pending requests.
          </p>
        </div>

        <button
          onClick={() => setApplyModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Apply for Leave</span>
        </button>
      </div>

      {/* Configured Mess Rule Notice */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3.5">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-700 leading-relaxed">
          <span className="font-extrabold text-slate-900 block text-sm">
            Configured Leave Policy for {studentMess.name}:
          </span>
          Minimum <strong className="text-amber-900">{rules.minLeaveDays} consecutive days</strong> required.
          Deduction rate: <strong className="text-amber-900">₹{rules.deductionPerDay}/day</strong> (Maximum cap:{' '}
          <strong className="text-amber-900">₹{rules.maxDeduction}</strong>).
        </div>
      </div>

      {/* Leave History Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-emerald-600" /> Leave History
          </h2>
          <span className="text-xs text-slate-400 font-medium">{myLeaves.length} applications</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-2.5 px-3">Date Range</th>
                <th className="py-2.5 px-3">Duration</th>
                <th className="py-2.5 px-3">Reason</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Fee Deduction</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myLeaves.map((leave) => {
                let badgeClass = 'bg-amber-100 text-amber-800';
                let Icon = Clock;

                if (leave.status === 'approved') {
                  badgeClass = 'bg-emerald-100 text-emerald-800';
                  Icon = CheckCircle2;
                } else if (leave.status === 'rejected') {
                  badgeClass = 'bg-red-100 text-red-800';
                  Icon = XCircle;
                } else if (leave.status === 'cancelled') {
                  badgeClass = 'bg-slate-100 text-slate-600';
                  Icon = Ban;
                }

                return (
                  <tr key={leave.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{leave.fromDate} → {leave.toDate}</div>
                      <div className="text-[10px] text-slate-400">Applied: {leave.appliedDate}</div>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-700">{leave.daysCount} Days</td>
                    <td className="py-3 px-3 max-w-xs">
                      <div className="text-slate-800 font-medium">{leave.reason}</div>
                      {leave.rejectionReason && (
                        <div className="text-[10px] text-red-600 mt-0.5">Note: {leave.rejectionReason}</div>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badgeClass}`}>
                        <Icon className="w-3 h-3" />
                        <span className="capitalize">{leave.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      {leave.status === 'approved' ? (
                        <span className="font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          ₹{leave.eligibleDeduction} applied ✓
                        </span>
                      ) : leave.status === 'pending' ? (
                        <span className="font-semibold text-amber-700">Est. ₹{leave.eligibleDeduction}</span>
                      ) : (
                        <span className="text-slate-400">₹0</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {leave.status === 'pending' ? (
                        <button
                          onClick={() => cancelLeaveRequest(leave.id)}
                          className="px-2.5 py-1 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-bold text-[11px]"
                        >
                          Cancel Request
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        title="Apply for Mess Leave"
        subtitle={`Submit leave request to ${studentMess.name}`}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Starting Date</label>
              <input type="date" required value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Ending Date</label>
              <input type="date" required value={toDate} onChange={(e) => setToDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Reason for Leave</label>
            <input type="text" required value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Optional Note</label>
            <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex justify-between">
              <span>Leave Duration:</span>
              <strong className="text-slate-900">{daysDiff} Consecutive Days</strong>
            </div>
            <div className="flex justify-between">
              <span>Policy Check:</span>
              {isEligible ? (
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Eligible (≥ {rules.minLeaveDays} days)
                </span>
              ) : (
                <span className="text-amber-700 font-semibold flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" /> Below {rules.minLeaveDays} days min rule
                </span>
              )}
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between font-bold">
              <span>Expected Fee Deduction:</span>
              <span className="text-base font-black text-emerald-600">₹{calculatedDeduction}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setApplyModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold">Submit Request</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
