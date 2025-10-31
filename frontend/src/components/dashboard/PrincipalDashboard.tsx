import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useExam } from '../../contexts/ExamContext';
import { 
  Users, 
  BarChart3, 
  Shield, 
  TrendingUp,
  Award,
  AlertTriangle,
  CheckCircle,
  School
} from 'lucide-react';

export function PrincipalDashboard() {
  const { user, school } = useAuth();
  const { analytics } = useExam();

  const schoolStats = [
    {
      title: 'Total Students',
      value: school?.students.toString() || '850',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+25 this term'
    },
    {
      title: 'Teaching Staff',
      value: school?.teachers.toString() || '45',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '3 new hires'
    },
    {
      title: 'School Average',
      value: '74%',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+3% from last term'
    },
    {
      title: 'Exam Integrity',
      value: '96%',
      icon: Shield,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: 'Excellent rating'
    }
  ];

  const classPerformance = [
    { class: 'Form 4A', average: 78, students: 42, trend: 'up' },
    { class: 'Form 4B', average: 74, students: 38, trend: 'up' },
    { class: 'Form 4C', average: 71, students: 40, trend: 'stable' },
    { class: 'Form 3A', average: 76, students: 45, trend: 'up' },
    { class: 'Form 3B', average: 68, students: 41, trend: 'down' }
  ];

  const teacherPerformance = [
    { name: 'Jane Wanjiku', subject: 'Mathematics', classes: 4, average: 82, satisfaction: 4.8 },
    { name: 'David Mwangi', subject: 'English', classes: 3, average: 78, satisfaction: 4.6 },
    { name: 'Sarah Akinyi', subject: 'Chemistry', classes: 5, average: 76, satisfaction: 4.7 },
    { name: 'Peter Kiprotich', subject: 'Physics', classes: 3, average: 75, satisfaction: 4.5 }
  ];

  const alerts = [
    {
      type: 'warning',
      title: 'Declining Performance',
      message: 'Form 3B Mathematics scores dropped 8% this month',
      action: 'Review with HoD'
    },
    {
      type: 'info',
      title: 'Exam Scheduling',
      message: '15 end-term exams scheduled for next week',
      action: 'Confirm resources'
    },
    {
      type: 'success',
      title: 'KCSE Preparation',
      message: 'Mock exam results show 12% improvement',
      action: 'Continue program'
    }
  ];

  return (
    <div className="space-y-6 px-2 sm:px-4">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-4 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start justify-between">
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl font-bold mb-2">Good morning, {user?.name}</h1>
            <p className="text-purple-100 mb-2">{school?.name} • {school?.county} County</p>
            <p className="text-purple-100 text-sm">Established {school?.established} • {school?.type.charAt(0).toUpperCase() + school?.type.slice(1)} School</p>
          </div>
          <div className="bg-white/20 p-3 rounded-full mt-4 sm:mt-0">
            <School className="h-8 w-8 text-white" />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6">
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all">
            <BarChart3 className="h-4 w-4" />
            <span>Detailed Analytics</span>
          </button>
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all">
            <Shield className="h-4 w-4" />
            <span>Exam Integrity</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="overflow-x-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 min-w-[320px]">
          {schoolStats.map((stat, index) => {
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Class Performance */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Class Performance Overview</h3>
          <div className="space-y-4">
            {classPerformance.map((classData, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{classData.class}</h4>
                    <p className="text-sm text-gray-500">{classData.students} students</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{classData.average}%</p>
                    <p className="text-xs text-gray-500">Average</p>
                  </div>
                  <div className={`p-1 rounded-full ${
                    classData.trend === 'up' ? 'bg-green-100' :
                    classData.trend === 'down' ? 'bg-red-100' :
                    'bg-gray-100'
                  }`}>
                    <TrendingUp className={`h-4 w-4 ${
                      classData.trend === 'up' ? 'text-green-600 rotate-0' :
                      classData.trend === 'down' ? 'text-red-600 rotate-180' :
                      'text-gray-600'
                    } transition-transform`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts & Notifications */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Priority Alerts</h3>
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div key={index} className={`p-4 rounded-lg border ${
                alert.type === 'warning' ? 'bg-orange-50 border-orange-200' :
                alert.type === 'success' ? 'bg-green-50 border-green-200' :
                'bg-blue-50 border-blue-200'
              }`}>
                <div className="flex items-start space-x-3">
                  {alert.type === 'warning' ? (
                    <AlertTriangle className="h-5 w-5 text-orange-600 mt-1" />
                  ) : alert.type === 'success' ? (
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
                  ) : (
                    <Award className="h-5 w-5 text-blue-600 mt-1" />
                  )}
                  <div className="flex-1">
                    <h4 className={`font-medium ${
                      alert.type === 'warning' ? 'text-orange-900' :
                      alert.type === 'success' ? 'text-green-900' :
                      'text-blue-900'
                    }`}>
                      {alert.title}
                    </h4>
                    <p className={`text-sm mt-1 ${
                      alert.type === 'warning' ? 'text-orange-700' :
                      alert.type === 'success' ? 'text-green-700' :
                      'text-blue-700'
                    }`}>
                      {alert.message}
                    </p>
                    <button className={`text-xs mt-2 font-medium hover:underline ${
                      alert.type === 'warning' ? 'text-orange-600' :
                      alert.type === 'success' ? 'text-green-600' :
                      'text-blue-600'
                    }`}>
                      {alert.action} →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Teacher Performance */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Teacher Performance Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Teacher</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Subject</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Classes</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Class Average</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              {teacherPerformance.map((teacher, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="font-medium text-gray-900">{teacher.name}</div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{teacher.subject}</td>
                  <td className="py-3 px-4 text-center text-gray-600">{teacher.classes}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`font-medium ${
                      teacher.average >= 80 ? 'text-green-600' :
                      teacher.average >= 70 ? 'text-blue-600' :
                      'text-orange-600'
                    }`}>
                      {teacher.average}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-yellow-400">★</span>
                      <span className="font-medium text-gray-900">{teacher.satisfaction}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}