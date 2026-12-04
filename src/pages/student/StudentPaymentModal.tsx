import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import confetti from 'canvas-confetti';
import {
  CreditCard,
  Smartphone,
  Building,
  CheckCircle2,
  XCircle,
  Loader2,
  Download,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
  Clock
} from 'lucide-react';

export const StudentPaymentModal: React.FC = () => {
  const {
    paymentModalOpen,
    setPaymentModalOpen,
    activeBillForPayment,
    payBillSuccess,
    currentStudent
  } = useApp();

  const [paymentStep, setPaymentStep] = useState<'methods' | 'processing' | 'success' | 'failed' | 'pending_verification'>('methods');
  const [selectedMethod, setSelectedMethod] = useState<'UPI' | 'Debit Card' | 'Credit Card' | 'Net Banking'>('UPI');
  const [upiApp, setUpiApp] = useState<'GPay' | 'PhonePe' | 'Paytm' | 'BHIM'>('GPay');
  const [upiId, setUpiId] = useState('dhananjay@oksbi');
  const [simulatedTxnId, setSimulatedTxnId] = useState('');

  if (!activeBillForPayment) return null;

  const handleStartPayment = (outcome: 'success' | 'failed' | 'pending_verification') => {
    setPaymentStep('processing');
    const txn = `TXN${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    setSimulatedTxnId(txn);

    setTimeout(() => {
      if (outcome === 'failed') {
        setPaymentStep('failed');
      } else if (outcome === 'pending_verification') {
        setPaymentStep('pending_verification');
        payBillSuccess(activeBillForPayment.id, selectedMethod, txn, selectedMethod === 'UPI' ? upiApp : undefined, true);
      } else {
        setPaymentStep('success');
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#059669', '#f59e0b', '#3b82f6'],
        });
        payBillSuccess(activeBillForPayment.id, selectedMethod, txn, selectedMethod === 'UPI' ? upiApp : undefined, false);
      }
    }, 1500);
  };

  return (
    <Modal
      isOpen={paymentModalOpen}
      onClose={() => {
        setPaymentStep('methods');
        setPaymentModalOpen(false);
      }}
      maxWidth="md"
    >
      <div className="text-left">
        {paymentStep === 'methods' && (
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Secure Payment Gateway
                </span>
                <span className="text-xs font-mono font-semibold text-slate-500">
                  {activeBillForPayment.invoiceNumber}
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-900 mt-1">Pay Mess Fee</h2>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-900 text-sm block">{activeBillForPayment.messName}</span>
                <span className="text-slate-500">{currentStudent.name} • {activeBillForPayment.month}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Amount</span>
                <span className="text-xl font-black text-emerald-600">₹{activeBillForPayment.finalAmount}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Choose Payment Method</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['UPI', 'Debit Card', 'Credit Card', 'Net Banking'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMethod(m)}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-center transition-all ${
                      selectedMethod === m
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-200'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {m === 'UPI' ? <Smartphone className="w-4 h-4 text-emerald-600" /> : m === 'Net Banking' ? <Building className="w-4 h-4 text-purple-600" /> : <CreditCard className="w-4 h-4 text-blue-600" />}
                    <span className="text-[11px] font-bold">{m}</span>
                  </button>
                ))}
              </div>
            </div>

            {selectedMethod === 'UPI' && (
              <div className="space-y-3 p-4 rounded-xl border border-slate-200 bg-slate-50/50 text-xs">
                <span className="font-bold text-slate-700 block">UPI Apps</span>
                <div className="grid grid-cols-4 gap-2">
                  {(['GPay', 'PhonePe', 'Paytm', 'BHIM'] as const).map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setUpiApp(app)}
                      className={`p-2 rounded-lg border font-bold text-center ${
                        upiApp === app ? 'border-emerald-600 bg-white text-emerald-700 shadow-2xs' : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">UPI ID</label>
                  <input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg font-mono text-xs" />
                </div>
              </div>
            )}

            {(selectedMethod === 'Debit Card' || selectedMethod === 'Credit Card') && (
              <div className="space-y-3 p-4 rounded-xl border border-slate-200 bg-slate-50/50 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">{selectedMethod} Number</label>
                  <input type="text" defaultValue="4532 •••• •••• 8841" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg font-mono text-xs" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" defaultValue="08/29" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs" />
                  <input type="password" defaultValue="892" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs" />
                </div>
              </div>
            )}

            {selectedMethod === 'Net Banking' && (
              <div className="space-y-2 p-4 rounded-xl border border-slate-200 bg-slate-50/50 text-xs">
                <label className="block text-[11px] font-semibold text-slate-600">Select Bank</label>
                <select className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs">
                  <option>State Bank of India (SBI)</option>
                  <option>Bank of Maharashtra (Shirpur)</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                </select>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => handleStartPayment('success')}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
              >
                <span>Pay ₹{activeBillForPayment.finalAmount} Securely</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-slate-400">
                <button type="button" onClick={() => handleStartPayment('pending_verification')} className="hover:text-blue-600">
                  Test Pending Verification
                </button>
                <span>•</span>
                <button type="button" onClick={() => handleStartPayment('failed')} className="hover:text-red-500">
                  Test Failure State
                </button>
              </div>
            </div>
          </div>
        )}

        {paymentStep === 'processing' && (
          <div className="py-12 text-center space-y-4">
            <Loader2 className="w-12 h-12 text-emerald-600 animate-spin mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">Processing Payment...</h3>
            <p className="text-xs text-slate-500">Confirming with your bank gateway. Please wait.</p>
          </div>
        )}

        {paymentStep === 'success' && (
          <div className="space-y-5 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900">Payment Successful 🎉</h2>
              <p className="text-xs text-slate-500 mt-0.5">Digital receipt generated for {activeBillForPayment.month}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between"><span className="text-slate-500">Transaction ID:</span><span className="font-mono font-bold text-slate-900">{simulatedTxnId}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Invoice:</span><span className="font-mono text-slate-800">{activeBillForPayment.invoiceNumber}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Amount Paid:</span><span className="font-bold text-emerald-600 text-sm">₹{activeBillForPayment.finalAmount}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Status:</span><span className="font-bold text-emerald-700">Paid ✓</span></div>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => window.print()} className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold text-xs flex items-center justify-center gap-1.5">
                <Download className="w-4 h-4" /> Download Receipt
              </button>
              <button type="button" onClick={() => { setPaymentStep('methods'); setPaymentModalOpen(false); }} className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs">
                Done
              </button>
            </div>
          </div>
        )}

        {paymentStep === 'pending_verification' && (
          <div className="space-y-5 text-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
              <Clock className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Pending Bank Verification</h2>
              <p className="text-xs text-slate-500 mt-1">
                Transaction <span className="font-mono font-bold">{simulatedTxnId}</span> submitted. Your mess admin can verify and settle it from the Payment Verification queue.
              </p>
            </div>
            <button type="button" onClick={() => { setPaymentStep('methods'); setPaymentModalOpen(false); }} className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs">
              Back to Billing
            </button>
          </div>
        )}

        {paymentStep === 'failed' && (
          <div className="space-y-5 text-center">
            <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <XCircle className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900">Payment Failed</h2>
              <p className="text-xs text-slate-500 mt-1">Bank authorization timed out. Zero amount was debited.</p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setPaymentStep('methods')} className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5">
                <RotateCcw className="w-4 h-4" /> Retry Payment
              </button>
              <button type="button" onClick={() => setPaymentModalOpen(false)} className="py-2.5 px-4 rounded-xl border border-slate-200 font-bold text-xs">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
