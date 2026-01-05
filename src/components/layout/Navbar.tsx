import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth';
import { LogOut, User as UserIcon } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="w-full">
      {/* Top bar */}
      <div className="bg-secondary text-white py-2 px-4 flex justify-between items-center text-xs">
        <div className="flex gap-4">
          <span>Call us +971 4 263 7073</span>
          <span>info@sancouae.com</span>
        </div>
        <div className="hidden md:block">
          Sanco Environmental Services - Admin Portal
        </div>
      </div>

      {/* Main header */}
      <div className="bg-primary text-white py-4 px-6 flex justify-between items-center shadow-md">
        <Link to={user ? "/dashboard" : "/"} className="flex flex-col">
          <span className="text-2xl font-bold italic leading-tight">SANCO</span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-90">
            Environmental Services
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <div className="hidden lg:flex items-center gap-6 font-medium text-sm">
            {user ? (
              <Link to="/dashboard" className="hover:text-secondary transition-colors text-secondary">Dashboard</Link>
            ) : (
              <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
            )}
            <Link to="#" className="hover:text-secondary transition-colors">About Us</Link>
            <Link to="#" className="hover:text-secondary transition-colors">Services</Link>
            <Link to="#" className="hover:text-secondary transition-colors">Products</Link>
            <Link to="#" className="hover:text-secondary transition-colors">Contact Us</Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm bg-secondary/20 px-3 py-1.5 rounded border border-secondary/30">
                  <UserIcon size={16} className="text-secondary" />
                  <span className="font-medium">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-secondary"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-secondary hover:bg-opacity-90 text-white px-5 py-2 rounded font-bold text-sm transition-all shadow-lg"
              >
                ADMIN LOGIN
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

