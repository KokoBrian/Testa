import React, { useState } from 'react';
import { Navigation } from './Navigation';
import { Header } from './Header';

interface AppLayoutProps {
  currentView: string;
  onViewChange: (view: string) => void;
  children: React.ReactNode;
}

export function AppLayout({ currentView, onViewChange, children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header - pass toggleSidebar for hamburger */}
      <Header onToggleSidebar={toggleSidebar} />

      <div className="flex flex-1 overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        <div
          className={`fixed inset-0 z-50 flex md:hidden transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          aria-hidden={!sidebarOpen}
        >
          <div
            className="fixed inset-0 bg-black bg-opacity-30"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar overlay"
          />
          <div className="relative w-64 bg-white border-r border-gray-200 z-50 shadow-xl">
            <Navigation
              currentView={currentView}
              onViewChange={(view) => {
                onViewChange(view);
                setSidebarOpen(false);
              }}
            />
          </div>
        </div>

        {/* Desktop Sidebar */}
        <div className="hidden md:block md:fixed md:inset-y-0 md:w-64 md:border-r md:bg-white md:z-40">
          <Navigation currentView={currentView} onViewChange={onViewChange} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col md:ml-64 overflow-hidden">
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
