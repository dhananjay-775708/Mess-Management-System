import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Sidebar } from './components/common/Sidebar';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { ToastContainer } from './components/common/ToastContainer';
import { CompareDrawer } from './components/common/CompareDrawer';
import { JoiningAgreementModal } from './components/common/JoiningAgreementModal';
import { SecurityModals } from './components/common/SecurityModals';
import { AuthModal } from './pages/auth/AuthModal';
import { StudentPaymentModal } from './pages/student/StudentPaymentModal';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { ExploreMessesPage } from './pages/public/ExploreMessesPage';
import { MessDetailsPage } from './pages/public/MessDetailsPage';
import { AboutPage, ContactPage } from './pages/public/AboutContactPages';
import { SupportCenterPage } from './pages/common/SupportCenterPage';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentMenuPage } from './pages/student/StudentMenuPage';
import { StudentAttendancePage } from './pages/student/StudentAttendancePage';
import { StudentLeavePage } from './pages/student/StudentLeavePage';
import { StudentBillingPage } from './pages/student/StudentBillingPage';
import { StudentSubscriptionPage } from './pages/student/StudentSubscriptionPage';
import { StudentComplaintsPage } from './pages/student/StudentComplaintsPage';
import { StudentReviewsPage } from './pages/student/StudentReviewsPage';
import { StudentProfilePage } from './pages/student/StudentProfilePage';

// Mess Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStudentsPage } from './pages/admin/AdminStudentsPage';
import { AdminBillingRulesPage } from './pages/admin/AdminBillingRulesPage';
import { AdminLeavePage } from './pages/admin/AdminLeavePage';
import { AdminAttendancePage } from './pages/admin/AdminAttendancePage';
import { AdminMenuPage } from './pages/admin/AdminMenuPage';
import { AdminBillingPage } from './pages/admin/AdminBillingPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminExpensesPage } from './pages/admin/AdminExpensesPage';
import { AdminInventoryPage } from './pages/admin/AdminInventoryPage';
import { AdminStaffPage } from './pages/admin/AdminStaffPage';
import { AdminHolidaysPage } from './pages/admin/AdminHolidaysPage';
import { AdminComplaintsPage } from './pages/admin/AdminComplaintsPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminFoodWastePage } from './pages/admin/AdminFoodWastePage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminAuditLogsPage } from './pages/admin/AdminAuditLogsPage';
import { AdminProfilePage } from './pages/admin/AdminProfilePage';

// Super Admin Pages
import { SuperAdminDashboard } from './pages/superadmin/SuperAdminDashboard';
import { SuperAdminMessesPage } from './pages/superadmin/SuperAdminMessesPage';
import { SuperAdminStudentsPage } from './pages/superadmin/SuperAdminStudentsPage';
import { SuperAdminComplaintsPage } from './pages/superadmin/SuperAdminComplaintsPage';
import { SuperAdminAnalyticsPage } from './pages/superadmin/SuperAdminAnalyticsPage';
import { SuperAdminSettingsPage } from './pages/superadmin/SuperAdminSettingsPage';

const AppContent: React.FC = () => {
  const { currentRole, publicPage, studentTab, adminTab, superAdminTab } = useApp();

  const renderContent = () => {
    // 1. PUBLIC PAGES
    if (currentRole === 'public') {
      switch (publicPage) {
        case 'explore':
          return <ExploreMessesPage />;
        case 'mess-details':
          return <MessDetailsPage />;
        case 'about':
          return <AboutPage />;
        case 'contact':
          return <ContactPage />;
        case 'landing':
        default:
          return <LandingPage />;
      }
    }

    // 2. STUDENT PORTAL
    if (currentRole === 'student') {
      switch (studentTab) {
        case 'menu':
          return <StudentMenuPage />;
        case 'attendance':
          return <StudentAttendancePage />;
        case 'leave':
          return <StudentLeavePage />;
        case 'billing':
          return <StudentBillingPage />;
        case 'subscription':
          return <StudentSubscriptionPage />;
        case 'complaints':
          return <StudentComplaintsPage />;
        case 'reviews':
          return <StudentReviewsPage />;
        case 'profile':
          return <StudentProfilePage />;
        case 'support':
          return <SupportCenterPage />;
        case 'dashboard':
        default:
          return <StudentDashboard />;
      }
    }

    // 3. MESS ADMIN PORTAL (Strictly Isolated per Mess)
    if (currentRole === 'admin') {
      switch (adminTab) {
        case 'students':
          return <AdminStudentsPage />;
        case 'billing-rules':
          return <AdminBillingRulesPage />;
        case 'leave':
          return <AdminLeavePage />;
        case 'attendance':
          return <AdminAttendancePage />;
        case 'menu':
          return <AdminMenuPage />;
        case 'billing':
          return <AdminBillingPage />;
        case 'payments':
          return <AdminPaymentsPage />;
        case 'expenses':
          return <AdminExpensesPage />;
        case 'inventory':
          return <AdminInventoryPage />;
        case 'staff':
          return <AdminStaffPage />;
        case 'holidays':
          return <AdminHolidaysPage />;
        case 'complaints':
          return <AdminComplaintsPage />;
        case 'reviews':
          return <AdminReviewsPage />;
        case 'food-waste':
          return <AdminFoodWastePage />;
        case 'reports':
          return <AdminReportsPage />;
        case 'audit-logs':
          return <AdminAuditLogsPage />;
        case 'profile':
          return <AdminProfilePage />;
        case 'support':
          return <SupportCenterPage />;
        case 'dashboard':
        default:
          return <AdminDashboard />;
      }
    }

    // 4. SUPER ADMIN PORTAL
    if (currentRole === 'superadmin') {
      switch (superAdminTab) {
        case 'messes':
          return <SuperAdminMessesPage />;
        case 'students':
          return <SuperAdminStudentsPage />;
        case 'complaints':
          return <SuperAdminComplaintsPage />;
        case 'analytics':
          return <SuperAdminAnalyticsPage />;
        case 'settings':
          return <SuperAdminSettingsPage />;
        case 'dashboard':
        default:
          return <SuperAdminDashboard />;
      }
    }

    return <LandingPage />;
  };

  const isPortalView = currentRole !== 'public';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      <Navbar />

      <div className="flex-1 flex flex-col md:flex-row">
        {isPortalView && <Sidebar />}
        <main className={`flex-1 w-full ${isPortalView ? 'p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto pb-24 md:pb-12' : 'pb-16'}`}>
          {renderContent()}
        </main>
      </div>

      {!isPortalView && <Footer />}

      <MobileBottomNav />
      <CompareDrawer />
      <ToastContainer />
      <AuthModal />
      <StudentPaymentModal />
      <JoiningAgreementModal />
      <SecurityModals />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
