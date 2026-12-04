import React from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from './Modal';
import { Clock, ShieldAlert, Lock, LogIn } from 'lucide-react';

export const SecurityModals: React.FC = () => {
  const {
    sessionExpiredModalOpen,
    setSessionExpiredModalOpen,
    permissionDeniedModalOpen,
    setPermissionDeniedModalOpen,
    setAuthModalOpen,
    setAuthMode,
    setCurrentRole,
    setPublicPage,
    addToast
  } = useApp();

  return (
    <>
      {/* Session Expiry Modal */}
      <Modal
        isOpen={sessionExpiredModalOpen}
        onClose={() => setSessionExpiredModalOpen(false)}
        maxWidth="sm"
      >
        <div className="text-center space-y-4 py-2">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900">Session Expired</h3>
            <p className="text-xs text-slate-500 mt-1">
              For your account security, your session timed out due to inactivity. Please sign in again to continue.
            </p>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => {
                setSessionExpiredModalOpen(false);
                setCurrentRole('public');
                setPublicPage('landing');
              }}
              className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
            >
              Exit to Home
            </button>
            <button
              onClick={() => {
                setSessionExpiredModalOpen(false);
                setAuthMode('login');
                setAuthModalOpen(true);
                addToast({ type: 'info', message: 'Please re-authenticate to resume session.' });
              }}
              className="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Re-Login</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* Permission Denied Modal */}
      <Modal
        isOpen={permissionDeniedModalOpen}
        onClose={() => setPermissionDeniedModalOpen(false)}
        maxWidth="sm"
      >
        <div className="text-center space-y-4 py-2">
          <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900">Permission Denied (403)</h3>
            <p className="text-xs text-slate-500 mt-1">
              Cross-mess isolation rule enforced: You are not authorized to view or modify another mess's private student, billing, or audit records.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2 text-left">
            <Lock className="w-4 h-4 text-red-500 shrink-0" />
            <span>Audit Logs are strictly read-only for Mess Admins and protected against tampering.</span>
          </div>
          <button
            onClick={() => setPermissionDeniedModalOpen(false)}
            className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Acknowledge & Close
          </button>
        </div>
      </Modal>
    </>
  );
};
