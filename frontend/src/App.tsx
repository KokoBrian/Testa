import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ExamProvider } from './contexts/ExamContext';
import { LoginForm } from './components/auth/LoginForm';
import { Header } from './components/common/Header';
import { Navigation } from './components/common/Navigation';
import { Dashboard } from './components/dashboard/Dashboard';
import { ExamBuilder } from './components/exams/ExamBuilder';
import { ExamInterface } from './components/exams/ExamInterface';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { QuestionBank } from './components/questions/QuestionBank';
import { GradingDashboard } from './components/grading/GradingDashboard';
import { TermCalendar } from './components/calendar/TermCalendar';
import { LoadingSpinner } from './components/common/LoadingSpinner';

function AppContent() {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [selectedGradingExamId, setSelectedGradingExamId] = useState<string | null>(null);

  if (!user) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'exams':
        if (selectedExamId && user.role === 'student') {
          return (
            <ExamInterface 
              examId={selectedExamId} 
              onComplete={() => {
                setSelectedExamId(null);
                setCurrentView('results');
              }}
            />
          );
        }
        return user.role === 'student' ? (
          <StudentExamList onSelectExam={setSelectedExamId} />
        ) : (
          <ExamBuilder />
        );
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'questions':
        return <QuestionBank />;
      case 'grading':
        if (selectedGradingExamId) {
          return (
            <GradingDashboard 
              examId={selectedGradingExamId}
              onClose={() => setSelectedGradingExamId(null)}
            />
          );
        }
        return <GradingInterface onSelectExam={setSelectedGradingExamId} />;
      case 'students':
        return <StudentManagement />;
      case 'results':
        return <ResultsView />;
      case 'schedule':
        return <TermCalendar userRole={user.role} userId={user.id} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex h-[calc(100vh-64px)]">
        <div className="w-64 flex-shrink-0">
          <Navigation currentView={currentView} onViewChange={setCurrentView} />
        </div>
        <div className="flex-1 overflow-auto">
          <div className="p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

// Placeholder components for features not fully implemented in this MVP
function StudentExamList({ onSelectExam }: { onSelectExam: (examId: string) => void }) {
  const mockExams = [
    { id: 'exam1', title: 'Mathematics End Term', subject: 'Mathematics', date: '2024-01-20', status: 'scheduled' },
    { id: 'exam2', title: 'English CAT', subject: 'English', date: '2024-01-18', status: 'available' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Exams</h1>
      <div className="grid gap-4">
        {mockExams.map(exam => (
          <div key={exam.id} className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-semibold">{exam.title}</h3>
            <p className="text-gray-600">{exam.subject} • {exam.date}</p>
            {exam.status === 'available' && (
              <button 
                onClick={() => onSelectExam(exam.id)}
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Start Exam
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function GradingInterface({ onSelectExam }: { onSelectExam: (examId: string) => void }) {
  const mockExams = [
    { id: 'exam1', title: 'Mathematics End Term', subject: 'Mathematics', submissions: 42, graded: 35, pending: 7 },
    { id: 'exam2', title: 'English CAT', subject: 'English', submissions: 38, graded: 30, pending: 8 },
    { id: 'exam3', title: 'Physics Mid Term', subject: 'Physics', submissions: 35, graded: 20, pending: 15 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">AI-Assisted Grading</h1>
        <p className="text-purple-100">Smart grading with teacher oversight and manual review capabilities</p>
      </div>

      {/* Grading Queue */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Grading Queue</h3>
        <div className="space-y-4">
          {mockExams.map((exam) => (
            <div key={exam.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{exam.title}</h4>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-sm text-gray-500">{exam.subject}</span>
                  <span className="text-sm text-gray-500">{exam.submissions} submissions</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-green-600 font-medium">{exam.graded} graded</span>
                    {exam.pending > 0 && (
                      <span className="text-sm text-orange-600 font-medium">{exam.pending} pending</span>
                    )}
                  </div>
                  <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(exam.graded / exam.submissions) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <button
                  onClick={() => onSelectExam(exam.id)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Review Grading
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Submissions</p>
              <p className="text-2xl font-bold text-gray-900">115</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Auto-Graded</p>
              <p className="text-2xl font-bold text-green-600">85</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Need Review</p>
              <p className="text-2xl font-bold text-orange-600">30</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentManagement() {
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Student Management</h2>
      <p className="text-gray-600">Comprehensive student tracking and management</p>
      <p className="text-sm text-gray-500 mt-2">Feature coming in next release</p>
    </div>
  );
}

function ResultsView() {
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Exam Results</h2>
      <p className="text-gray-600">Detailed results with AI insights</p>
      <p className="text-sm text-gray-500 mt-2">Feature coming in next release</p>
    </div>
  );
}

function ExamSchedule() {
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Exam Schedule</h2>
      <p className="text-gray-600">Comprehensive exam scheduling system</p>
      <p className="text-sm text-gray-500 mt-2">Feature coming in next release</p>
    </div>
  );
}

function Settings() {
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Settings</h2>
      <p className="text-gray-600">System configuration and preferences</p>
      <p className="text-sm text-gray-500 mt-2">Feature coming in next release</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ExamProvider>
        <AppContent />
      </ExamProvider>
    </AuthProvider>
  );
}

export default App;