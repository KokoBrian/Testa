import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { PerformanceCharts } from '../charts/PerformanceCharts';
import { 
  FileText, 
  BarChart3, 
  Calendar, 
  Trophy,
  Clock,
  CheckCircle,
  Target,
  BookOpen
} from 'lucide-react';

export function StudentDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Upcoming Exams',
      value: '2',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: 'Next: Mathematics'
    },
    {
      title: 'Current Grade',
      value: 'B+',
      icon: Trophy,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: 'Class rank: 8/42'
    },
    {
      title: 'Completed',
      value: '12',
      icon: CheckCircle,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: 'This term'
    },
    {
      title: 'Study Time',
      value: '2.5h',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      change: 'Daily average'
    }
  ];

  const upcomingExams = [
    {
      id: '1',
      subject: 'Mathematics',
      topic: 'Quadratic Equations',
      date: '2024-01-20',
      time: '09:00 AM',
      duration: '2 hours',
      type: 'CAT'
    },
    {
      id: '2',
      subject: 'English',
      topic: 'Composition & Grammar',
      date: '2024-01-22',
      time: '02:00 PM',
      duration: '1.5 hours',
      type: 'Assignment'
    }
  ];

  const recentResults = [
    {
      subject: 'Kiswahili',
      score: 78,
      grade: 'B+',
      date: '2024-01-15',
      trend: 'up'
    },
    {
      subject: 'Physics',
      score: 72,
      grade: 'B',
      date: '2024-01-12',
      trend: 'stable'
    },
    {
      subject: 'Chemistry',
      score: 68,
      grade: 'B-',
      date: '2024-01-10',
      trend: 'down'
    }
  ];

  const studyGoals = [
    {
      subject: 'Mathematics',
      current: 68,
      target: 75,
      progress: 85
    },
    {
      subject: 'English',
      current: 72,
      target: 78,
      progress: 92
    },
    {
      subject: 'Sciences',
      current: 65,
      target: 70,
      progress: 78
    }
  ];

  // Mock performance data for charts
  const performanceData = [
    {
      term: 'Term 1',
      average: 68,
      subjects: {
        'Mathematics': 72,
        'English': 65,
        'Kiswahili': 70,
        'Physics': 68,
        'Chemistry': 64,
        'Biology': 71,
        'Geography': 69,
        'History': 66
      }
    },
    {
      term: 'Term 2',
      average: 71,
      subjects: {
        'Mathematics': 75,
        'English': 68,
        'Kiswahili': 73,
        'Physics': 70,
        'Chemistry': 67,
        'Biology': 74,
        'Geography': 72,
        'History': 69
      }
    },
    {
      term: 'Term 3',
      average: 74,
      subjects: {
        'Mathematics': 78,
        'English': 72,
        'Kiswahili': 76,
        'Physics': 73,
        'Chemistry': 70,
        'Biology': 77,
        'Geography': 75,
        'History': 71
      }
    }
  ];

  return (
    <div className="space-y-6 px-2 sm:px-4">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 sm:p-6 text-white">
        <h1 className="text-xl sm:text-2xl font-bold mb-2">Hello, {user?.name}!</h1>
        <p className="text-blue-100 mb-4 text-sm sm:text-base">Ready to excel in your studies? Let's make today count!</p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all">
            <BookOpen className="h-4 w-4" />
            <span>Start Studying</span>
          </button>
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all">
            <BarChart3 className="h-4 w-4" />
            <span>View Progress</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="overflow-x-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 min-w-[320px]">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-4 sm:p-6 border border-gray-200 hover:shadow-lg transition-shadow min-w-[220px]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-full`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Upcoming Exams */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Exams</h3>
          <div className="space-y-4">
            {upcomingExams.map((exam) => (
              <div key={exam.id} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{exam.subject}</h4>
                    <p className="text-sm text-gray-600 mt-1">{exam.topic}</p>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 mt-2">
                      <span className="text-sm text-gray-500 flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {exam.date}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {exam.time}
                      </span>
                    </div>
                  </div>
                  <div className="text-right mt-2 sm:mt-0">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                      {exam.type}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{exam.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Results */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Results</h3>
          <div className="space-y-4">
            {recentResults.map((result, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{result.subject}</h4>
                  <p className="text-sm text-gray-500">{result.date}</p>
                </div>
                <div className="flex items-center space-x-3 mt-2 sm:mt-0">
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{result.score}%</p>
                    <p className="text-sm text-gray-500">{result.grade}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    result.trend === 'up' ? 'bg-green-400' :
                    result.trend === 'down' ? 'bg-red-400' :
                    'bg-gray-400'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Charts */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Academic Performance Analysis</h2>
        <PerformanceCharts data={performanceData} currentTerm="Term 3" />
      </div>

      {/* Study Goals */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Study Goals Progress</h3>
        <div className="space-y-6">
          {studyGoals.map((goal, index) => (
            <div key={index} className="space-y-2">
              <div className="flex flex-col sm:flex-row items-center justify-between">
                <span className="font-medium text-gray-900">{goal.subject}</span>
                <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                  <span className="text-sm text-gray-600">{goal.current}%</span>
                  <Target className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-blue-600 font-medium">{goal.target}%</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-400 to-purple-500 h-3 rounded-full transition-all duration-500 relative"
                  style={{ width: `${goal.progress}%` }}
                >
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row justify-between text-xs text-gray-500 mt-1">
                <span>Current: {goal.current}%</span>
                <span className="font-medium">{goal.progress}% to goal</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}