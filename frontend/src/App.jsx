import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Toast } from './components/common/Toast';
import { MobileDeviceFrame } from './components/mobile/MobileDeviceFrame';
import { CustomCursor } from './components/ui/CustomCursor';
import { TeaPassBrandMark } from './components/ui/TeaPassBrandMark';
import { Smartphone } from 'lucide-react';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { ExploreStallsPage } from './pages/customer/ExploreStallsPage';
import { PlansPage } from './pages/customer/PlansPage';
import { HistoryPage } from './pages/customer/HistoryPage';
import { CustomerMobileApp } from './pages/customer/CustomerMobileApp';
import { OwnerDashboard } from './pages/owner/OwnerDashboard';
import { OwnerPlansPage } from './pages/owner/OwnerPlansPage';
import { OwnerStallSettingsPage } from './pages/owner/OwnerStallSettingsPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0E6]">
        <div className="w-9 h-9 border-4 border-[#063C32]/15 border-t-[#D6B46A] rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'ROLE_ADMIN') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'ROLE_OWNER') return <Navigate to="/owner/dashboard" replace />;
    return <Navigate to="/customer/dashboard" replace />;
  }

  return children;
};

function AppRoutes() {
  const [showMobileSimulator, setShowMobileSimulator] = useState(false);
  const location = useLocation();
  const isMobileRoute = location.pathname === '/mobile';

  return (
    <div className={`min-h-[100dvh] flex flex-col relative ${isMobileRoute ? 'bg-[#031F1A]' : 'bg-[#F5F0E6] text-[#141917]'}`}>
      {!isMobileRoute && <CustomCursor />}
      <Navbar onOpenMobileSimulator={() => setShowMobileSimulator(true)} />

      <main className={`flex-1 min-w-0 ${isMobileRoute ? 'flex flex-col' : ''}`}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Dedicated Customer Mobile App Route */}
          <Route
            path="/mobile"
            element={
              <ProtectedRoute allowedRoles={['ROLE_CUSTOMER', 'ROLE_OWNER', 'ROLE_ADMIN']}>
                <CustomerMobileApp />
              </ProtectedRoute>
            }
          />

          {/* Customer Web Routes */}
          <Route
            path="/customer/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_CUSTOMER']}>
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/explore"
            element={
              <ProtectedRoute allowedRoles={['ROLE_CUSTOMER']}>
                <ExploreStallsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/plans"
            element={
              <ProtectedRoute allowedRoles={['ROLE_CUSTOMER']}>
                <PlansPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/history"
            element={
              <ProtectedRoute allowedRoles={['ROLE_CUSTOMER']}>
                <HistoryPage />
              </ProtectedRoute>
            }
          />

          {/* Tea Stall Owner Routes */}
          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/redeem"
            element={
              <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/plans"
            element={
              <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                <OwnerPlansPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/settings"
            element={
              <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                <OwnerStallSettingsPage />
              </ProtectedRoute>
            }
          />

          {/* Super Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/stalls"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Floating Customer Mobile App Simulator Trigger */}
      {!isMobileRoute && (
        <div className="fixed bottom-5 left-5 z-40 hidden lg:block">
          <button
            onClick={() => setShowMobileSimulator(true)}
            className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-dark text-[#F5F0E6] shadow-[0_18px_40px_-10px_rgba(3,31,26,0.65)] hover:border-[#D6B46A]/65 transition-all hover:scale-105 cursor-pointer"
          >
            <div className="p-1.5 rounded-full bg-[#D6B46A]/20 text-[#D6B46A]">
              <Smartphone className="w-3.5 h-3.5" />
            </div>
            <div className="text-left pr-1">
              <span className="block text-[11px] font-bold tracking-wide leading-tight">Mobile App</span>
              <span className="block text-[9px] font-semibold text-[#D6B46A] uppercase tracking-widest">
                Simulator
              </span>
            </div>
          </button>
        </div>
      )}

      {showMobileSimulator && (
        <MobileDeviceFrame onClose={() => setShowMobileSimulator(false)} />
      )}

      <Toast />

      {/* Global Luxury Footer */}
      {!isMobileRoute && (
        <footer className="bg-[#031F1A] text-[#F5F0E6]/75 border-t border-[#D6B46A]/20 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <TeaPassBrandMark size={34} variant="gold" />
              <div>
                <span className="font-extrabold text-[#F5F0E6] text-sm block leading-none">
                  Tea<span className="text-[#D6B46A]">Pass</span>
                </span>
                <span className="text-[11px] text-[#F5F0E6]/50">Your Daily Tea. One Monthly Pass.</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2 text-xs text-[#F5F0E6]/55 text-center">
              <Link to="/customer/explore" className="hover:text-[#D6B46A] transition">Explore Stalls</Link>
              <Link to="/customer/plans" className="hover:text-[#D6B46A] transition">Plans</Link>
              <Link to="/register" className="hover:text-[#D6B46A] transition">Partner With Us</Link>
              <Link to="/mobile" className="text-[#D6B46A] font-bold hover:underline">Mobile App Mode</Link>
              <span className="hidden sm:inline text-[#F5F0E6]/25">|</span>
              <span className="hidden sm:inline text-[11px]">Spring Boot 3 • React 19 • MySQL • Capacitor</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
