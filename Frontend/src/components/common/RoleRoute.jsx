/**
 * CitizenQueue - Role-Based Route Guard
 * 
 * Enforces role authorization (e.g. 'admin' or 'student'/'citizen').
 * If user lacks required role, renders an access-restricted screen directing
 * them back to their authorized workspace or to the sign-in page.
 */

import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, ArrowLeft, LogIn, LayoutDashboard } from 'lucide-react';

export default function RoleRoute({ allowedRoles = [], children }) {
  const { currentUser, hasRole, isAdmin, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const currentRole = currentUser?.role || 'guest';

  // Check if role is authorized using centralized AuthContext role mapping
  // (treats school_admin, finance_officer, academic_officer, housemaster, etc. as admin staff)
  const isAuthorized = allowedRoles.some((role) => hasRole(role));

  if (!isAuthorized) {
    const requiredRoleName = allowedRoles.includes('admin')
      ? 'Institutional Administrator'
      : 'Admitted Student or Guardian';

    const handleSwitchAccount = async () => {
      if (isAuthenticated) {
        await logout();
      }
      navigate('/login');
    };

    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-amber-200">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Access Restricted to {requiredRoleName}
          </h2>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            Your current active session is signed in as{' '}
            <strong className="text-slate-900 capitalize">{currentRole}</strong> (
            {currentUser?.name || 'Visitor'}). This section requires authorization as a{' '}
            <strong>{requiredRoleName}</strong>.
          </p>

          <div className="flex flex-col gap-3">
            {isAuthenticated && (
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-cqNavy-900 text-white rounded-xl text-sm font-semibold hover:bg-cqNavy-950 transition-colors shadow-sm"
              >
                <LayoutDashboard className="w-4 h-4 text-cqTeal-400" />
                {isAdmin ? 'Return to Staff Desk' : 'Return to Student Dashboard'}
              </Link>
            )}

            <button
              type="button"
              onClick={handleSwitchAccount}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-cqTeal-600 text-white rounded-xl text-sm font-semibold hover:bg-cqTeal-700 transition-colors shadow-sm"
            >
              <LogIn className="w-4 h-4" />
              Sign In with Authorized Account
            </button>

            <Link
              to="/"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Public Portal
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children ? children : <Outlet />;
}

