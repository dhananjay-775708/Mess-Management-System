import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, ShieldCheck, Sparkles } from 'lucide-react';

export const StudentReviewsPage: React.FC = () => {
  const { currentStudent, studentMess, reviews, submitReview } = useApp();

  const [foodQuality, setFoodQuality] = useState(5);
  const [taste, setTaste] = useState(5);
  const [cleanliness, setCleanliness] = useState(4);
  const [service, setService] = useState(5);
  const [valueForMoney, setValueForMoney] = useState(5);
  const [comment, setComment] = useState('');

  const messReviews = reviews.filter((r) => r.messId === currentStudent.joinedMessId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReview(foodQuality, taste, cleanliness, service, valueForMoney, comment);
    setComment('');
  };

  const StarPicker = ({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) => (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 text-xs">
      <span className="font-semibold text-slate-700">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} type="button" onClick={() => onChange(star)} className="p-1 hover:scale-110 transition-transform">
            <Star className={`w-5 h-5 ${star <= value ? 'fill-amber-400 text-amber-500' : 'text-slate-300'}`} />
          </button>
        ))}
        <span className="font-bold text-slate-700 w-5 text-right ml-1">{value}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Rate & Review {studentMess.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Only eligible registered students of {studentMess.name} can submit verified ratings.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1 self-start sm:self-auto">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Verified Member ({studentMess.rating} ⭐ Avg)</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" /> Write a Verified Review
            </h2>
            <p className="text-xs text-slate-500">Rate all 5 dining categories</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
              <StarPicker label="Food Quality" value={foodQuality} onChange={setFoodQuality} />
              <StarPicker label="Taste" value={taste} onChange={setTaste} />
              <StarPicker label="Cleanliness" value={cleanliness} onChange={setCleanliness} />
              <StarPicker label="Service" value={service} onChange={setService} />
              <StarPicker label="Value for Money" value={valueForMoney} onChange={setValueForMoney} />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Your Review</label>
              <textarea
                rows={4}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your honest feedback on food quality, hygiene, and service..."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl">
              Submit Verified Review
            </button>
          </form>
        </div>

        <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Review History ({messReviews.length})</h3>
          {messReviews.length === 0 ? (
            <p className="text-xs text-slate-500">No reviews yet for {studentMess.name}. Be the first to review!</p>
          ) : (
            <div className="space-y-3">
              {messReviews.map((rev) => (
                <div key={rev.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2 text-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-bold text-slate-900">{rev.studentName}</div>
                      <div className="text-[10px] text-slate-400">{rev.college} • {rev.date}</div>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{rev.overallRating}</span>
                    </div>
                  </div>
                  <p className="text-slate-700 italic">"{rev.comment}"</p>
                  {rev.ownerReply && (
                    <div className="p-2.5 bg-white rounded-lg border border-emerald-200 text-slate-600 text-[11px]">
                      <strong className="text-emerald-800 block text-[10px] uppercase">Owner Reply:</strong>
                      {rev.ownerReply}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
