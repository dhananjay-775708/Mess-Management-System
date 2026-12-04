import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import {
  GraduationCap,
  Building2,
  Shield,
  Eye,
  EyeOff,
  KeyRound,
  ArrowRight,
  Sparkles,
  Mail,
  Lock,
  CheckCircle2
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    setAuthModalOpen,
    authMode,
    setAuthMode,
    authRole,
    setAuthRole,
    setCurrentRole,
    setStudentTab,
    setAdminTab,
    setSuperAdminTab,
    messes,
    adminMessId,
    setAdminMessId,
    addToast
  } = useApp();

  // Registration & Login fields
  const [name, setName] = useState('Dhananjay Suradkar');
  const [email, setEmail] = useState('dhananjay.suradkar@rcpit.ac.in');
  const [phone, setPhone] = useState('+91 98345 67890');
  const [college, setCollege] = useState('R.C. Patel Institute of Technology (RCPIT)');
  const [studentId, setStudentId] = useState('RCPIT-CS-2023-142');
  const [room, setRoom] = useState('Swami Samarth Boys Hostel, Room 204');
  const [password, setPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);

  // OTP & Reset Password
  const [otp, setOtp] = useState(['5', '8', '2', '4', '1', '9']);
  const [newResetPassword, setNewResetPassword] = useState('');
  const [confirmResetPassword, setConfirmResetPassword] = useState('');

  // Onboarding Preferences
  const [onboardingArea, setOnboardingArea] = useState('Near R.C. Patel Campus');
  const [onboardingBudget, setOnboardingBudget] = useState('₹2,400 - ₹2,800');
  const [onboardingFood, setOnboardingFood] = useState('Pure Veg');

  // Register Your Mess fields
  const [newMessName, setNewMessName] = useState('');
  const [newOwnerName, setNewOwnerName] = useState('');
  const [newMessPhone, setNewMessPhone] = useState('');
  const [newMessFee, setNewMessFee] = useState('2400');

  const selectedAdminMess = messes.find((m) => m.id === adminMessId) || messes[0];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthModalOpen(false);

    if (authRole === 'student') {
      setCurrentRole('student');
      setStudentTab('dashboard');
      addToast({ type: 'success', title: 'Student Login Successful', message: 'Signed in as Dhananjay Suradkar.' });
    } else if (authRole === 'admin') {
      setCurrentRole('admin');
      setAdminTab('dashboard');
      addToast({ type: 'success', title: 'Mess Admin Access', message: `Signed in to ${selectedAdminMess.name} portal.` });
    } else {
      setCurrentRole('superadmin');
      setSuperAdminTab('dashboard');
      addToast({ type: 'success', title: 'Super Admin Verified', message: 'Welcome to Shirpur City Administration.' });
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      addToast({ type: 'error', title: 'Password Mismatch', message: 'Password and Confirm Password must match.' });
      return;
    }
    setAuthMode('otp');
    addToast({ type: 'info', title: 'OTP Sent', message: `6-digit OTP dispatched to ${phone}.` });
  };

  const handleVerifyOtp = () => {
    setAuthMode('onboarding');
    addToast({ type: 'success', title: 'OTP Verified ✓', message: 'Complete your profile setup.' });
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newResetPassword !== confirmResetPassword) {
      addToast({ type: 'error', message: 'Passwords do not match.' });
      return;
    }
    setAuthMode('login');
    addToast({ type: 'success', title: 'Password Reset Complete', message: 'You can now login with your new password.' });
  };

  const handleFinishOnboarding = () => {
    setAuthModalOpen(false);
    setCurrentRole('student');
    setStudentTab('dashboard');
    addToast({ type: 'success', title: 'Profile Setup Complete 🎉', message: 'Welcome to Shirpur Smart Mess!' });
  };

  const handleRegisterMess = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthModalOpen(false);
    addToast({
      type: 'success',
      title: 'Mess Application Submitted',
      message: `${newMessName} submitted for Super Admin verification. Demo platform retains only the 6 official demo messes.`,
    });
    setNewMessName('');
    setNewOwnerName('');
    setNewMessPhone('');
  };

  return (
    <Modal
      isOpen={authModalOpen}
      onClose={() => setAuthModalOpen(false)}
      maxWidth={authMode === 'register' || authMode === 'register-mess' ? 'lg' : 'md'}
    >
      <div className="text-left">
        {/* Role Switcher Tabs inside Auth Modal */}
        {(authMode === 'login' || authMode === 'register') && (
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => { setAuthRole('student'); setAuthMode('login'); }}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                authRole === 'student' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student</span>
            </button>
            <button
              type="button"
              onClick={() => { setAuthRole('admin'); setAuthMode('login'); }}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                authRole === 'admin' ? 'bg-white text-orange-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Mess Admin</span>
            </button>
            <button
              type="button"
              onClick={() => { setAuthRole('superadmin'); setAuthMode('login'); }}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                authRole === 'superadmin' ? 'bg-white text-purple-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Super Admin</span>
            </button>
          </div>
        )}

        {/* 1. LOGIN */}
        {authMode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                {authRole === 'student'
                  ? 'Student Login'
                  : authRole === 'admin'
                  ? 'Mess Admin Portal Login'
                  : 'Super Admin Secure Login'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {authRole === 'student'
                  ? 'Access your Shirpur Smart Mess student dashboard'
                  : authRole === 'admin'
                  ? 'Isolated access — Manage only your assigned mess'
                  : 'Shirpur City Administration & Oversight'}
              </p>
            </div>

            {authRole === 'admin' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Your Mess Account (Demo)</label>
                <select
                  value={adminMessId}
                  onChange={(e) => setAdminMessId(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-bold bg-orange-50 border border-orange-200 rounded-xl text-orange-900"
                >
                  {messes.map((m) => (
                    <option key={m.id} value={m.id}>{m.name} ({m.adminEmail})</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email or Mobile</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  key={authRole + adminMessId}
                  defaultValue={
                    authRole === 'student'
                      ? 'dhananjay.suradkar@rcpit.ac.in'
                      : authRole === 'admin'
                      ? selectedAdminMess.adminEmail
                      : 'superadmin@shirpurmess.in'
                  }
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-emerald-600"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">Password</label>
                <button
                  type="button"
                  onClick={() => setAuthMode('forgot')}
                  className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-9 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-emerald-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-2.5 text-xs font-bold text-white rounded-xl shadow-xs transition-colors ${
                authRole === 'student'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : authRole === 'admin'
                  ? 'bg-orange-600 hover:bg-orange-700'
                  : 'bg-purple-600 hover:bg-purple-700'
              }`}
            >
              Sign In to {authRole === 'student' ? 'Student Dashboard' : authRole === 'admin' ? `${selectedAdminMess.name} Admin` : 'Super Admin Console'}
            </button>

            {authRole === 'student' && (
              <div className="text-center pt-2 border-t border-slate-100 text-xs text-slate-500">
                New student?{' '}
                <button type="button" onClick={() => setAuthMode('register')} className="font-bold text-emerald-600 hover:underline">
                  Create Account
                </button>
              </div>
            )}
            {authRole === 'admin' && (
              <div className="text-center pt-2 border-t border-slate-100 text-xs text-slate-500">
                New mess in Shirpur?{' '}
                <button type="button" onClick={() => setAuthMode('register-mess')} className="font-bold text-orange-600 hover:underline">
                  Register Your Mess
                </button>
              </div>
            )}
          </form>
        )}

        {/* 2. STUDENT REGISTRATION */}
        {authMode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <h2 className="text-xl font-black text-slate-900">Student Registration</h2>
              <p className="text-xs text-slate-500 mt-1">All fields required for mess verification</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mobile Number</label>
                <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">College</label>
                <select value={college} onChange={(e) => setCollege(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
                  <option value="R.C. Patel Institute of Technology (RCPIT)">R.C. Patel Institute of Technology (RCPIT)</option>
                  <option value="RCPET's IMRD">RCPET's IMRD</option>
                  <option value="SES's Polytechnic College, Shirpur">SES's Polytechnic College</option>
                  <option value="H.R. Patel Pharmacy College">H.R. Patel Pharmacy College</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Student ID</label>
                <input type="text" required value={studentId} onChange={(e) => setStudentId(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Hostel / Room</label>
                <input type="text" required value={room} onChange={(e) => setRoom(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Confirm Password</label>
                <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
            </div>

            <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl">
              Register & Verify OTP
            </button>

            <div className="text-center text-xs text-slate-500">
              Already registered?{' '}
              <button type="button" onClick={() => setAuthMode('login')} className="font-bold text-emerald-600">Sign In</button>
            </div>
          </form>
        )}

        {/* 3. OTP VERIFICATION */}
        {authMode === 'otp' && (
          <div className="space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">OTP Verification</h2>
              <p className="text-xs text-slate-500 mt-1">Enter 6-digit code sent to <strong className="text-slate-800">{phone}</strong></p>
            </div>
            <div className="flex justify-center gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const updated = [...otp];
                    updated[idx] = e.target.value;
                    setOtp(updated);
                  }}
                  className="w-10 h-12 text-center text-lg font-black bg-slate-50 border border-slate-200 rounded-xl"
                />
              ))}
            </div>
            <button type="button" onClick={handleVerifyOtp} className="w-full py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl">
              Verify & Continue
            </button>
          </div>
        )}

        {/* 4. PROFILE SETUP ONBOARDING */}
        {authMode === 'onboarding' && (
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
              <Sparkles className="w-4 h-4" /> Profile Setup
            </div>
            <h2 className="text-xl font-black text-slate-900">Personalize Your Shirpur Mess Feed</h2>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Preferred Area</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Near R.C. Patel Campus', 'Karvand Naka', 'Nimzari Naka', 'Subhash Nagar'].map((ar) => (
                    <button key={ar} type="button" onClick={() => setOnboardingArea(ar)} className={`p-2 rounded-xl border text-left font-semibold ${onboardingArea === ar ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200'}`}>
                      {ar}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Monthly Budget</label>
                <div className="grid grid-cols-3 gap-2">
                  {['₹2,200 - ₹2,400', '₹2,400 - ₹2,800', '₹2,800+'].map((b) => (
                    <button key={b} type="button" onClick={() => setOnboardingBudget(b)} className={`p-2 rounded-xl border font-semibold ${onboardingBudget === b ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200'}`}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Food Preference</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Pure Veg', 'Veg & Non-Veg', 'Veg with Egg'].map((fp) => (
                    <button key={fp} type="button" onClick={() => setOnboardingFood(fp)} className={`p-2 rounded-xl border font-semibold ${onboardingFood === fp ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200'}`}>
                      {fp}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button type="button" onClick={handleFinishOnboarding} className="w-full py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5">
              <span>Enter Student Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 5. FORGOT PASSWORD */}
        {authMode === 'forgot' && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-slate-900">Forgot Password</h2>
            <p className="text-xs text-slate-500">Enter your registered mobile or email to verify and reset password.</p>
            <input type="text" defaultValue={phone} className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl" />
            <button type="button" onClick={() => setAuthMode('reset')} className="w-full py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl">
              Verify & Reset Password
            </button>
            <button type="button" onClick={() => setAuthMode('login')} className="w-full text-center text-xs font-semibold text-slate-500">
              Back to Login
            </button>
          </div>
        )}

        {/* 6. RESET PASSWORD */}
        {authMode === 'reset' && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <h2 className="text-xl font-black text-slate-900">Reset Password</h2>
            <div className="text-xs space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">New Password</label>
                <input type="password" required value={newResetPassword} onChange={(e) => setNewResetPassword(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Confirm New Password</label>
                <input type="password" required value={confirmResetPassword} onChange={(e) => setConfirmResetPassword(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
            </div>
            <button type="submit" className="w-full py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Save New Password</span>
            </button>
          </form>
        )}

        {/* 7. REGISTER YOUR MESS */}
        {authMode === 'register-mess' && (
          <form onSubmit={handleRegisterMess} className="space-y-4">
            <div>
              <h2 className="text-xl font-black text-slate-900">Register Your Mess in Shirpur</h2>
              <p className="text-xs text-slate-500 mt-1">Submit your mess profile for Super Admin onboarding approval</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mess Name</label>
                <input type="text" required value={newMessName} onChange={(e) => setNewMessName(e.target.value)} placeholder="Enter mess name" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Owner Name</label>
                <input type="text" required value={newOwnerName} onChange={(e) => setNewOwnerName(e.target.value)} placeholder="Full name" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Contact Mobile</label>
                <input type="tel" required value={newMessPhone} onChange={(e) => setNewMessPhone(e.target.value)} placeholder="+91 98..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Monthly Fee (₹)</label>
                <input type="number" required value={newMessFee} onChange={(e) => setNewMessFee(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
            </div>
            <button type="submit" className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl">
              Submit Mess Registration Request
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
};
