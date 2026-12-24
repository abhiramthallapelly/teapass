import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DemoSwitcherModal } from './DemoSwitcherModal';
import { TeaPassBrandMark } from '../ui/TeaPassBrandMark';
import {
  QrCode,
  LogOut,
  Sparkles,
  Menu,
  X,
  Smartphone,
} from 'lucide-react';

export const Navbar = ({ onOpenMobileSimulator }) => {
  const { user, role, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isLanding = location.pathname === '/';
  const isMobileRoute = location.pathname === '/mobile';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isMobileRoute) return null;

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const darkHeader = isLanding;
  const headerClass = darkHeader
    ? scrolled
      ? 'glass-dark border-b border-[#D6B46A]/20 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.65)]'
      : 'bg-transparent border-b border-transparent'
    : 'glass-light border-b border-[#063C32]/10 shadow-[0_6px_28px_-16px_rgba(3,31,26,0.18)]';

  const navLinkClass = (active) => {
    if (darkHeader) {
      return active
        ? 'bg-[#D6B46A]/20 text-[#F0DFB0] border border-[#D6B46A]/35'
        : 'text-[#F5F0E6]/80 hover:text-[#F0DFB0] hover:bg-white/5 border border-transparent';
    }
    return active
      ? 'bg-[#063C32] text-[#F5F0E6] shadow-xs border border-[#063C32]'
      : 'text-[#141917]/75 hover:text-[#063C32] hover:bg-[#063C32]/6 border border-transparent';
  };

  return (
    <>
      <header className={`${darkHeader ? 'fixed' : 'sticky'} top-0 left-0 right-0 z-40 transition-all duration-300 ${headerClass}`} style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-4 h-[76px] sm:h-[80px]">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
              <TeaPassBrandMark size={38} variant="gold" className="group-hover:scale-105 transition-transform duration-300" />
              <div className="leading-none">
                <span
                  className={`text-base sm:text-lg font-extrabold tracking-tight block leading-none ${
                    darkHeader ? 'text-[#F5F0E6]' : 'text-[#063C32]'
                  }`}
                >
                  Tea<span className={darkHeader ? 'text-[#D6B46A]' : 'text-[#A9863D]'}>Pass</span>
                </span>
                <span
                  className={`hidden min-[380px]:block text-[9px] uppercase font-bold tracking-[0.18em] sm:tracking-[0.22em] mt-1 whitespace-nowrap ${
                    darkHeader ? 'text-[#D6B46A]/85' : 'text-[#063C32]/60'
                  }`}
                >
                  One Monthly Pass
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
              {!isAuthenticated || isLanding ? (
                <>
                  <button
                    onClick={() => scrollToSection('hero')}
                    className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${navLinkClass(false)}`}
                  >
                    Home
                  </button>
                  <button
                    onClick={() => scrollToSection('how-it-works')}
                    className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${navLinkClass(false)}`}
                  >
                    How It Works
                  </button>
                  <button
                    onClick={() => scrollToSection('explore-stalls')}
                    className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${navLinkClass(false)}`}
                  >
                    Explore Stalls
                  </button>
                  <button
                    onClick={() => scrollToSection('pricing-plans')}
                    className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${navLinkClass(false)}`}
                  >
                    Plans
                  </button>
                  <button
                    onClick={() => scrollToSection('stall-owners')}
                    className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${navLinkClass(false)}`}
                  >
                    For Owners
                  </button>
                </>
              ) : role === 'ROLE_CUSTOMER' ? (
                <>
                  <Link to="/customer/dashboard" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/customer/dashboard'))}`}>
                    My Pass
                  </Link>
                  <Link to="/customer/explore" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/customer/explore'))}`}>
                    Explore Stalls
                  </Link>
                  <Link to="/customer/plans" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/customer/plans'))}`}>
                    Plans
                  </Link>
                  <Link to="/customer/history" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/customer/history'))}`}>
                    Activity
                  </Link>
                </>
              ) : role === 'ROLE_OWNER' ? (
                <>
                  <Link to="/owner/dashboard" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/owner/dashboard'))}`}>
                    POS Overview
                  </Link>
                  <Link
                    to="/owner/redeem"
                    className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition inline-flex items-center gap-1.5 ${
                      isActive('/owner/redeem')
                        ? 'bg-[#D6B46A] text-[#031F1A] shadow-xs'
                        : 'text-[#063C32] bg-[#D6B46A]/20 border border-[#D6B46A]/45 hover:bg-[#D6B46A]/35'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    QR Scanner
                  </Link>
                  <Link to="/owner/plans" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/owner/plans'))}`}>
                    Manage Plans
                  </Link>
                  <Link to="/owner/settings" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/owner/settings'))}`}>
                    Stall Settings
                  </Link>
                </>
              ) : role === 'ROLE_ADMIN' ? (
                <>
                  <Link to="/admin/dashboard" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/admin/dashboard'))}`}>
                    Control Plane
                  </Link>
                  <Link to="/admin/stalls" className={`px-2.5 xl:px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${navLinkClass(isActive('/admin/stalls'))}`}>
                    Stall Approvals
                  </Link>
                </>
              ) : null}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={onOpenMobileSimulator}
                className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-bold transition cursor-pointer ${
                  darkHeader
                    ? 'bg-white/8 border border-white/15 text-[#F5F0E6] hover:bg-white/15'
                    : 'bg-[#063C32]/8 border border-[#063C32]/15 text-[#063C32] hover:bg-[#063C32]/15'
                }`}
                title="Open Customer Mobile App Simulator"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#D6B46A]" />
                <span>Mobile App</span>
              </button>

              <button
                onClick={() => setIsDemoModalOpen(true)}
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-full text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
                  darkHeader
                    ? 'bg-[#D6B46A]/15 border border-[#D6B46A]/40 text-[#F0DFB0] hover:bg-[#D6B46A]/25'
                    : 'bg-[#D6B46A]/22 border border-[#D6B46A]/55 text-[#5D4512] hover:bg-[#D6B46A]/35'
                }`}
                title="Switch between Customer, Stall Owner & Admin"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="lg:hidden xl:inline">Demo Switcher</span>
                <span className="hidden lg:inline xl:hidden">Demo</span>
              </button>

              {isAuthenticated ? (
                <div className="flex items-center gap-2 pl-1">
                  <Link
                    to={
                      role === 'ROLE_ADMIN'
                        ? '/admin/dashboard'
                        : role === 'ROLE_OWNER'
                        ? '/owner/dashboard'
                        : '/customer/dashboard'
                    }
                    className={`hidden md:flex flex-col text-right px-2 py-1 rounded-lg transition ${
                      darkHeader ? 'hover:bg-white/5' : 'hover:bg-[#063C32]/5'
                    }`}
                  >
                    <span className={`text-xs font-bold leading-tight ${darkHeader ? 'text-[#F5F0E6]' : 'text-[#063C32]'}`}>
                      {user?.fullName}
                    </span>
                    <span className={`text-[9px] uppercase tracking-[0.18em] font-semibold ${darkHeader ? 'text-[#D6B46A]' : 'text-[#063C32]/60'}`}>
                      {role === 'ROLE_ADMIN' ? 'Super Admin' : role === 'ROLE_OWNER' ? 'Stall Owner' : 'Member'}
                    </span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className={`p-2 rounded-full transition cursor-pointer ${
                      darkHeader
                        ? 'text-[#F5F0E6]/70 hover:text-[#F5F0E6] hover:bg-white/10'
                        : 'text-[#063C32]/70 hover:text-[#063C32] hover:bg-[#063C32]/10'
                    }`}
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/login"
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition ${
                      darkHeader
                        ? 'text-[#F5F0E6]/85 hover:text-[#F0DFB0] hover:bg-white/8'
                        : 'text-[#063C32] hover:bg-[#063C32]/8'
                    }`}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 rounded-full text-xs font-extrabold text-[#031F1A] transition shadow-lg hover:scale-[1.03]"
                    style={{
                      background: 'linear-gradient(120deg, #F0DFB0 0%, #D6B46A 55%, #BC9547 100%)',
                      boxShadow: '0 8px 22px -6px rgba(214,180,106,0.55)',
                    }}
                  >
                    Get Started
                  </Link>
                </div>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className={`lg:hidden p-2 rounded-xl transition ${
                  darkHeader ? 'text-[#F5F0E6] hover:bg-white/10' : 'text-[#063C32] hover:bg-[#063C32]/10'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className={`lg:hidden max-h-[calc(100dvh-76px)] overflow-y-auto px-4 pt-3 pb-6 space-y-2 border-t ${darkHeader ? 'bg-[#031F1A]/95 backdrop-blur-xl border-[#D6B46A]/20 text-[#F5F0E6]' : 'bg-[#FAF7F0]/98 backdrop-blur-xl border-[#063C32]/10 text-[#141917]'}`}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsDemoModalOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-[#D6B46A]/20 border border-[#D6B46A]/45 rounded-xl text-xs font-bold text-[#D6B46A]"
            >
              <Sparkles className="w-4 h-4" />
              Switch Demo Role
            </button>

            <div className="pt-2 space-y-1 text-sm font-semibold">
              <button onClick={() => scrollToSection('hero')} className="block w-full text-left py-2 px-2 rounded-lg hover:bg-white/5">Home</button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left py-2 px-2 rounded-lg hover:bg-white/5">How It Works</button>
              <button onClick={() => scrollToSection('explore-stalls')} className="block w-full text-left py-2 px-2 rounded-lg hover:bg-white/5">Explore Stalls</button>
              <button onClick={() => scrollToSection('pricing-plans')} className="block w-full text-left py-2 px-2 rounded-lg hover:bg-white/5">Subscription Plans</button>
              <button onClick={() => scrollToSection('stall-owners')} className="block w-full text-left py-2 px-2 rounded-lg hover:bg-white/5">For Stall Owners</button>
            </div>

            {isAuthenticated ? (
              <div className="pt-3 border-t border-white/10 space-y-1.5">
                <p className="text-[11px] uppercase tracking-widest opacity-60 px-2">
                  {user?.fullName} • {role?.replace('ROLE_', '')}
                </p>
                {role === 'ROLE_CUSTOMER' && (
                  <>
                    <Link to="/customer/dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm font-bold">My Pass Dashboard</Link>
                    <Link to="/customer/explore" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm">Discover Stalls</Link>
                    <Link to="/customer/plans" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm">Plans</Link>
                    <Link to="/customer/history" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm">Activity</Link>
                  </>
                )}
                {role === 'ROLE_OWNER' && (
                  <>
                    <Link to="/owner/dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm font-bold">POS Dashboard</Link>
                    <Link to="/owner/plans" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm">Manage Plans</Link>
                    <Link to="/owner/settings" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm">Stall Settings</Link>
                  </>
                )}
                {role === 'ROLE_ADMIN' && (
                  <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 px-2 text-sm font-bold">Admin Console</Link>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left py-2 px-2 text-sm text-rose-400 font-semibold"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="pt-3 grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 text-xs font-bold rounded-xl border border-[#D6B46A]/35"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 text-xs font-extrabold rounded-xl bg-[#D6B46A] text-[#031F1A]"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <DemoSwitcherModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </>
  );
};
