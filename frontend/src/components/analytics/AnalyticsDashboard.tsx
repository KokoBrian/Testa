import React, { useEffect } from 'react';
import { useExam } from '../../contexts/ExamContext';
import { useAuth } from '../../contexts/AuthContext';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Target,
  AlertTriangle,
  CheckCircle,
  Brain,
  Award
} from 'lucide-react';

export function AnalyticsDashboard() {
  const { analytics, getAnalytics } = useExam();
  const { user } = useAuth();

  useEffect(() => {
    getAnalytics();
  }, [getAnalytics]);

  if (!analytics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  const getPerformanceColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 70) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 70) return 'bg-blue-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
  <div className="space-y-6 px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
      <h1 className="text-xl sm:text-2xl font-bold mb-2">Analytics Dashboard</h1>
      <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
        {user?.role === 'teacher' 
          ? "Insights into your students' performance and learning progress"
          : user?.role === 'student' 
          ? 'Track your academic progress and identify areas for improvement'
          : 'Comprehensive view of school-wide academic performance'
        }
      </p>
    </div>

    {/* Key Metrics */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {[
        {
          title: 'Total Exams',
          value: analytics.examInsights.totalExams,
          info: '+8 this month',
          icon: <BarChart3 className="h-6 w-6 text-blue-600" />,
          bg: 'bg-blue-100',
          infoColor: 'text-green-600'
        },
        {
          title: 'Completion Rate',
          value: `${analytics.examInsights.completionRate}%`,
          info: '+2% improvement',
          icon: <CheckCircle className="h-6 w-6 text-green-600" />,
          bg: 'bg-green-100',
          infoColor: 'text-green-600'
        },
        {
          title: 'Integrity Score',
          value: `${analytics.examInsights.integrityScore}%`,
          info: 'Excellent',
          icon: <Award className="h-6 w-6 text-purple-600" />,
          bg: 'bg-purple-100',
          infoColor: 'text-blue-600'
        },
        {
          title: 'Avg Duration',
          value: `${analytics.examInsights.averageDuration}m`,
          info: 'Per exam',
          icon: <TrendingUp className="h-6 w-6 text-orange-600" />,
          bg: 'bg-orange-100',
          infoColor: 'text-gray-600'
        },
      ].map(({ title, value, info, icon, bg, infoColor }, i) => (
        <div key={i} className="bg-white rounded-lg p-4 sm:p-6 border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs sm:text-sm text-gray-600 mb-1">{title}</p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">{value}</p>
            <p className={`${infoColor} text-xs sm:text-sm`}>{info}</p>
          </div>
          <div className={`${bg} p-3 rounded-full ml-4 flex-shrink-0`}>
            {icon}
          </div>
        </div>
      ))}
    </div>

    {/* Subject Performance */}
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Subject Performance Overview</h3>
      <div className="space-y-6">
        {analytics.subjectPerformance.map((subject, index) => (
          <div key={index} className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h4 className="font-medium text-gray-900 mb-1 sm:mb-0">{subject.subject}</h4>
              <div className="flex items-center space-x-3">
                <span className={`font-bold text-lg ${getPerformanceColor(subject.averageScore)}`}>
                  {subject.averageScore}%
                </span>
                <div className="flex items-center space-x-1">
                  {subject.improvement >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-sm ${subject.improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {subject.improvement >= 0 ? '+' : ''}{subject.improvement}%
                  </span>
                </div>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  subject.averageScore >= 80 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                  subject.averageScore >= 70 ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                  subject.averageScore >= 60 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                  'bg-gradient-to-r from-red-400 to-red-600'
                }`}
                style={{ width: `${subject.averageScore}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-xs sm:text-sm text-gray-600">
              <span>Pass Rate: {subject.passRate}%</span>
              <span>Class Average: {subject.averageScore}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Class Comparison and Strand Analysis */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Class Comparison */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Class Performance Comparison</h3>
        <div className="space-y-3">
          {analytics.classComparison.map((classData, index) => (
            <div key={index} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                  classData.rank === 1 ? 'bg-yellow-500' :
                  classData.rank === 2 ? 'bg-gray-400' :
                  classData.rank === 3 ? 'bg-orange-600' :
                  'bg-gray-300'
                }`}>
                  {classData.rank}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{classData.class}</h4>
                  <p className="text-xs sm:text-sm text-gray-600">{classData.totalStudents} students</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold text-lg ${getPerformanceColor(classData.averageScore)}`}>
                  {classData.averageScore}%
                </p>
                <p className="text-xs sm:text-sm text-gray-500">Average</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strand Analysis */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Learning Strand Analysis</h3>
        <div className="space-y-6">
          {analytics.strandAnalysis.map((strand, index) => (
            <div key={index} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h4 className="font-medium text-gray-900 mb-1 sm:mb-0">{strand.strand}</h4>
                <span className={`font-bold text-lg ${getPerformanceColor(strand.mastery)}`}>
                  {strand.mastery}% Mastery
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${strand.mastery}%` }}
                ></div>
              </div>
              
              <div className="space-y-2 text-xs sm:text-sm">
                <div>
                  <p className="font-medium text-red-600 mb-1">Weak Areas:</p>
                  <div className="flex flex-wrap gap-1">
                    {strand.weakAreas.map((area, areaIndex) => (
                      <span key={areaIndex} className="px-2 py-1 bg-red-100 text-red-700 rounded">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="font-medium text-blue-600 mb-1">AI Recommendations:</p>
                  <ul className="space-y-1 text-gray-600">
                    {strand.recommendations.map((rec, recIndex) => (
                      <li key={recIndex} className="flex items-start space-x-2">
                        <Brain className="h-3 w-3 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Student Progress (for teachers/principals) */}
    {(user?.role === 'teacher' || user?.role === 'principal') && (
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Student Progress & Intervention</h3>
        <div className="space-y-3 sm:space-y-4">
          {analytics.studentProgress.map((student, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border border-gray-200 rounded-lg space-y-3 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {student.studentName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{student.studentName}</h4>
                  <div className="flex items-center space-x-3 text-sm">
                    <span className={`font-medium ${
                      getPerformanceColor(
                        student.overallGrade === 'A' ? 90 :
                        student.overallGrade === 'B+' ? 85 :
                        student.overallGrade === 'B' ? 75 :
                        student.overallGrade === 'B-' ? 70 :
                        student.overallGrade === 'C+' ? 65 :
                        student.overallGrade === 'C' ? 60 : 50
                      )
                    }`}>
                      Grade: {student.overallGrade}
                    </span>
                    <span className={`px-2 py-1 rounded-full font-medium ${
                      student.trend === 'improving' ? 'bg-green-100 text-green-700' :
                      student.trend === 'declining' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {student.trend}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  student.riskLevel === 'low' ? 'bg-green-100 text-green-700' :
                  student.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {student.riskLevel === 'low' ? 'On Track' :
                   student.riskLevel === 'medium' ? 'Needs Support' :
                   'At Risk'}
                </div>
                
                {student.riskLevel !== 'low' && (
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium whitespace-nowrap">
                    View Plan →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Common Issues */}
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Common Challenges & AI Insights</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Identified Issues</h4>
          <div className="space-y-3">
            {analytics.examInsights.commonIssues.map((issue, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-orange-900">{issue}</p>
                  <p className="text-xs text-orange-700 mt-1">
                    Affecting multiple students - intervention recommended
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-medium text-gray-900 mb-3">AI Recommendations</h4>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <Brain className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900">Personalized Study Plans</p>
                <p className="text-xs text-blue-700 mt-1">
                  Create individual learning paths based on performance patterns
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
              <Target className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-900">Targeted Practice Sessions</p>
                <p className="text-xs text-green-700 mt-1">
                  Focus on specific weak areas identified in analysis
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
              <Users className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-purple-900">Peer Learning Groups</p>
                <p className="text-xs text-purple-700 mt-1">
                  Group students with complementary strengths and weaknesses
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}