import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home,
  FileText,
  Users,
  BarChart3,
  Settings,
  BookOpen,
  GraduationCap,
  Shield,
  Calendar,
  Notebook,
} from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }, [isOpen]);

  const getNavigationItems = () => {
    const baseItems = [{ id: 'dashboard', label: 'Dashboard', icon: Home }];

    switch (user?.role) {
      case 'teacher':
      case 'hod':
      case 'exam_officer':
        return [
          ...baseItems,
          { id: 'exams', label: 'Exams', icon: FileText },
          { id: 'questions', label: 'Question Bank', icon: BookOpen },
          { id: 'grading', label: 'Grading', icon: GraduationCap },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'student', label: 'Student Center', icon: Notebook },
        ];
      case 'student':
        return [
          ...baseItems,
          { id: 'exams', label: 'My Exams', icon: FileText },
          { id: 'results', label: 'Results', icon: BarChart3 },
          { id: 'schedule', label: 'Schedule', icon: Calendar },
        ];
      case 'principal':
        return [
          ...baseItems,
          { id: 'analytics', label: 'School Analytics', icon: BarChart3 },
          { id: 'teachers', label: 'Teachers', icon: Users },
          { id: 'integrity', label: 'Exam Integrity', icon: Shield },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'parent':
        return [
          ...baseItems,
          { id: 'child-progress', label: 'Child Progress', icon: BarChart3 },
          { id: 'results', label: 'Results', icon: FileText },
          { id: 'communication', label: 'Communication', icon: Users },
        ];
      default:
        return baseItems;
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <nav className="h-full flex flex-col">
      <ul className="space-y-2 p-4 overflow-y-auto flex-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <li key={item.id}>
              <button
                onClick={() => {
                  onViewChange(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-green-100 to-blue-100 text-green-700 border border-green-200'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-green-600' : 'text-gray-500'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
