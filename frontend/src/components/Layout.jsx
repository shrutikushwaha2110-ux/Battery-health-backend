import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import useAuthStore from '../store/authStore';
import { useState } from 'react';

export const Header = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-primary border-b border-slate-700 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">🔋</span>
            </div>
            <h1 className="text-xl font-bold text-white hidden sm:block">
              Battery Monitor
            </h1>
          </Link>

          {user && (
            <div className="flex-1 flex items-center justify-end gap-3 sm:gap-4">
              <span className="text-slate-300 text-sm sm:text-base hidden sm:block">
                Welcome, <strong>{user.username}</strong>
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-danger hover:bg-red-700 text-white rounded-lg transition-colors text-sm sm:text-base font-medium"
                title="Click to logout"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export const Sidebar = ({ children }) => {
  return (
    <div className="flex-1">
      {children}
    </div>
  );
};
