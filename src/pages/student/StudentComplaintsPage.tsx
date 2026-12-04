import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Plus, CheckCircle2, MessageSquare } from 'lucide-react';
import type { Complaint } from '../../types';

export const StudentComplaintsPage: React.FC = () => {
  const { complaints, submitComplaint, currentStudent, studentMess } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [category, setCategory] = useState<Complaint['category']>('Food Quality');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  const myComplaints = complaints.filter((c) => c.studentId === currentStudent.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitComplaint(category, title, description, photoUrl || undefined);
    setModalOpen(false);
    setTitle('');
    setDescription('');
    setPhotoUrl('');
  };

  const getStatusColor = (status: Complaint['status']) => {
    switch (status) {
      case 'Resolved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Student Complaint Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Submit grievances directly to {studentMess.name} and track status updates.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-md shadow-red-600/20 flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>New Complaint</span>
        </button>
      </div>

      <div className="space-y-4">
        {myComplaints.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">No Open Complaints</h3>
            <p className="text-xs text-slate-500 mt-1">All meals & services are running smoothly.</p>
          </div>
        ) : (
          myComplaints.map((comp) => (
            <div key={comp.id} className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                      {comp.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">#{comp.id.toUpperCase()}</span>
                    <span className="text-[11px] text-slate-400">• {comp.createdAt}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">{comp.title}</h3>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border self-start ${getStatusColor(comp.status)}`}>
                  {comp.status}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{comp.description}</p>

              <div className="pt-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Status Timeline
                </span>
                <div className="flex items-center gap-2 text-xs">
                  {['Pending', 'In Progress', 'Resolved'].map((step, idx) => {
                    const isPassed =
                      comp.status === 'Resolved' ||
                      (comp.status === 'In Progress' && (step === 'Pending' || step === 'In Progress')) ||
                      (comp.status === 'Pending' && step === 'Pending');
                    return (
                      <React.Fragment key={step}>
                        <div className="flex items-center gap-1.5">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${isPassed ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                            {idx + 1}
                          </span>
                          <span className={`font-semibold text-[11px] ${isPassed ? 'text-slate-800' : 'text-slate-400'}`}>{step}</span>
                        </div>
                        {idx < 2 && <div className={`flex-1 h-0.5 ${isPassed ? 'bg-emerald-600' : 'bg-slate-200'}`} />}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {comp.adminReply && (
                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-bold mb-0.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Admin Reply ({comp.messName}):</span>
                  </div>
                  <p className="text-emerald-900">{comp.adminReply}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Complaint"
        subtitle={`Submit directly to ${studentMess.name}`}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
            >
              <option value="Food Quality">Food Quality</option>
              <option value="Hygiene">Hygiene</option>
              <option value="Staff Behaviour">Staff Behaviour</option>
              <option value="Menu">Menu</option>
              <option value="Billing">Billing</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Complaint Title</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Brief summary..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Description</label>
            <textarea rows={4} required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Explain details..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Image Upload / Photo Link (Optional)</label>
            <input type="url" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} placeholder="https://..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold">Cancel</button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold">Submit Complaint</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
