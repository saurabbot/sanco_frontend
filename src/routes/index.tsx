import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Landing } from '../pages/Landing';
import { NotFound } from '../pages/NotFound';
import { Login } from '../pages/Login';
import { Dashboard } from '../pages/Dashboard';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from './ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <MainLayout>
        <Landing />
      </MainLayout>
    ),
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/dashboard',
        element: (
          <MainLayout>
            <Dashboard />
          </MainLayout>
        ),
      },
    ],
  },
  {
    path: '*',
    element: (
      <MainLayout>
        <NotFound />
      </MainLayout>
    ),
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
