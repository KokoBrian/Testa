import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Users, 
  BarChart3,
  Filter,
  Download,
  Lock,
  Unlock,
  Eye,
  Edit,
  MessageSquare,
  TrendingUp,
  FileText,
  Brain,
  UserCheck,
  Star
} from 'lucide-react';
import { GradingResult, GradingSession, QuestionAssignment, AssessmentRubric } from '../../types/grading';
import { GradingInterface } from './GradingInterface';
import { QuestionAssignmentComponent } from './QuestionAssignment';
import { RubricManager } from './RubricManager';

interface GradingDashboardProps {
  examId: string;
  onClose: () => void;
}

export function GradingDashboard({ examId, onClose }: GradingDashboardProps) {
  const [gradingResults, setGradingResults] = useState<GradingResult[]>([]);
  const [gradingSession, setGradingSession] = useState<GradingSession | null>(null);
  const [selectedResult, setSelectedResult] = useState<GradingResult | null>(null);
  const [showGradingInterface, setShowGradingInterface] = useState(false);
  const [showQuestionAssignment, setShowQuestionAssignment] = useState(false);
  const [showRubricManager, setShowRubricManager] = useState(false);
  const [questionAssignments, setQuestionAssignments] = useState<QuestionAssignment[]>([]);
  const [rubrics, setRubrics] = useState<AssessmentRubric[]>([]);
  const [filters, setFilters] = useState({
    status: 'all',
    confidence: 'all',
    flagged: 'all',
    student: ''
  });

  // Mock exam questions for assignment
  const mockQuestions = [
    {
      id: 'q1',
      type: 'mcq' as const,
      content: 'What is the derivative of x³?',
      points: 5,
      strandId: 'calculus',
      subStrandId: 'differentiation',
      difficulty: 'medium' as const,
      bloomsLevel: 'apply',
      estimatedTime: 3
    },
    {
      id: 'q2',
      type: 'essay' as const,
      content: 'Discuss the impact of climate change on agricultural practices.',
      points: 20,
      strandId: 'environment',
      subStrandId: 'climate_change',
      difficulty: 'hard' as const,
      bloomsLevel: 'analyze',
      estimatedTime: 25
    }
  ];
  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockResults: GradingResult[] = [
      {
        id: 'gr1',
        questionId: 'q1',
        studentId: 's1',
        examId: examId,
        studentAnswer: 'The derivative of x³ is 3x²',
        aiScore: 5,
        aiMaxScore: 5,
        aiRationale: 'Correct application of power rule',
        aiConfidence: 'high',
        aiKeywords: ['derivative', 'power rule', '3x²'],
        finalScore: 5,
        status: 'auto_graded',
        flagged: false,
        gradedAt: '2024-01-15T10:30:00Z'
      },
      {
        id: 'gr2',
        questionId: 'q2',
        studentId: 's2',
        examId: examId,
        studentAnswer: 'Climate change affects agriculture through changing rainfall patterns, temperature increases, and extreme weather events. This leads to crop failures and reduced yields.',
        aiScore: 15,
        aiMaxScore: 20,
        aiRationale: 'Good understanding but lacks specific examples',
        aiConfidence: 'medium',
        aiKeywords: ['climate change', 'agriculture', 'rainfall', 'temperature'],
        teacherScore: 18,
        teacherFeedback: 'Good analysis, added points for mentioning specific impacts',
        finalScore: 18,
        status: 'teacher_reviewed',
        flagged: false,
        gradedAt: '2024-01-15T10:32:00Z',
        reviewedAt: '2024-01-15T11:15:00Z',
        reviewedBy: 'teacher1'
      },
      {
        id: 'gr3',
        questionId: 'q3',
        studentId: 's3',
        examId: examId,
        studentAnswer: 'The answer is probably around 42 or something like that',
        aiScore: 1,
        aiMaxScore: 10,
        aiRationale: 'Vague response, no clear methodology shown',
        aiConfidence: 'low',
        aiKeywords: [],
        finalScore: 1,
        status: 'override_needed',
        flagged: true,
        flagReason: 'Low confidence AI grading',
        gradedAt: '2024-01-15T10:35:00Z'
      }
    ];

    const mockSession: GradingSession = {
      id: 'gs1',
      examId: examId,
      teacherId: 'teacher1',
      totalQuestions: 45,
      autoGraded: 32,
      teacherReviewed: 8,
      overrideNeeded: 5,
      finalized: 0,
      status: 'in_progress',
      startedAt: '2024-01-15T10:00:00Z'
    };

    setGradingResults(mockResults);
    setGradingSession(mockSession);
  }, [examId]);

  const filteredResults = gradingResults.filter(result => {
    if (filters.status !== 'all' && result.status !== filters.status) return false;
    if (filters.confidence !== 'all' && result.aiConfidence !== filters.confidence) return false;
    if (filters.flagged !== 'all') {
      const showFlagged = filters.flagged === 'flagged';
      if (result.flagged !== showFlagged) return false;
    }
    if (filters.student && !result.studentId.toLowerCase().includes(filters.student.toLowerCase())) return false;
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'auto_graded': return 'bg-blue-100 text-blue-700';
      case 'teacher_reviewed': return 'bg-green-100 text-green-700';
      case 'override_needed': return 'bg-orange-100 text-orange-700';
      case 'finalized': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const handleScoreOverride = (resultId: string, newScore: number, feedback?: string) => {
    setGradingResults(prev => prev.map(result => 
      result.id === resultId 
        ? {
            ...result,
            teacherScore: newScore,
            teacherFeedback: feedback,
            finalScore: newScore,
            status: 'teacher_reviewed',
            reviewedAt: new Date().toISOString(),
            reviewedBy: 'current_teacher'
          }
        : result
    ));
  };

  const handleFinalizeAll = () => {
    setGradingResults(prev => prev.map(result => ({
      ...result,
      status: 'finalized'
    })));
    
    if (gradingSession) {
      setGradingSession({
        ...gradingSession,
        status: 'completed',
        completedAt: new Date().toISOString(),
        finalized: gradingResults.length
      });
    }
  };

  const handleQuestionAssignments = (assignments: QuestionAssignment[]) => {
    setQuestionAssignments(assignments);
    setShowQuestionAssignment(false);
    // In real app, save to backend
  };

  const handleRubricSave = (rubric: AssessmentRubric) => {
    setRubrics(prev => [...prev, rubric]);
    setShowRubricManager(false);
    // In real app, save to backend
  };
  if (showGradingInterface && selectedResult) {
    return (
      <GradingInterface
        gradingResult={selectedResult}
        onSave={(updatedResult) => {
          handleScoreOverride(updatedResult.id, updatedResult.finalScore, updatedResult.teacherFeedback);
          setShowGradingInterface(false);
          setSelectedResult(null);
        }}
        onCancel={() => {
          setShowGradingInterface(false);
          setSelectedResult(null);
        }}
      />
    );
  }

  if (showQuestionAssignment) {
    return (
      <QuestionAssignmentComponent
        examId={examId}
        questions={mockQuestions}
        onSave={handleQuestionAssignments}
        onCancel={() => setShowQuestionAssignment(false)}
      />
    );
  }

  if (showRubricManager) {
    return (
      <RubricManager
        examId={examId}
        onSave={handleRubricSave}
        onCancel={() => setShowRubricManager(false)}
      />
    );
  }
  return (
  <div className="space-y-6 px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-4 sm:p-6 text-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">AI Grading Dashboard</h1>
          <p className="text-purple-100 text-sm sm:text-base">Review and override AI-generated grades</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-2 sm:space-y-0 w-full sm:w-auto">
          <button
            onClick={() => setShowQuestionAssignment(true)}
            className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg transition-all flex items-center justify-center sm:justify-start space-x-2 w-full sm:w-auto"
          >
            <UserCheck className="h-4 w-4" />
            <span>Assign Questions</span>
          </button>
          <button
            onClick={() => setShowRubricManager(true)}
            className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg transition-all flex items-center justify-center sm:justify-start space-x-2 w-full sm:w-auto"
          >
            <Star className="h-4 w-4" />
            <span>Manage Rubrics</span>
          </button>
          <button
            onClick={onClose}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all w-full sm:w-auto"
          >
            Back to Exams
          </button>
        </div>
      </div>
    </div>

    {/* Stats Overview */}
    {gradingSession && (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total Questions', value: gradingSession.totalQuestions, icon: FileText, textColor: 'text-gray-900', iconColor: 'text-gray-400' },
          { label: 'Auto-Graded', value: gradingSession.autoGraded, icon: Brain, textColor: 'text-blue-600', iconColor: 'text-blue-400' },
          { label: 'Teacher Reviewed', value: gradingSession.teacherReviewed, icon: CheckCircle, textColor: 'text-green-600', iconColor: 'text-green-400' },
          { label: 'Need Review', value: gradingSession.overrideNeeded, icon: AlertTriangle, textColor: 'text-orange-600', iconColor: 'text-orange-400' },
          {
            label: 'Progress',
            value: `${Math.round(
              ((gradingSession.autoGraded + gradingSession.teacherReviewed) / gradingSession.totalQuestions) * 100
            )}%`,
            icon: TrendingUp,
            textColor: 'text-purple-600',
            iconColor: 'text-purple-400',
          },
        ].map(({ label, value, icon: Icon, textColor, iconColor }) => (
          <div key={label} className="bg-white rounded-lg p-4 border border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{label}</p>
              <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
            </div>
            <Icon className={`h-8 w-8 ${iconColor}`} />
          </div>
        ))}
      </div>
    )}

    {/* Filters and Actions */}
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0 w-full sm:w-auto">
          <select
            value={filters.status}
            onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
            className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="auto_graded">Auto-Graded</option>
            <option value="teacher_reviewed">Teacher Reviewed</option>
            <option value="override_needed">Override Needed</option>
            <option value="finalized">Finalized</option>
          </select>

          <select
            value={filters.confidence}
            onChange={(e) => setFilters((prev) => ({ ...prev, confidence: e.target.value }))}
            className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Confidence</option>
            <option value="high">High Confidence</option>
            <option value="medium">Medium Confidence</option>
            <option value="low">Low Confidence</option>
          </select>

          <select
            value={filters.flagged}
            onChange={(e) => setFilters((prev) => ({ ...prev, flagged: e.target.value }))}
            className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Items</option>
            <option value="flagged">Flagged Only</option>
            <option value="not_flagged">Not Flagged</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-3 sm:space-y-0 w-full sm:w-auto">
          <button
            onClick={handleFinalizeAll}
            disabled={gradingSession?.status === 'completed'}
            className="flex items-center justify-center sm:justify-start space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
          >
            <Lock className="h-4 w-4" />
            <span>Finalize All</span>
          </button>
          <button className="flex items-center justify-center sm:justify-start space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 w-full sm:w-auto">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>

    {/* Grading Results Table */}
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900">Grading Results ({filteredResults.length})</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Question</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">AI Score</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Teacher Score</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Final Score</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Confidence</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Status</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredResults.map((result) => (
              <tr key={result.id} className={`hover:bg-gray-50 ${result.flagged ? 'bg-orange-50' : ''}`}>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium text-sm">
                      {result.studentId.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-gray-900 truncate max-w-[90px] sm:max-w-xs md:max-w-none">
                      Student {result.studentId}
                    </span>
                    {result.flagged && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                  </div>
                </td>
                <td className="py-3 px-4 max-w-xs">
                  <p className="text-sm text-gray-900 truncate">{result.studentAnswer}</p>
                  <p className="text-xs text-gray-500">Question {result.questionId}</p>
                </td>
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <span className="font-medium text-gray-900">
                    {result.aiScore}/{result.aiMaxScore}
                  </span>
                </td>
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  {result.teacherScore !== undefined ? (
                    <span className="font-medium text-green-600">
                      {result.teacherScore}/{result.aiMaxScore}
                    </span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <span className="font-bold text-gray-900">
                    {result.finalScore}/{result.aiMaxScore}
                  </span>
                </td>
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <span className={`font-medium ${getConfidenceColor(result.aiConfidence)}`}>
                    {result.aiConfidence}
                  </span>
                </td>
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(result.status)}`}>
                    {result.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={() => {
                        setSelectedResult(result);
                        setShowGradingInterface(true);
                      }}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                      title="Review/Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-1 text-gray-600 hover:bg-gray-50 rounded" title="View Details">
                      <Eye className="h-4 w-4" />
                    </button>
                    {result.teacherFeedback && (
                      <MessageSquare className="h-4 w-4 text-green-500" title="Has Feedback" />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredResults.length === 0 && (
        <div className="text-center py-12">
          <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  </div>
);
}