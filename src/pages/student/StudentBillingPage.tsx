import React from 'react';
import { useApp } from '../../context/AppContext';
import { Download, CreditCard, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const StudentBillingPage: React.FC = () => {
  const { currentStudent, studentMess, bills, setActiveBillForPayment, setPaymentModalOpen } = useApp();

  const myBills = bills.filter((b) => b.studentId === currentStudent.id);
  const currentBill = myBills.find((b) => b.status === 'pending' || b.status === 'pending_verification') || myBills[0];

  const handlePayNow = () => {
    if (currentBill && currentBill.status === 'pending') {
      setActiveBillForPayment(currentBill);
      setPaymentModalOpen(true);
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Automatic Billing & Invoices
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Transparent fee calculation based on {studentMess.name}'s configured rules ({studentMess.billingRule.prorationMethod.replace('_', ' ')} proration).
          </p>
        </div>

        {currentBill?.status === 'pending' && (
          <button
            onClick={handlePayNow}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            <span>Pay ₹{currentBill.finalAmount} Now</span>
          </button>
        )}
      </div>

      {currentBill && (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200/80 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Current Statement</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    currentBill.status === 'paid'
                      ? 'bg-emerald-100 text-emerald-800'
                      : currentBill.status === 'pending_verification'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {currentBill.status.replace('_', ' ')}
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-900 mt-1">{currentBill.month} Bill</h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1 font-mono">
                <span>Invoice: #{currentBill.invoiceNumber}</span>
                <span>•</span>
                <span>Due Date: {currentBill.dueDate}</span>
              </div>
            </div>

            <div className="sm:text-right">
              <span className="text-xs text-slate-400 uppercase font-bold block">Final Payable Amount</span>
              <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                ₹{currentBill.status === 'paid' ? 0 : currentBill.finalAmount}
              </span>
              {currentBill.status === 'paid' && (
                <span className="text-xs text-emerald-600 font-bold block mt-0.5">
                  Paid ₹{currentBill.finalAmount} ({currentBill.paymentMethod})
                </span>
              )}
            </div>
          </div>

          <div className="py-6 border-b border-slate-200/80">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Itemized Fee Calculation</h3>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                <CheckCircle2 className="w-3 h-3" /> Duplicate-Deduction Protected
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1">
                <div>
                  <span className="font-bold text-slate-900">Total Monthly Mess Fee</span>
                  <p className="text-[11px] text-slate-400">{studentMess.billingRule.billingPeriodDays}-day billing cycle at {currentBill.messName}</p>
                </div>
                <span className="font-extrabold text-sm text-slate-900">₹{currentBill.monthlyFee}</span>
              </div>

              <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-emerald-800">
                <div>
                  <span className="font-bold">Eligible Absence Days ({currentBill.eligibleAbsenceDays} days)</span>
                  <p className="text-[11px] text-emerald-600">
                    Deduction applied per {currentBill.messName}'s rule (₹{studentMess.billingRule.deductionPerDay}/day, cap ₹{studentMess.billingRule.maxDeduction})
                  </p>
                </div>
                <span className="font-black text-sm">- ₹{currentBill.leaveDeduction}</span>
              </div>

              <div className="flex items-center justify-between py-1">
                <div>
                  <span className="font-bold text-slate-900">Extra Meal Charges</span>
                  <p className="text-[11px] text-slate-400">Guest meals / special add-ons</p>
                </div>
                <span className="font-extrabold text-sm text-slate-900">+ ₹{currentBill.extraMeals}</span>
              </div>

              <div className="flex items-center justify-between py-1 text-slate-600">
                <div>
                  <span className="font-medium">Discount Applied</span>
                  <p className="text-[11px] text-slate-400">{studentMess.billingRule.discountPolicy}</p>
                </div>
                <span className="font-medium">- ₹{currentBill.discount}</span>
              </div>

              <div className="flex items-center justify-between py-1 text-slate-600">
                <div>
                  <span className="font-medium">Previous Unpaid Balance</span>
                </div>
                <span className="font-medium">₹{currentBill.previousBalance}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-dashed border-slate-200 flex items-center justify-between text-base font-black text-slate-900">
              <span>Final Payable Amount</span>
              <span className="text-2xl text-emerald-600">₹{currentBill.finalAmount}</span>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Duplicate billing & duplicate leave deduction safeguards active</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => window.print()}
                className="py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Print / PDF Receipt</span>
              </button>

              {currentBill.status === 'pending' && (
                <button
                  onClick={handlePayNow}
                  className="py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20"
                >
                  Pay ₹{currentBill.finalAmount} Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Billing History */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">Billing & Payment History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-2.5 px-3">Month</th>
                <th className="py-2.5 px-3">Mess</th>
                <th className="py-2.5 px-3">Invoice</th>
                <th className="py-2.5 px-3">Base</th>
                <th className="py-2.5 px-3">Deduction</th>
                <th className="py-2.5 px-3">Final</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myBills.map((bill) => (
                <tr key={bill.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-3 font-bold text-slate-900">{bill.month}</td>
                  <td className="py-3 px-3 text-slate-700">{bill.messName}</td>
                  <td className="py-3 px-3 font-mono text-slate-600">{bill.invoiceNumber}</td>
                  <td className="py-3 px-3 text-slate-700">₹{bill.monthlyFee}</td>
                  <td className="py-3 px-3 text-emerald-600 font-semibold">-₹{bill.leaveDeduction}</td>
                  <td className="py-3 px-3 font-black text-slate-900">₹{bill.finalAmount}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      bill.status === 'paid' ? 'bg-emerald-100 text-emerald-800' : bill.status === 'pending_verification' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {bill.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button onClick={() => window.print()} className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1">
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
