import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { AlertCircle, CheckCircle2, Clock, MessageSquare } from 'lucide-react';
import { Complaint } from '../../types';
import { StatCard } from '../../components/common/StatCard';

export const AdminComplaintsPage: React.FC = () => {
  const { adminMess, adminMessId, complaints, updateComplaintStatus } = useApp();

  const [activeComplaint, setActiveComplaint] = useState<Complaint | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [internalNoteText, setInternalNoteText] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<Complaint['status']>('In Progress');

  const messComplaints = complaints.filter((c) => c.messId === adminMessId);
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
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Complaint Desk • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Resolve student tickets strictly belonging to {adminMess.name}.</p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 self-start sm:self-auto">
          {pendingCount} Pending
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Complaints" value={messComplaints.length} subtitle="All tickets" icon={AlertCircle} color="blue" />
        <StatCard title="Pending" value={pendingCount} subtitle="Needs action" icon={Clock} color="red" />
        <StatCard title="In Progress" value={inProgressCount} subtitle="Investigating" icon={MessageSquare} color="orange" />
        <StatCard title="Resolved" value={resolvedCount} subtitle="Closed" icon={CheckCircle2} color="emerald" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-3">Student</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Title & Summary</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messComplaints.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400">No complaints recorded for {adminMess.name}.</td></tr>
              ) : (
                messComplaints.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">#{c.id.toUpperCase()}</td>
                    <td className="py-3 px-3 font-semibold text-slate-900">{c.studentName}</td>
                    <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-[10px]">{c.category}</span></td>
                    <td className="py-3 px-3 max-w-xs">
                      <span className="font-bold text-slate-900 block truncate">{c.title}</span>
                      <span className="text-[11px] text-slate-500 line-clamp-1">{c.description}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : c.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => handleOpenDetail(c)} className="px-3 py-1 bg-orange-600 text-white rounded-lg font-bold text-[11px]">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Resolve Student Complaint">
        {activeComplaint && (
          <form onSubmit={handleSaveStatus} className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border">
              <span className="font-bold text-slate-900 block text-sm">{activeComplaint.title}</span>
              <p className="text-slate-600 mt-1">{activeComplaint.description}</p>
            </div>
            <div>
              <label className="block font-bold mb-1">Status</label>
              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value as any)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl font-bold">
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div><label className="block font-bold mb-1">Reply to Student</label><textarea rows={3} value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div><label className="block font-bold mb-1">Internal Kitchen Note</label><input type="text" value={internalNoteText} onChange={(e) => setInternalNoteText(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" /></div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
              <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Update Ticket</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
