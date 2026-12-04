import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Repeat,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  LogOut,
  RotateCcw,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileCheck2
} from 'lucide-react';

export const StudentSubscriptionPage: React.FC = () => {
  const {
    currentStudent,
    studentMess,
    subscriptions,
    joinRequests,
    checkoutRequests,
    refundRequests,
    pauseSubscription,
    resumeSubscription,
    renewSubscription,
    cancelSubscription,
    submitCheckoutRequest,
    submitRefundRequest
  } = useApp();

  const [tab, setTab] = useState<'subscription' | 'checkout' | 'refunds'>('subscription');

  // Checkout state
  const [leavingDate, setLeavingDate] = useState('2026-12-31');
  const [checkoutReason, setCheckoutReason] = useState('Semester finished / relocating');

  // Refund state
  const [refundReason, setRefundReason] = useState('Unused balance upon checkout');
  const [refundAmount, setRefundAmount] = useState(400);

  const mySub = subscriptions.find((s) => s.studentId === currentStudent.id) || subscriptions[0];
  const myCheckouts = checkoutRequests.filter((c) => c.studentId === currentStudent.id);
  const myRefunds = refundRequests.filter((r) => r.studentId === currentStudent.id);
  const myJoinRequests = joinRequests.filter((j) => j.studentId === currentStudent.id);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitCheckoutRequest(leavingDate, checkoutReason);
  };

  const handleRefundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitRefundRequest(refundReason, refundAmount);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Subscription, Checkout & Refunds
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your monthly plan at {studentMess.name}, request mess checkout settlements, or track refunds.
          </p>
        </div>

        <span className={`px-3 py-1 rounded-full text-xs font-bold self-start sm:self-auto ${
          mySub?.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : mySub?.status === 'Paused' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
        }`}>
          Status: {mySub?.status || 'Active'}
        </span>
      </div>

      {/* Sub-navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setTab('subscription')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
            tab === 'subscription' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          <Repeat className="w-3.5 h-3.5" /> Monthly Subscription
        </button>
        <button
          onClick={() => setTab('checkout')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
            tab === 'checkout' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          <LogOut className="w-3.5 h-3.5" /> Student Checkout
        </button>
        <button
          onClick={() => setTab('refunds')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
            tab === 'refunds' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Refund Management
        </button>
      </div>

      {/* 1. SUBSCRIPTION MANAGEMENT (MODULE 18) */}
      {tab === 'subscription' && mySub && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Plan</span>
                <h2 className="text-xl font-black text-slate-900">{mySub.messName} — {mySub.planName}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Cycle: <strong>{mySub.startDate}</strong> to <strong>{mySub.endDate}</strong> • Auto-Renew: {mySub.autoRenew ? 'Enabled' : 'Disabled'}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                mySub.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : mySub.status === 'Paused' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
              }`}>
                {mySub.status}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Expiry Reminder: Your current billing period ends on <strong>{mySub.endDate}</strong>. Renew ahead to avoid meal counter interruption.</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => renewSubscription(mySub.id)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Renew Membership
              </button>

              {mySub.status === 'Active' ? (
                <button
                  onClick={() => pauseSubscription(mySub.id)}
                  className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold flex items-center gap-1.5"
                >
                  <PauseCircle className="w-3.5 h-3.5" /> Pause Membership
                </button>
              ) : (
                <button
                  onClick={() => resumeSubscription(mySub.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-1.5"
                >
                  <PlayCircle className="w-3.5 h-3.5" /> Resume Membership
                </button>
              )}

              <button
                onClick={() => cancelSubscription(mySub.id, 'Student requested end-of-cycle cancellation')}
                className="px-4 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
              >
                Cancel Auto-Renewal
              </button>
            </div>
          </div>

          {/* Pending Join Requests Status */}
          {myJoinRequests.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-emerald-600" /> Mess Join Requests
              </h3>
              {myJoinRequests.map((jr) => (
                <div key={jr.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-900">{jr.messName}</div>
                    <div className="text-slate-500">Agreement signed on {jr.agreementAcceptedAt}</div>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    jr.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {jr.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Membership History */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Membership History</h3>
            <div className="space-y-2 text-xs">
              {mySub.history.map((h, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 flex items-center justify-between">
                  <div>
                    <strong className="text-slate-900">{h.action}</strong> — <span className="text-slate-600">{h.note}</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">{h.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. STUDENT CHECKOUT (MODULE 20) */}
      {tab === 'checkout' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleCheckoutSubmit} className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4 text-xs">
            <h2 className="text-base font-bold text-slate-900">Request Mess Checkout / Leaving</h2>
            <p className="text-slate-500">Leaving {studentMess.name}? Submit your leaving date to compute your final settlement statement.</p>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Planned Leaving Date</label>
              <input type="date" required value={leavingDate} onChange={(e) => setLeavingDate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Reason for Leaving</label>
              <textarea rows={3} required value={checkoutReason} onChange={(e) => setCheckoutReason(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex justify-between"><span>Pending Unpaid Bill:</span><strong>₹{currentStudent.amountDue}</strong></div>
              <div className="flex justify-between text-emerald-700"><span>Approved Leave Deductions:</span><strong>₹400</strong></div>
              <div className="flex justify-between"><span>Pro-rata Remaining Balance:</span><strong>₹600</strong></div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-sm">
                <span>Estimated Final Settlement:</span>
                <span className={600 - currentStudent.amountDue >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                  {600 - currentStudent.amountDue >= 0 ? `Refund ₹${600 - currentStudent.amountDue}` : `Pay ₹${Math.abs(600 - currentStudent.amountDue)}`}
                </span>
              </div>
            </div>

            <button type="submit" className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl">
              Submit Checkout Request
            </button>
          </form>

          <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Checkout Statements ({myCheckouts.length})</h3>
            {myCheckouts.length === 0 ? (
              <p className="text-xs text-slate-500">No checkout requests submitted.</p>
            ) : (
              <div className="space-y-3 text-xs">
                {myCheckouts.map((c) => (
                  <div key={c.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <strong className="text-slate-900">{c.messName} • Leaving {c.leavingDate}</strong>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        c.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : c.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>{c.status}</span>
                    </div>
                    <p className="text-slate-600">Reason: {c.reason}</p>
                    <div className="font-bold text-emerald-700">
                      Final Settlement: ₹{c.finalSettlementAmount}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. REFUND MANAGEMENT (MODULE 21) */}
      {tab === 'refunds' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleRefundSubmit} className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4 text-xs">
            <h2 className="text-base font-bold text-slate-900">Request Fee Refund</h2>
            <p className="text-slate-500">Policy for {studentMess.name}: {studentMess.billingRule.refundPolicy}</p>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Refund Amount (₹)</label>
              <input type="number" min="50" max={studentMess.monthlyFee} required value={refundAmount} onChange={(e) => setRefundAmount(Number(e.target.value))} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold" />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Reason for Refund</label>
              <textarea rows={3} required value={refundReason} onChange={(e) => setRefundReason(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
            </div>
            <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl">
              Submit Refund Request
            </button>
          </form>

          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Refund History ({myRefunds.length})</h3>
            <div className="space-y-3 text-xs">
              {myRefunds.map((r) => (
                <div key={r.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900">₹{r.amount} — {r.messName}</div>
                    <div className="text-slate-600">{r.reason}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Requested: {r.requestedAt} {r.transactionRef && `• Ref: ${r.transactionRef}`}
                    </div>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                    r.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : r.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {r.status === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    <span>{r.status}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
