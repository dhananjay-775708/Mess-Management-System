import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Star, Reply } from 'lucide-react';
import { MessReview } from '../../types';

export const AdminReviewsPage: React.FC = () => {
  const { adminMess, adminMessId, reviews, replyToReview } = useApp();

  const [activeReview, setActiveReview] = useState<MessReview | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  const messReviews = reviews.filter((r) => r.messId === adminMessId);

  const handleSaveReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeReview) {
      replyToReview(activeReview.id, replyText);
      setModalOpen(false);
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Student Reviews • {adminMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Verified feedback from students enrolled in {adminMess.name}.</p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 font-extrabold text-sm self-start sm:self-auto">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>{adminMess.rating} Demo Rating</span>
        </div>
      </div>

      <div className="space-y-4">
        {messReviews.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl border text-center text-xs text-slate-500">
            No student reviews submitted yet for {adminMess.name}.
          </div>
        ) : (
          messReviews.map((rev) => (
            <div key={rev.id} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900">{rev.studentName}</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800">{rev.college}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5 text-amber-500 text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span className="font-bold">{rev.overallRating}</span>
                    <span className="text-slate-400 text-[10px] ml-1">{rev.date}</span>
                  </div>
                </div>
                <button
                  onClick={() => { setActiveReview(rev); setReplyText(rev.ownerReply || ''); setModalOpen(true); }}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center gap-1"
                >
                  <Reply className="w-3.5 h-3.5 text-orange-600" />
                  <span>{rev.ownerReply ? 'Edit Reply' : 'Reply'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 italic">"{rev.comment}"</p>
              {rev.ownerReply && (
                <div className="p-3 bg-slate-50 rounded-xl border-l-2 border-orange-500 text-xs">
                  <strong className="text-slate-800 text-[11px] block">Owner Reply:</strong>
                  <p className="text-slate-600 text-[11px] mt-0.5">{rev.ownerReply}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Reply to Review">
        {activeReview && (
          <form onSubmit={handleSaveReply} className="space-y-4 text-xs">
            <textarea rows={4} required value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl" />
            <div className="flex gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2 rounded-xl border font-bold">Cancel</button>
              <button type="submit" className="flex-1 py-2 rounded-xl bg-orange-600 text-white font-bold">Publish Reply</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
