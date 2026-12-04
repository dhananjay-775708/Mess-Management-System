import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { Star, MessageSquare, Reply, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { MessReview } from '../../types';

export const AdminReviewsPage: React.FC = () => {
  const { currentMess, reviews, replyToReview } = useApp();

  const [activeReview, setActiveReview] = useState<MessReview | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  const messReviews = reviews.filter((r) => r.messId === currentMess.id);

  const handleOpenReply = (rev: MessReview) => {
    setActiveReview(rev);
    setReplyText(rev.ownerReply || '');
    setModalOpen(true);
  };

  const handleSaveReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeReview) {
      replyToReview(activeReview.id, replyText);
      setModalOpen(false);
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Student Reviews & Ratings Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Public feedback from students of RCPIT, SES and Pharmacy dining at {currentMess.name}.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 font-extrabold text-sm">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>{currentMess.rating} Overall Rating</span>
        </div>
      </div>

      {/* RATING BREAKDOWN BANNER (Req #27) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs items-center">
        <div className="text-center md:border-r border-slate-200">
          <div className="text-4xl font-black text-slate-900">{currentMess.rating}</div>
          <div className="flex items-center justify-center gap-1 my-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-500" />
            ))}
          </div>
          <div className="text-xs text-slate-500">Based on {currentMess.totalReviews} verified student ratings</div>
        </div>

        <div className="md:col-span-2 space-y-2 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-12 font-bold text-slate-600">5 Star</span>
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: '78%' }}></div>
            </div>
            <span className="w-10 text-right font-semibold text-slate-700">78%</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-12 font-bold text-slate-600">4 Star</span>
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: '18%' }}></div>
            </div>
            <span className="w-10 text-right font-semibold text-slate-700">18%</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-12 font-bold text-slate-600">3 Star</span>
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: '4%' }}></div>
            </div>
            <span className="w-10 text-right font-semibold text-slate-700">4%</span>
          </div>
        </div>
      </div>

      {/* REVIEWS LIST WITH REPLY ACTION */}
      <div className="space-y-4">
        {messReviews.map((rev) => (
          <div key={rev.id} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900">{rev.studentName}</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800">
                    Verified {rev.college}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-0.5 text-amber-500 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span className="font-bold">{rev.overallRating}</span>
                  <span className="text-slate-400 text-[10px] ml-1">{rev.date}</span>
                </div>
              </div>

              <button
                onClick={() => handleOpenReply(rev)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center gap-1"
              >
                <Reply className="w-3.5 h-3.5 text-orange-600" />
                <span>{rev.ownerReply ? 'Edit Reply' : 'Reply as Owner'}</span>
              </button>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed italic">
              "{rev.comment}"
            </p>

            {rev.ownerReply && (
              <div className="p-3 bg-slate-50 rounded-xl border-l-2 border-orange-500 text-xs">
                <span className="font-bold text-slate-800 text-[11px] block">Your Public Reply:</span>
                <p className="text-slate-600 text-[11px] mt-0.5">{rev.ownerReply}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* REPLY MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Reply to Student Review"
      >
        {activeReview && (
          <form onSubmit={handleSaveReply} className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900 block">{activeReview.studentName} wrote:</span>
              <p className="text-slate-600 italic mt-0.5">"{activeReview.comment}"</p>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Owner Response</label>
              <textarea
                rows={4}
                required
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Thank the student or address their feedback respectfully..."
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
                Publish Response
              </button>
            </div>
          </form>
        )}
      </Modal>

    </div>
  );
};
