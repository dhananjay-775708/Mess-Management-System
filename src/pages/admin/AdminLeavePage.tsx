import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { CalendarCheck } from 'lucide-react';
import { LeaveRequest } from '../../types';

export const AdminLeavePage: React.FC = () => {
  const { adminMess, adminMessId, leaveRequests, approveLeaveRequest, rejectLeaveRequest } = useApp();

  const [confirmApproveModalOpen, setConfirmApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [activeLeave, setActiveLeave] = useState<LeaveRequest | null>(null);
  const [rejectReason, setRejectReason] = useState('Does not meet minimum consecutive leave criteria.');

  const messLeaves = leaveRequests.filter((l) => l.messId === adminMessId);
  const pendingList = messLeaves.filter((l) => l.status === 'pending');
  const approvedList = messLeaves.filter((l) => l.status === 'approved');
  const rejectedList = messLeaves.filter((l) => l.status === 'rejected');

  const handleConfirmApprove = () => {
    if (activeLeave) {
      approveLeaveRequest(activeLeave.id);
      setConfirmApproveModalOpen(false);
      setActiveLeave(null);
    }
  };

  const handleConfirmReject = () => {
    if (activeLeave) {
      rejectLeaveRequest(activeLeave.id, rejectReason);
      setRejectModalOpen(false);
      setActiveLeave(null);
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Leave Approvals • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configured Policy: Min {adminMess.billingRule.minLeaveDays} days, ₹{adminMess.billingRule.deductionPerDay}/day (Max ₹{adminMess.billingRule.maxDeduction}).
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 self-start sm:self-auto">
          {pendingList.length} Pending
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="p-4 bg-white rounded-2xl border border-slate-200">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Pending</span>
          <span className="text-2xl font-black text-orange-600 mt-1 block">{pendingList.length}</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Approved</span>
          <span className="text-2xl font-black text-emerald-600 mt-1 block">{approvedList.length}</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Rejected</span>
          <span className="text-2xl font-black text-red-600 mt-1 block">{rejectedList.length}</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Total Requests</span>
          <span className="text-2xl font-black text-slate-800 mt-1 block">{messLeaves.length}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-orange-600" /> Student Leave Queue
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">Dates</th>
                <th className="py-3 px-3">Duration</th>
                <th className="py-3 px-3">Reason</th>
                <th className="py-3 px-3">Expected Deduction</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messLeaves.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">No leave requests for {adminMess.name}.</td></tr>
              ) : (
                messLeaves.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-900">{l.studentName}</td>
                    <td className="py-3 px-3 text-slate-700">{l.fromDate} → {l.toDate}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{l.daysCount} Days</td>
                    <td className="py-3 px-3 max-w-xs text-slate-600">{l.reason}</td>
                    <td className="py-3 px-3">
                      <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        ₹{l.eligibleDeduction}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        l.status === 'approved' ? 'bg-emerald-100 text-emerald-800'
                          : l.status === 'rejected' ? 'bg-red-100 text-red-800'
                          : l.status === 'cancelled' ? 'bg-slate-100 text-slate-600'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {l.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {l.status === 'pending' ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => { setActiveLeave(l); setConfirmApproveModalOpen(true); }}
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px]"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => { setActiveLeave(l); setRejectModalOpen(true); }}
                            className="px-3 py-1 bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-600 rounded-lg font-bold text-[11px]"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal isOpen={confirmApproveModalOpen} onClose={() => setConfirmApproveModalOpen(false)} title="Confirm Leave Approval">
        {activeLeave && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2">
              <h3 className="font-bold text-sm">Approve {activeLeave.daysCount} days leave for {activeLeave.studentName}?</h3>
              <p>Dates: <strong>{activeLeave.fromDate}</strong> to <strong>{activeLeave.toDate}</strong></p>
              <div className="pt-2 border-t border-emerald-200 flex justify-between font-bold">
                <span>Expected Deduction:</span>
                <span className="text-base font-black text-emerald-700">₹{activeLeave.eligibleDeduction}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setConfirmApproveModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
              <button onClick={handleConfirmApprove} className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold">
                Approve & Apply Deduction
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={rejectModalOpen} onClose={() => setRejectModalOpen(false)} title="Reject Leave Request">
        {activeLeave && (
          <div className="space-y-4 text-xs">
            <textarea rows={3} value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" />
            <div className="flex gap-2">
              <button onClick={() => setRejectModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
              <button onClick={handleConfirmReject} className="flex-1 py-2 rounded-xl bg-red-600 text-white font-bold">Reject</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
