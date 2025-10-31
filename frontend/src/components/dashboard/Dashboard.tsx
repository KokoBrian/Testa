// Dashboard.tsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useExam } from '../../contexts/ExamContext';
import { TeacherDashboard } from './TeacherDashboard';
import { StudentDashboard } from './StudentDashboard';
import { PrincipalDashboard } from './PrincipalDashboard';
import { LoadingSpinner } from '../common/LoadingSpinner';

export function Dashboard() {
  const { user } = useAuth();
  const { getAnalytics } = useExam();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        await getAnalytics();
      } catch (err) {
        console.error('Analytics fetch failed:', err);
        setError('Failed to load dashboard data.');
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, [getAnalytics]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user || !user.role) {
    return (
      <div className="text-center py-12 text-red-500">
        User data not found. Please re-login or contact support.
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        {error}
      </div>
    );
  }

  console.log('User role:', user.role);

  switch (user.role.toLowerCase()) {
    case 'teacher':
    case 'hod':
    case 'exam_officer':
      return <TeacherDashboard />;
    case 'student':
      return <StudentDashboard />;
    case 'principal':
      return <PrincipalDashboard />;
    default:
      return (
        <div className="text-center py-12 text-gray-500">
          No dashboard available for role: <strong>{user.role}</strong>
        </div>
      );
  }
}
