import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';

interface AdminRouteProps {
  children: ReactNode;
}

function ForbiddenPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-semibold text-red-400">403 — Forbidden</h1>
      <p className="text-sm text-slate-400">You do not have permission to access this page.</p>
    </div>
  );
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const { user, token } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!user || (user.role as Role) !== 'ADMIN') {
    return <ForbiddenPage />;
  }

  return <>{children}</>;
}

