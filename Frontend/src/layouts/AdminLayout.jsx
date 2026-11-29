/**
 * CitizenQueue - Institutional Administrative Layout
 *
 * Full-width, executive staff-facing navigation shell with:
 * - Fluid full-width header utilizing available horizontal space cleanly
 * - Sleek top-bar navigation links with teal active underline indicator (zero spillover)
 * - Compact Staff Profile dropdown (role badge, Staff ID, Student View switch, Sign Out)
 * - Seamless responsive layout across mobile (<768px), tablet/small laptop (768–1279px), and desktop (1280px+)
 */

import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FileText,
  ShoppingBag,
  CalendarCheck,
  Clock,
  ArrowLeft,
  Menu,
  X,
  Shield,
  KeyRound,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Convert full institutional staff roles into concise badges that fit cleanly on the navbar
 */
const getShortRole = (role) => {
  if (!role) return 'Staff';
  const lower = role.toLowerCase();

  if (lower.includes('admissions') || lower.includes('placement')) return 'Admissions';
  if (lower.includes('senior housemaster') || lower.includes('senior housemistress')) return 'Sr. Housemaster';
  if (lower.includes('housemaster') || lower.includes('housemistress')) return 'Housemaster';
  if (lower.includes('registrar')) return 'Registrar';
  if (lower.includes('assistant head') || lower.includes('asst. head')) return 'Asst. Head';
  if (lower.includes('verification') || lower.includes('document')) return 'Verifier';
  if (lower.includes('principal') || lower.includes('headmaster') || lower.includes('headmistress')) return 'Headmaster';
  if (lower.includes('bursar') || lower.includes('finance')) return 'Bursar';
  if (lower.includes('nurse') || lower.includes('health') || lower.includes('medical')) return 'Health Officer';
  if (lower.includes('academic')) return 'Academic Officer';
  if (lower.includes('library')) return 'Library Officer';
  if (lower.includes('collection')) return 'Collection Desk';
  if (lower.includes('admin')) return 'School Admin';

  const firstPart = role.split(/[/&]/)[0].trim();
  if (firstPart.length > 14) {
    return firstPart.slice(0, 13) + '…';
  }
  return firstPart || 'Staff';
};

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, isSchoolManager, loginAsCitizen, logout } = useAuth();

  const [mobileAdminNavOpen, setMobileAdminNavOpen] = useState(false);
  const [staffMenuOpen, setStaffMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const staffDropdownRef = useRef(null);

  // Subtle scroll-aware depth
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileAdminNavOpen(false);
    setStaffMenuOpen(false);
  }, [location.pathname]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (staffDropdownRef.current && !staffDropdownRef.current.contains(e.target)) {
        setStaffMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileAdminNavOpen(false);
        setStaffMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Students', path: '/admin/students', icon: Users },
    { name: 'Document Verification', path: '/admin/documents', icon: FileText },
    { name: 'Prospectus', path: '/admin/prospectus', icon: ShoppingBag },
    { name: 'Appointments', path: '/admin/appointments', icon: CalendarCheck },
    { name: 'Capacity', path: '/admin/availability', icon: Clock },
    ...(isSchoolManager ? [{ name: 'Staff & Key', path: '/admin/staff', icon: KeyRound }] : [])
  ];

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const handleSignOut = async () => {
    setMobileAdminNavOpen(false);
    setStaffMenuOpen(false);
    await logout();
    navigate('/login');
  };

  const schoolLabel =
    currentUser?.institutionName || currentUser?.schoolName || 'Achimota Senior High School';
  const staffName = currentUser?.name || 'Staff Member';
  const staffRoleLabel = getShortRole(currentUser?.designation || currentUser?.role);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans antialiased">

      {/* Admin Sticky Top Header — Full-Width Fluid Container */}
      <header
        className={`bg-cqNavy-950/95 backdrop-blur-xl text-white border-b sticky top-0 z-30 transition-all duration-300 ${
          isScrolled
            ? 'border-cqNavy-800 shadow-[0_10px_30px_-10px_rgba(2,6,23,0.5)]'
            : 'border-cqNavy-800/80 shadow-md'
        }`}
      >
        {/* Main Row */}
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <div className="flex items-center justify-between gap-4 h-16 sm:h-[68px]">
            
            {/* Left: Admin Brand & Institution Indicator */}
            <Link
              to="/admin"
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cqTeal-400/50 rounded-2xl"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-cqNavy-800 to-cqNavy-900 text-cqTeal-400 border border-white/10 ring-1 ring-inset ring-white/5 flex items-center justify-center shadow-md group-hover:-translate-y-0.5 transition-all duration-200 shrink-0">
                <Shield size={18} className="group-hover:scale-105 transition-transform" />
              </div>
              <div className="min-w-0 leading-tight">
                <span className="block font-black text-lg sm:text-[19px] tracking-[-0.025em] text-white">
                  Citizen<span className="text-cqTeal-400">Queue</span>
                </span>
                <p className="text-[11px] font-medium text-slate-400 mt-0.5 hidden sm:block truncate max-w-[165px] lg:max-w-[240px] xl:max-w-[175px] 2xl:max-w-[230px]">
                  {schoolLabel}
                </p>
              </div>
            </Link>

            {/* Subtle Vertical Divider (Desktop xl+) */}
            <div className="hidden xl:block h-7 w-px bg-white/10 shrink-0" aria-hidden="true" />

            {/* Center: Sleek Inline Top-Bar Navigation Links (Desktop xl+) */}
            <nav
              aria-label="Administrator navigation"
              className="hidden xl:flex flex-1 items-center justify-center gap-1 2xl:gap-2 min-w-0 h-full"
            >
              {navItems.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`group relative flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-2 rounded-lg text-[12.5px] 2xl:text-[13px] transition-all duration-200 whitespace-nowrap ${
                      active
                        ? 'text-white font-semibold bg-white/[0.08]'
                        : 'text-slate-300/90 font-medium hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <Icon
                      size={14}
                      className={`shrink-0 transition-colors duration-200 ${
                        active ? 'text-cqTeal-400' : 'text-slate-400 group-hover:text-cqTeal-300'
                      }`}
                    />
                    <span>{item.name}</span>

                    {/* Crisp Teal Active Bottom Bar */}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-2.5 right-2.5 -bottom-[15px] sm:-bottom-[17px] h-[2.5px] rounded-full bg-cqTeal-400 shadow-[0_0_8px_rgba(45,212,191,0.65)]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Compact Staff Profile Dropdown + Mobile Hamburger */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Staff Account Dropdown (sm+) */}
              <div className="relative hidden sm:block" ref={staffDropdownRef}>
                <button
                  type="button"
                  onClick={() => setStaffMenuOpen((prev) => !prev)}
                  className={`flex items-center gap-2.5 p-1.5 pl-2 pr-2.5 rounded-xl border transition-all duration-200 active:scale-[0.98] ${
                    staffMenuOpen
                      ? 'bg-cqNavy-800 border-cqNavy-700 ring-2 ring-cqTeal-400/20'
                      : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/15'
                  }`}
                  aria-expanded={staffMenuOpen}
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cqTeal-500/25 to-cqTeal-600/15 border border-cqTeal-400/30 text-cqTeal-300 flex items-center justify-center font-black text-xs shrink-0">
                    {staffName[0]?.toUpperCase() || 'S'}
                  </div>
                  <div className="text-left leading-tight max-w-[125px] 2xl:max-w-[155px]">
                    <p className="text-xs font-bold text-white truncate">
                      {staffName}
                    </p>
                    <p className="text-[10px] font-semibold text-cqTeal-300/90 truncate mt-0.5">
                      {staffRoleLabel}
                    </p>
                  </div>
                  <ChevronDown
                    size={14}
                    className={`text-slate-400 transition-transform duration-200 shrink-0 ${
                      staffMenuOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>

                {/* Staff Dropdown Panel */}
                {staffMenuOpen && (
                  <div className="absolute right-0 mt-2.5 w-64 bg-cqNavy-900/98 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-12px_rgba(2,6,23,0.65)] border border-cqNavy-700/90 ring-1 ring-white/5 p-1.5 z-50 animate-fade-in">
                    <div className="px-3 py-2.5 mb-1 rounded-xl bg-cqNavy-950/70 border border-cqNavy-800 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] uppercase font-extrabold tracking-wider text-cqTeal-300 bg-cqTeal-500/10 border border-cqTeal-400/20 px-1.5 py-0.5 rounded">
                          {staffRoleLabel}
                        </span>
                        {currentUser?.staffId && (
                          <span className="text-[10px] font-mono text-slate-400">
                            {currentUser.staffId}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-white truncate pt-0.5">
                        {staffName}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {schoolLabel}
                      </p>
                    </div>

                    <div className="py-1 border-b border-cqNavy-800">
                      <Link
                        to="/dashboard"
                        onClick={() => {
                          setStaffMenuOpen(false);
                          loginAsCitizen();
                        }}
                        className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/[0.07] flex items-center gap-2.5 transition-colors"
                      >
                        <ArrowLeft size={14} className="text-cqTeal-400" />
                        <span>Switch to Student View</span>
                      </Link>
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-rose-300 hover:text-rose-200 hover:bg-rose-500/15 flex items-center gap-2.5 transition-colors"
                      >
                        <LogOut size={14} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Nav Toggle (< md) */}
              <button
                type="button"
                onClick={() => setMobileAdminNavOpen(!mobileAdminNavOpen)}
                className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-all duration-200 active:scale-95 ${
                  mobileAdminNavOpen
                    ? 'bg-cqNavy-800 text-white border-cqNavy-700 shadow-inner'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border-white/10'
                }`}
                aria-expanded={mobileAdminNavOpen}
                aria-label="Toggle admin navigation"
              >
                {mobileAdminNavOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Tablet & Small Laptop Clean Sub-Navigation Bar (768px – 1279px) */}
        <div className="hidden md:block xl:hidden border-t border-white/[0.08] bg-cqNavy-950/70">
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-none">
            <nav
              aria-label="Administrator tablet navigation"
              className="flex items-center justify-between gap-1 min-w-max py-1.5"
            >
              {navItems.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`group relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-200 whitespace-nowrap ${
                      active
                        ? 'text-white font-semibold bg-white/[0.09]'
                        : 'text-slate-300 font-medium hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <Icon
                      size={14}
                      className={`shrink-0 ${
                        active ? 'text-cqTeal-400' : 'text-slate-400 group-hover:text-cqTeal-300'
                      }`}
                    />
                    <span>{item.name}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-2.5 right-2.5 -bottom-1.5 h-[2px] rounded-full bg-cqTeal-400"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Navigation Drawer (< 768px) */}
        {mobileAdminNavOpen && (
          <div className="md:hidden bg-cqNavy-900/98 backdrop-blur-xl border-t border-cqNavy-800 px-4 py-4 space-y-3 animate-fade-in shadow-[0_20px_50px_-12px_rgba(2,6,23,0.5)]">
            <div className="pb-3 border-b border-cqNavy-800 text-xs text-slate-300 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-block text-[9px] uppercase font-extrabold tracking-wider text-cqTeal-300 bg-cqNavy-800 px-2 py-0.5 rounded border border-cqNavy-700">
                  {staffRoleLabel}
                </span>
                <p className="font-bold text-white text-xs mt-1 truncate">
                  {staffName}
                </p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  {schoolLabel}
                </p>
              </div>
              <span className="text-slate-300 text-[11px] font-mono bg-cqNavy-800 px-2.5 py-1 rounded-lg border border-cqNavy-700 shrink-0">
                {currentUser?.staffId || 'Staff Terminal'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileAdminNavOpen(false)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-white/[0.1] text-white font-bold border border-cqTeal-400/30 shadow-xs'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent'
                    }`}
                  >
                    <Icon size={15} className={`shrink-0 ${active ? 'text-cqTeal-400' : 'text-slate-400'}`} />
                    <span className="truncate">{item.name}</span>
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-cqNavy-800 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Link
                to="/dashboard"
                onClick={() => {
                  setMobileAdminNavOpen(false);
                  loginAsCitizen();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-white bg-cqNavy-800 rounded-xl hover:bg-cqNavy-700 border border-cqNavy-700 transition-colors"
              >
                <ArrowLeft size={13} className="text-cqTeal-400" />
                <span>Return to Student View</span>
              </Link>

              <button
                type="button"
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-rose-300 bg-rose-950/40 hover:bg-rose-950/70 border border-rose-800/50 rounded-xl transition-colors"
              >
                <LogOut size={13} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Admin Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Outlet />
      </main>

      {/* Admin Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 CitizenQueue - Institutional Admission Orchestration Desk</p>
          <div className="flex items-center gap-4 text-slate-500">
            <span>Official Ghana Education Service (GES) Compliant</span>
            <span>•</span>
            <span className="text-emerald-700 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Desk Connected
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
