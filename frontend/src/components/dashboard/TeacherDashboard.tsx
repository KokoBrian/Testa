import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useExam } from '../../contexts/ExamContext';
import { SubjectAnalysis } from '../analytics/SubjectAnalysis';
import { 
  FileText, 
  Users, 
  BarChart3, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  Plus,
  TrendingUp,
  BookOpen
} from 'lucide-react';

export function TeacherDashboard() {
  const { user } = useAuth();
  const { analytics } = useExam();
  const [showSubjectAnalysis, setShowSubjectAnalysis] = React.useState(false);
  const [selectedSubject, setSelectedSubject] = React.useState('Mathematics');
  const [selectedClass, setSelectedClass] = React.useState('Form 2A');

  if (showSubjectAnalysis) {
    return (
      <div className="space-y-4 px-2 sm:px-4">
        <button
          onClick={() => setShowSubjectAnalysis(false)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Dashboard
        </button>
        <SubjectAnalysis subject={selectedSubject} className={selectedClass} />
      </div>
    );
  }

  const stats = [
    {
      title: 'Active Exams',
      value: '3',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+2 this week'
    },
    {
      title: 'Students',
      value: '124',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '4 classes'
    },
    {
      title: 'Avg. Score',
      value: '72%',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+5% from last month'
    },
    {
      title: 'Pending Grading',
      value: '15',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      change: 'Due in 2 days'
    }
  ];

  const recentExams = [
    {
      id: '1',
      title: 'Mathematics Form 4 - Algebra',
      class: 'Form 4A',
      date: '2024-01-15',
      status: 'completed',
      studentsCount: 42,
      avgScore: 74
    },
    {
      id: '2',
      title: 'Physics - Waves and Sound',
      class: 'Form 4B',
      date: '2024-01-12',
      status: 'grading',
      studentsCount: 38,
      avgScore: null
    },
    {
      id: '3',
      title: 'Mathematics - Geometry',
      class: 'Form 3A',
      date: '2024-01-10',
      status: 'scheduled',
      studentsCount: 35,
      avgScore: null
    }
  ];

  return (
    <div className="space-y-6 px-2 sm:px-4">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-4 sm:p-6 text-white">
        <h1 className="text-xl sm:text-2xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-green-100 mb-4 text-sm sm:text-base">Here's what's happening with your classes today.</p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all">
            <Plus className="h-4 w-4" />
            <span>Create New Exam</span>
          </button>
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all">
            <BarChart3 className="h-4 w-4" />
            <span>View Analytics</span>
          </button>
          <button
            onClick={() => setShowSubjectAnalysis(true)}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all"
          >
            <BookOpen className="h-4 w-4" />
            <span>Subject Analysis</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
<div className="overflow-x-auto">
  <div className="inline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 min-w-[280px]">
    {stats.map((stat, index) => {
      const Icon = stat.icon;
      return (
        <div
          key={index}
          className="bg-white rounded-lg p-4 sm:p-6 border border-gray-200 hover:shadow-lg transition-shadow min-w-[220px]"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1 truncate">{stat.title}</p>
              <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1 truncate">{stat.change}</p>
            </div>
            <div className={`${stat.bgColor} p-3 rounded-full flex-shrink-0`}>
              <Icon className={`h-6 w-6 ${stat.color}`} />
            </div>
          </div>
        </div>
      );
    })}
  </div>
</div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Recent Exams */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Exams</h3>
          <div className="space-y-4">
            {recentExams.map((exam) => (
              <div key={exam.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{exam.title}</h4>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 mt-1">
                    <span className="text-sm text-gray-500">{exam.class}</span>
                    <span className="text-sm text-gray-500">{exam.studentsCount} students</span>
                    <span className="text-sm text-gray-500">{exam.date}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3 mt-2 sm:mt-0">
                  {exam.avgScore && (
                    <span className="text-sm font-medium text-gray-900">{exam.avgScore}%</span>
                  )}
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    exam.status === 'completed' ? 'bg-green-100 text-green-700' :
                    exam.status === 'grading' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {exam.status === 'completed' ? 'Completed' :
                     exam.status === 'grading' ? 'Grading' : 'Scheduled'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject Performance */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h3>
          <div className="space-y-4">
            {analytics?.subjectPerformance.map((subject, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-gray-50 p-2 rounded-lg cursor-pointer transition-colors"
                   onClick={() => {
                     setSelectedSubject(subject.subject);
                     setShowSubjectAnalysis(true);
                   }}>
                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{subject.subject}</span>
                    <div className="flex items-center space-x-2 mt-1 sm:mt-0">
                      <span className="text-sm text-gray-600">{subject.averageScore}%</span>
                      <TrendingUp className={`h-4 w-4 ${subject.improvement >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${subject.averageScore}%` }}
                    ></div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between mt-1">
                    <span className="text-xs text-gray-500">Pass Rate: {subject.passRate}%</span>
                    <span className={`text-xs ${subject.improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {subject.improvement >= 0 ? '+' : ''}{subject.improvement}%
                    </span>
                  </div>
                </div>
              </div>
            )) || []}
            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowSubjectAnalysis(true)}
                className="w-full text-center text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                View Detailed Subject Analysis →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Insights & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-medium text-blue-900">Strength Identified</h4>
                <p className="text-sm text-blue-700 mt-1">
                  Students are performing exceptionally well in Kiswahili essays. Consider sharing teaching methods with colleagues.
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-orange-600 mt-1" />
              <div>
                <h4 className="font-medium text-orange-900">Area for Improvement</h4>
                <p className="text-sm text-orange-700 mt-1">
                  Mathematics scores show declining trend in algebra. Recommend additional practice sessions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}