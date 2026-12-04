import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MessageSquare,
  FileText,
  Search,
  Filter,
  Check,
  Sparkles
} from 'lucide-react';
import { Complaint } from '../../types';
import { StatCard } from '../../components/common/StatCard';

export const AdminComplaintsPage: React.FC = () => {
  const {
    currentMess,
    complaints,
    updateComplaintStatus
  } = useApp();

  const [activeComplaint, setActiveComplaint] = useState<Complaint | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [internalNoteText, setInternalNoteText] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<Complaint['status']>('In Progress');

  const messComplaints = complaints.filter((c) => c.messId === currentMess.id);

  const pendingCount = messComplaints.filter((c) => c.status === 'Pending').length;
  const inProgressCount = messComplaints.filter((c) => c.status === 'In Progress').length;
  const resolvedCount = messComplaints.filter((c) => c.status === 'Resolved').length;

  const handleOpenDetail = (comp: Complaint) => {
    setActiveComplaint(comp);
    setReplyText(comp.adminReply || '');
    setInternalNoteText(comp.internalNote || '');
    setSelectedStatus(comp.status);
    setModalOpen(true);
  };

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeComplaint) {
      updateComplaintStatus(activeComplaint.id, selectedStatus, replyText, internalNoteText);
      setModalOpen(false);
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Complaints & Grievance Redressal Desk
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Resolve student hygiene, quality, and dining complaints for {currentMess.name}.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 self-start sm:self-auto">
          {pendingCount} Pending Resolution
        </span>
      </div>

      {/* KPI METRICS (Req #26) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Complaints"
          value={messComplaints.length}
          subtitle="All-time student tickets"
          icon={AlertCircle}
          color="blue"
        />

        <StatCard
          title="Pending Action"
          value={pendingCount}
          subtitle="Requires attention"
          icon={Clock}
          color="red"
        />

        <StatCard
          title="In Progress"
          value={inProgressCount}
          subtitle="Work ongoing"
          icon={MessageSquare}
          color="orange"
        />

        <StatCard
          title="Resolved"
          value={resolvedCount}
          subtitle="Satisfied students"
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* COMPLAINTS LIST (Req #26) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">Active Grievances</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Ticket ID</th>
                <th className="py-3 px-3">Student</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Title & Summary</th>
                <th className="py-3 px-3">Created</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messComplaints.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">
                    #{c.id.toUpperCase()}
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    {c.studentName}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                      {c.category}
                    </span>
                  </td>
                  <td className="py-3 px-3 max-w-xs">
                    <span className="font-bold text-slate-900 block truncate">{c.title}</span>
                    <span className="text-[11px] text-slate-500 line-clamp-1">{c.description}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-500">
                    {c.createdAt}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        c.status === 'Resolved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : c.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleOpenDetail(c)}
                      className="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-bold text-[11px] shadow-2xs"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* COMPLAINT RESOLUTION MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Manage Student Complaint"
        subtitle={activeComplaint ? `Ticket #${activeComplaint.id.toUpperCase()}` : ''}
      >
        {activeComplaint && (
          <form onSubmit={handleSaveStatus} className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900 block text-sm">{activeComplaint.title}</span>
              <p className="text-slate-600 mt-1">{activeComplaint.description}</p>
              <div className="mt-2 text-[10px] text-slate-400">
                Submitted by {activeComplaint.studentName} on {activeComplaint.createdAt}
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Update Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress (Investigating)</option>
                <option value="Resolved">Resolved (Completed)</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Official Reply to Student (Visible on Student App)
              </label>
              <textarea
                rows={3}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Explain the corrective action taken by mess staff..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Internal Kitchen Note (Private to Admin)
              </label>
              <input
                type="text"
                value={internalNoteText}
                onChange={(e) => setInternalNoteText(e.target.value)}
                placeholder="e.g. Filter invoice paid ₹850 to Shirpur vendor"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex-1 py-2 rounded-xl border border-slate-200 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold"
              >
                Save & Update Ticket
              </button>
            </div>
          </form>
        )}
      </Modal>

    </div>
  );
};
