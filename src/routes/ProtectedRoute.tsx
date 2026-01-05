import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/features/auth';

export const ProtectedRoute = () => {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};


