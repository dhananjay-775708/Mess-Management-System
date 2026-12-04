import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Info,
  Calendar,
  Sparkles
} from 'lucide-react';
import { LeaveRequest } from '../../types';

export const AdminLeavePage: React.FC = () => {
  const {
    currentMess,
    leaveRequests,
    approveLeaveRequest,
    rejectLeaveRequest
  } = useApp();

  const [confirmApproveModalOpen, setConfirmApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [activeLeave, setActiveLeave] = useState<LeaveRequest | null>(null);
  const [rejectReason, setRejectReason] = useState('Does not meet minimum consecutive leave criteria.');

  const messLeaves = leaveRequests.filter((l) => l.messId === currentMess.id);

  const pendingList = messLeaves.filter((l) => l.status === 'pending');
  const approvedList = messLeaves.filter((l) => l.status === 'approved');
  const rejectedList = messLeaves.filter((l) => l.status === 'rejected');

  const handleOpenApprove = (leave: LeaveRequest) => {
    setActiveLeave(leave);
    setConfirmApproveModalOpen(true);
  };

  const handleOpenReject = (leave: LeaveRequest) => {
    setActiveLeave(leave);
    setRejectModalOpen(true);
  };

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
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Leave Requests & Rebate Approvals
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Review incoming student leaves. Approved leaves automatically apply deductions based on your configured billing rules.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800">
            {pendingList.length} Pending Review
          </span>
        </div>
      </div>

      {/* Quick Summary Counts (Req #22) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Pending Requests</span>
          <span className="text-2xl font-black text-orange-600 mt-1 block">{pendingList.length}</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Approved Leaves</span>
          <span className="text-2xl font-black text-emerald-600 mt-1 block">{approvedList.length}</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Rejected Leaves</span>
          <span className="text-2xl font-black text-red-600 mt-1 block">{rejectedList.length}</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">Active Today</span>
          <span className="text-2xl font-black text-purple-600 mt-1 block">2 Students</span>
        </div>
      </div>

      {/* LEAVE MANAGEMENT TABLE (Req #22) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-orange-600" /> Student Leave Queue
          </h2>
          <span className="text-xs text-slate-400">{messLeaves.length} applications total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-3">From Date</th>
                <th className="py-3 px-3">To Date</th>
                <th className="py-3 px-3">Duration</th>
                <th className="py-3 px-3">Reason</th>
                <th className="py-3 px-3">Calculated Rebate</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messLeaves.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">
                    {l.studentName}
                  </td>
                  <td className="py-3 px-3 text-slate-700">{l.fromDate}</td>
                  <td className="py-3 px-3 text-slate-700">{l.toDate}</td>
                  <td className="py-3 px-3 font-semibold text-slate-800">
                    {l.daysCount} Days
                  </td>
                  <td className="py-3 px-3 max-w-xs text-slate-600">
                    <div>{l.reason}</div>
                    {l.notes && <div className="text-[10px] text-slate-400 mt-0.5">Note: {l.notes}</div>}
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      ₹{l.eligibleDeduction}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        l.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : l.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    {l.status === 'pending' ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenApprove(l)}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] shadow-2xs"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleOpenReject(l)}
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
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* APPROVAL CONFIRMATION MODAL WITH REBATE DISPLAY (Req #22) */}
      <Modal
        isOpen={confirmApproveModalOpen}
        onClose={() => setConfirmApproveModalOpen(false)}
        title="Approve Student Leave"
      >
        {activeLeave && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2">
              <h3 className="font-bold text-sm text-emerald-900">
                Approve {activeLeave.daysCount} days leave for {activeLeave.studentName}?
              </h3>
              <p className="text-xs text-emerald-800">
                Dates: <strong>{activeLeave.fromDate}</strong> to <strong>{activeLeave.toDate}</strong>
              </p>
              <div className="pt-2 border-t border-emerald-200/80 flex items-center justify-between">
                <span>Calculated Fee Deduction:</span>
                <span className="text-base font-black text-emerald-700">₹{activeLeave.eligibleDeduction}</span>
              </div>
              <p className="text-[11px] text-emerald-700">
                Formula: {activeLeave.daysCount} days × ₹{currentMess.billingRule.deductionPerDay}/day (Max Cap: ₹{currentMess.billingRule.maxDeduction}).
              </p>
            </div>

            <p className="text-slate-600">
              Upon approval, the ₹{activeLeave.eligibleDeduction} rebate will be automatically credited to {activeLeave.studentName}'s pending bill for this month.
            </p>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmApproveModalOpen(false)}
                className="flex-1 py-2 rounded-xl border border-slate-200 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmApprove}
                className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold"
              >
                Confirm & Apply ₹{activeLeave.eligibleDeduction} Rebate
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* REJECT MODAL */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Leave Request"
      >
        {activeLeave && (
          <div className="space-y-4 text-xs">
            <p className="text-slate-600">
              Provide a reason for rejecting {activeLeave.studentName}'s leave application ({activeLeave.fromDate} to {activeLeave.toDate}).
            </p>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Reason for Rejection</label>
              <textarea
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRejectModalOpen(false)}
                className="flex-1 py-2 rounded-xl border border-slate-200 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReject}
                className="flex-1 py-2 rounded-xl bg-red-600 text-white font-bold"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};
