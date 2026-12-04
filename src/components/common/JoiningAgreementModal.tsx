import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from './Modal';
import { FileCheck2, ShieldCheck, Clock, Receipt, AlertCircle, CheckCircle2 } from 'lucide-react';

export const JoiningAgreementModal: React.FC = () => {
  const {
    joiningAgreementModalOpen,
    setJoiningAgreementModalOpen,
    messToJoin,
    confirmJoinWithAgreement,
    currentStudent
  } = useApp();

  const [agreed, setAgreed] = useState(false);

  if (!messToJoin) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    confirmJoinWithAgreement(messToJoin.id);
    setAgreed(false);
  };

  return (
    <Modal
      isOpen={joiningAgreementModalOpen}
      onClose={() => {
        setAgreed(false);
        setJoiningAgreementModalOpen(false);
      }}
      title="Mess Joining Agreement"
      subtitle={`Review official policies & terms for ${messToJoin.name}`}
      maxWidth="lg"
    >
      <form onSubmit={handleConfirm} className="space-y-4 text-left text-xs">
        
        {/* Top Applicant & Mess Banner */}
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
              Joining Applicant
            </span>
            <div className="font-extrabold text-sm text-slate-900">{currentStudent.name}</div>
            <div className="text-[11px] text-slate-600">{currentStudent.studentIdCard} • {currentStudent.phone}</div>
          </div>
          <div className="sm:text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
              Selected Mess
            </span>
            <div className="font-extrabold text-sm text-emerald-800">{messToJoin.name}</div>
            <div className="text-[11px] text-emerald-700 font-bold">₹{messToJoin.monthlyFee} / month</div>
          </div>
        </div>

        {/* Policy Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
              <Receipt className="w-3.5 h-3.5 text-emerald-600" />
              <span>Monthly Fee & Billing Cycle</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Fee: <strong>₹{messToJoin.billingRule.monthlyFee}</strong> for {messToJoin.billingRule.billingPeriodDays} days. Late fee: ₹{messToJoin.billingRule.lateFee}. Proration: {messToJoin.billingRule.prorationMethod.replace('_', ' ')}.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
              <Clock className="w-3.5 h-3.5 text-orange-600" />
              <span>Meal Timings</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              B: {messToJoin.timings.breakfast}<br />
              L: {messToJoin.timings.lunch}<br />
              D: {messToJoin.timings.dinner}
            </p>
          </div>
        </div>

        {/* Detailed Policies Scroll Box */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 max-h-56 overflow-y-auto">
          <div>
            <h4 className="font-bold text-slate-900 mb-1">1. Leave & Deduction Policy</h4>
            <p className="text-slate-600">
              Minimum consecutive leave required: <strong>{messToJoin.billingRule.minLeaveDays} days</strong>.
              Rebate rate: <strong>₹{messToJoin.billingRule.deductionPerDay}/day</strong> (Maximum cap: ₹{messToJoin.billingRule.maxDeduction}).
              Extra guest meals charged at ₹{messToJoin.billingRule.extraMealCharge}/plate.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-1">2. Refund & Cancellation Policy</h4>
            <p className="text-slate-600">
              {messToJoin.billingRule.refundPolicy} {messToJoin.cancellationPolicy}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-1">3. Mess Dining Rules</h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              {messToJoin.messRules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mandatory Agreement Checkbox */}
        <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 mt-0.5 accent-emerald-600 rounded"
            required
          />
          <span className="font-bold text-slate-800 leading-snug">
            I have read and agree to the mess terms and conditions. I understand that my acceptance timestamp and student ID will be stored with {messToJoin.name}.
          </span>
        </label>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setJoiningAgreementModalOpen(false)}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!agreed}
            className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs disabled:opacity-40 flex items-center justify-center gap-1.5"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Accept & Send Join Request</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
