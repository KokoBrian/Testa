import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Bell, User, LogOut, School, Menu } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar?: () => void;
  sidebarOpen?: boolean; // new prop for aria-expanded
}

export function Header({ onToggleSidebar, sidebarOpen = false }: HeaderProps) {
  const { user, school, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile hamburger button */}
          {onToggleSidebar && (
            <button
              className="md:hidden p-2 mr-4 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
              aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
              aria-expanded={sidebarOpen}
              onClick={onToggleSidebar}
              type="button"
            >
              <Menu className="h-6 w-6" />
            </button>
          )}

          {/* Logo and School */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-green-600 to-red-600 p-2 rounded-lg">
                <School className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Gradia</h1>
                <p className="text-xs text-gray-500">{school?.name}</p>
              </div>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button
              className="p-2 text-gray-400 hover:text-gray-500 relative"
              aria-label="Notifications"
              type="button"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white"></span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              aria-label="Logout"
              type="button"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
