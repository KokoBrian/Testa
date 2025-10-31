import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Target,
  Award,
  AlertTriangle,
  BarChart3,
  Activity,
  Minus
} from 'lucide-react';

interface StudentPerformance {
  id: string;
  name: string;
  scores: { term: string; score: number; grade: string }[];
  trend: 'improving' | 'declining' | 'stable';
  trendValue: number;
  currentGrade: string;
  rank: number;
  tag: 'Consistent' | 'Improving' | 'Declining' | 'At Risk' | 'Top Performer';
}

interface ClassAnalysis {
  subject: string;
  class: string;
  termAverages: { term: string; average: number; deviation: number }[];
  gradeDistribution: { grade: string; count: number; percentage: number }[];
  students: StudentPerformance[];
  insights: string[];
}

interface SubjectAnalysisProps {
  subject?: string;
  className?: string;
}

export function SubjectAnalysis({ subject = 'Mathematics', className = 'Form 2A' }: SubjectAnalysisProps) {
  const [selectedView, setSelectedView] = useState<'overview' | 'students' | 'trends'>('overview');

  // Mock data for demonstration
  const analysisData: ClassAnalysis = {
    subject,
    class: className,
    termAverages: [
      { term: 'Term 1', average: 68.5, deviation: 12.3 },
      { term: 'Term 2', average: 71.2, deviation: 11.8 },
      { term: 'Term 3', average: 74.1, deviation: 10.9 }
    ],
    gradeDistribution: [
      { grade: 'A', count: 3, percentage: 8.1 },
      { grade: 'B+', count: 5, percentage: 13.5 },
      { grade: 'B', count: 8, percentage: 21.6 },
      { grade: 'B-', count: 7, percentage: 18.9 },
      { grade: 'C+', count: 6, percentage: 16.2 },
      { grade: 'C', count: 5, percentage: 13.5 },
      { grade: 'C-', count: 2, percentage: 5.4 },
      { grade: 'D+', count: 1, percentage: 2.7 }
    ],
    students: [
      {
        id: '1',
        name: 'Alice Wanjiku',
        scores: [
          { term: 'Term 1', score: 85, grade: 'A-' },
          { term: 'Term 2', score: 88, grade: 'A' },
          { term: 'Term 3', score: 92, grade: 'A' }
        ],
        trend: 'improving',
        trendValue: 7,
        currentGrade: 'A',
        rank: 1,
        tag: 'Top Performer'
      },
      {
        id: '2',
        name: 'John Kimani',
        scores: [
          { term: 'Term 1', score: 78, grade: 'B+' },
          { term: 'Term 2', score: 82, grade: 'A-' },
          { term: 'Term 3', score: 86, grade: 'A-' }
        ],
        trend: 'improving',
        trendValue: 8,
        currentGrade: 'A-',
        rank: 2,
        tag: 'Improving'
      },
      {
        id: '3',
        name: 'Mary Akinyi',
        scores: [
          { term: 'Term 1', score: 82, grade: 'A-' },
          { term: 'Term 2', score: 79, grade: 'B+' },
          { term: 'Term 3', score: 84, grade: 'A-' }
        ],
        trend: 'stable',
        trendValue: 2,
        currentGrade: 'A-',
        rank: 3,
        tag: 'Consistent'
      },
      {
        id: '4',
        name: 'Peter Mwangi',
        scores: [
          { term: 'Term 1', score: 65, grade: 'C+' },
          { term: 'Term 2', score: 68, grade: 'B-' },
          { term: 'Term 3', score: 75, grade: 'B' }
        ],
        trend: 'improving',
        trendValue: 10,
        currentGrade: 'B',
        rank: 15,
        tag: 'Improving'
      },
      {
        id: '5',
        name: 'Grace Njeri',
        scores: [
          { term: 'Term 1', score: 72, grade: 'B' },
          { term: 'Term 2', score: 69, grade: 'B-' },
          { term: 'Term 3', score: 65, grade: 'C+' }
        ],
        trend: 'declining',
        trendValue: -7,
        currentGrade: 'C+',
        rank: 25,
        tag: 'At Risk'
      }
    ],
    insights: [
      'Class average improved by 5.6 points from Term 1 to Term 3',
      'Standard deviation decreased, showing more consistent performance',
      '3 students (8.1%) achieved grade A in the latest term',
      'Peter Mwangi showed the highest improvement (+10 points)',
      'Grace Njeri needs intervention - declined by 7 points',
      'Only 21.6% of students achieved grade B or higher'
    ]
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'bg-green-500';
      case 'B+': case 'A-': return 'bg-green-400';
      case 'B': return 'bg-blue-500';
      case 'B-': return 'bg-blue-400';
      case 'C+': return 'bg-yellow-500';
      case 'C': return 'bg-yellow-400';
      case 'C-': return 'bg-orange-500';
      case 'D+': case 'D': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'Top Performer': return 'bg-green-100 text-green-800';
      case 'Improving': return 'bg-blue-100 text-blue-800';
      case 'Consistent': return 'bg-gray-100 text-gray-800';
      case 'Declining': return 'bg-orange-100 text-orange-800';
      case 'At Risk': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const StudentPerformanceChart = ({ student }: { student: StudentPerformance }) => {
    const maxScore = 100;
    const minScore = 0;
    const chartWidth = 120;
    const chartHeight = 40;

    const points = student.scores.map((score, index) => {
      const x = (index / (student.scores.length - 1)) * (chartWidth - 20) + 10;
      const y = chartHeight - 5 - ((score.score - minScore) / (maxScore - minScore)) * (chartHeight - 10);
      return { x, y, score: score.score };
    });

    const pathData = points.map((point, index) => 
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ');

    return (
      <svg width={chartWidth} height={chartHeight} className="inline-block">
        <path
          d={pathData}
          fill="none"
          stroke={student.trend === 'improving' ? '#10B981' : student.trend === 'declining' ? '#EF4444' : '#6B7280'}
          strokeWidth={2}
          strokeLinecap="round"
        />
        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={2}
            fill={student.trend === 'improving' ? '#10B981' : student.trend === 'declining' ? '#EF4444' : '#6B7280'}
          />
        ))}
      </svg>
    );
  };

  const ClassHeatmap = () => {
    const terms = ['Term 1', 'Term 2', 'Term 3'];
    const topStudents = analysisData.students.slice(0, 10);

    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Class Performance Heatmap</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 text-sm font-medium text-gray-700">Student</th>
                {terms.map(term => (
                  <th key={term} className="text-center py-2 px-3 text-sm font-medium text-gray-700">{term}</th>
                ))}
                <th className="text-center py-2 px-3 text-sm font-medium text-gray-700">Trend</th>
              </tr>
            </thead>
            <tbody>
              {topStudents.map(student => (
                <tr key={student.id} className="border-t border-gray-100">
                  <td className="py-2 px-3 text-sm font-medium text-gray-900">{student.name}</td>
                  {student.scores.map((score, index) => (
                    <td key={index} className="py-2 px-3 text-center">
                      <div className={`inline-block px-2 py-1 rounded text-white text-xs font-medium ${
                        score.score >= 80 ? 'bg-green-500' :
                        score.score >= 70 ? 'bg-blue-500' :
                        score.score >= 60 ? 'bg-yellow-500' :
                        score.score >= 50 ? 'bg-orange-500' :
                        'bg-red-500'
                      }`}>
                        {score.score}%
                      </div>
                    </td>
                  ))}
                  <td className="py-2 px-3 text-center">
                    <div className="flex items-center justify-center">
                      {student.trend === 'improving' ? (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      ) : student.trend === 'declining' ? (
                        <TrendingDown className="h-4 w-4 text-red-500" />
                      ) : (
                        <Minus className="h-4 w-4 text-gray-500" />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const GradeDistributionChart = () => {
    const maxCount = Math.max(...analysisData.gradeDistribution.map(g => g.count));
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Grade Distribution</h3>
        <div className="space-y-3">
          {analysisData.gradeDistribution.map(grade => (
            <div key={grade.grade} className="flex items-center space-x-4">
              <div className="w-8 text-center">
                <span className="text-sm font-medium text-gray-900">{grade.grade}</span>
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-6 relative">
                  <div
                    className={`h-6 rounded-full ${getGradeColor(grade.grade)} transition-all duration-500`}
                    style={{ width: `${(grade.count / maxCount) * 100}%` }}
                  ></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-medium text-white">
                      {grade.count} ({grade.percentage}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ClassTrendChart = () => {
    const maxAverage = Math.max(...analysisData.termAverages.map(t => t.average));
    const minAverage = Math.min(...analysisData.termAverages.map(t => t.average));
    const range = maxAverage - minAverage || 10;
    const chartHeight = 200;
    const chartWidth = 400;

    const points = analysisData.termAverages.map((term, index) => {
      const x = (index / (analysisData.termAverages.length - 1)) * (chartWidth - 40) + 20;
      const y = chartHeight - 30 - ((term.average - minAverage) / range) * (chartHeight - 60);
      return { x, y, average: term.average, term: term.term };
    });

    const pathData = points.map((point, index) => 
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ');

    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Class Average Trend</h3>
        <div className="relative">
          <svg width={chartWidth} height={chartHeight} className="w-full">
            {/* Grid lines */}
            {[60, 70, 80, 90].map(value => {
              const y = chartHeight - 30 - ((value - minAverage) / range) * (chartHeight - 60);
              return (
                <g key={value}>
                  <line
                    x1={20}
                    y1={y}
                    x2={chartWidth - 20}
                    y2={y}
                    stroke="#E5E7EB"
                    strokeWidth={1}
                    strokeDasharray="2,2"
                  />
                  <text
                    x={10}
                    y={y + 4}
                    fontSize={10}
                    fill="#6B7280"
                    textAnchor="end"
                  >
                    {value}%
                  </text>
                </g>
              );
            })}
            
            {/* Line path */}
            <path
              d={pathData}
              fill="none"
              stroke="#3B82F6"
              strokeWidth={3}
              strokeLinecap="round"
            />
            
            {/* Data points */}
            {points.map((point, index) => (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={4}
                  fill="#3B82F6"
                  stroke="white"
                  strokeWidth={2}
                />
                <text
                  x={point.x}
                  y={chartHeight - 10}
                  fontSize={10}
                  fill="#6B7280"
                  textAnchor="middle"
                >
                  {point.term}
                </text>
                <text
                  x={point.x}
                  y={point.y - 10}
                  fontSize={10}
                  fill="#3B82F6"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {point.average.toFixed(1)}%
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">{subject} Performance Analysis</h1>
        <p className="text-blue-100 mb-4">{className} • Detailed insights and trends</p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedView('overview')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              selectedView === 'overview' ? 'bg-white/30' : 'bg-white/20 hover:bg-white/30'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            <span>Overview</span>
          </button>
          <button
            onClick={() => setSelectedView('students')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              selectedView === 'students' ? 'bg-white/30' : 'bg-white/20 hover:bg-white/30'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Students</span>
          </button>
          <button
            onClick={() => setSelectedView('trends')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${
              selectedView === 'trends' ? 'bg-white/30' : 'bg-white/20 hover:bg-white/30'
            }`}
          >
            <Activity className="h-4 w-4" />
            <span>Trends</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Class Average</p>
              <p className="text-2xl font-bold text-gray-900">
                {analysisData.termAverages[analysisData.termAverages.length - 1].average.toFixed(1)}%
              </p>
              <p className="text-sm text-green-600">+5.6 from Term 1</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Top Grade</p>
              <p className="text-2xl font-bold text-gray-900">A</p>
              <p className="text-sm text-gray-600">3 students (8.1%)</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Award className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Improving</p>
              <p className="text-2xl font-bold text-gray-900">15</p>
              <p className="text-sm text-green-600">Students trending up</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">At Risk</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-red-600">Need intervention</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Content based on selected view */}
      {selectedView === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ClassTrendChart />
          <GradeDistributionChart />
        </div>
      )}

      {selectedView === 'students' && (
        <div className="space-y-6">
          {/* Top and Bottom Performers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 5 Performers</h3>
              <div className="space-y-3">
                {analysisData.students.slice(0, 5).map((student, index) => (
                  <div key={student.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-600">
                          {student.scores[student.scores.length - 1].score}% • {student.currentGrade}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <StudentPerformanceChart student={student} />
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${getTagColor(student.tag)}`}>
                        {student.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Students Needing Support</h3>
              <div className="space-y-3">
                {analysisData.students.filter(s => s.tag === 'At Risk' || s.tag === 'Declining').map((student, index) => (
                  <div key={student.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {student.rank}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-600">
                          {student.scores[student.scores.length - 1].score}% • {student.currentGrade}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <StudentPerformanceChart student={student} />
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${getTagColor(student.tag)}`}>
                        {student.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ClassHeatmap />
        </div>
      )}

      {selectedView === 'trends' && (
        <div className="space-y-6">
          <ClassTrendChart />
          <ClassHeatmap />
        </div>
      )}

      {/* AI Insights */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-Generated Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysisData.insights.map((insight, index) => (
            <div key={index} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <BarChart3 className="h-4 w-4 text-blue-600" />
                </div>
                <p className="text-sm text-blue-800">{insight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}