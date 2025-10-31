import React, { useState } from 'react';
import { 
  X, 
  Save, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle, 
  Brain,
  User,
  MessageSquare,
  Star,
  Clock,
  Target
} from 'lucide-react';
import { GradingResult } from '../../types/grading';

interface GradingInterfaceProps {
  gradingResult: GradingResult;
  onSave: (result: GradingResult) => void;
  onCancel: () => void;
}

export function GradingInterface({ gradingResult, onSave, onCancel }: GradingInterfaceProps) {
  const [teacherScore, setTeacherScore] = useState(gradingResult.teacherScore || gradingResult.aiScore);
  const [teacherFeedback, setTeacherFeedback] = useState(gradingResult.teacherFeedback || '');
  const [showRubric, setShowRubric] = useState(false);

  const handleSave = () => {
    const updatedResult: GradingResult = {
      ...gradingResult,
      teacherScore,
      teacherFeedback,
      finalScore: teacherScore,
      status: 'teacher_reviewed',
      reviewedAt: new Date().toISOString(),
      reviewedBy: 'current_teacher'
    };
    onSave(updatedResult);
  };

  const handleResetToAI = () => {
    setTeacherScore(gradingResult.aiScore);
    setTeacherFeedback('');
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const suggestedFeedback = [
    "Good understanding of the concept, but could use more specific examples.",
    "Excellent work! Clear explanation and correct methodology.",
    "Partially correct. Review the key concepts and try again.",
    "Good effort, but the answer lacks detail and supporting evidence.",
    "Outstanding response with thorough analysis and examples."
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Grade Review & Override</h2>
            <p className="text-gray-600 mt-1">Student {gradingResult.studentId} • Question {gradingResult.questionId}</p>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
            {/* Left Column - Student Response & AI Analysis */}
            <div className="space-y-6">
              {/* Student Answer */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <User className="h-5 w-5 text-blue-600" />
                  <span>Student Response</span>
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-900 whitespace-pre-wrap">{gradingResult.studentAnswer}</p>
                </div>
              </div>

              {/* AI Analysis */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  <span>AI Analysis</span>
                </h3>
                
                <div className="space-y-4">
                  {/* AI Score */}
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="font-medium text-gray-900">AI Score:</span>
                    <span className="text-xl font-bold text-purple-600">
                      {gradingResult.aiScore}/{gradingResult.aiMaxScore}
                    </span>
                  </div>

                  {/* Confidence Level */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">Confidence:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(gradingResult.aiConfidence)}`}>
                      {gradingResult.aiConfidence}
                    </span>
                  </div>

                  {/* AI Rationale */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">AI Rationale:</h4>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{gradingResult.aiRationale}</p>
                  </div>

                  {/* Keywords */}
                  {gradingResult.aiKeywords.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Identified Keywords:</h4>
                      <div className="flex flex-wrap gap-2">
                        {gradingResult.aiKeywords.map((keyword, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Flags */}
                  {gradingResult.flagged && (
                    <div className="flex items-start space-x-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-orange-900">Flagged for Review</h4>
                        <p className="text-sm text-orange-700 mt-1">{gradingResult.flagReason}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Teacher Override */}
            <div className="space-y-6">
              {/* Score Override */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Target className="h-5 w-5 text-green-600" />
                  <span>Teacher Override</span>
                </h3>

                <div className="space-y-4">
                  {/* Score Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Final Score (out of {gradingResult.aiMaxScore})
                    </label>
                    <div className="flex items-center space-x-4">
                      <input
                        type="number"
                        min="0"
                        max={gradingResult.aiMaxScore}
                        step="0.5"
                        value={teacherScore}
                        onChange={(e) => setTeacherScore(Number(e.target.value))}
                        className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-center text-lg font-bold"
                      />
                      <span className="text-gray-500">/ {gradingResult.aiMaxScore}</span>
                      <button
                        onClick={handleResetToAI}
                        className="flex items-center space-x-2 px-3 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="Reset to AI Score"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span className="text-sm">Reset to AI</span>
                      </button>
                    </div>
                  </div>

                  {/* Score Comparison */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-sm text-gray-600">AI Score</p>
                        <p className="text-lg font-bold text-purple-600">
                          {gradingResult.aiScore}/{gradingResult.aiMaxScore}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Your Score</p>
                        <p className="text-lg font-bold text-green-600">
                          {teacherScore}/{gradingResult.aiMaxScore}
                        </p>
                      </div>
                    </div>
                    {teacherScore !== gradingResult.aiScore && (
                      <div className="mt-3 text-center">
                        <span className={`text-sm font-medium ${
                          teacherScore > gradingResult.aiScore ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {teacherScore > gradingResult.aiScore ? '+' : ''}
                          {(teacherScore - gradingResult.aiScore).toFixed(1)} point difference
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Feedback */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  <span>Feedback to Student</span>
                </h3>

                <div className="space-y-4">
                  <textarea
                    value={teacherFeedback}
                    onChange={(e) => setTeacherFeedback(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Provide constructive feedback to help the student improve..."
                  />

                  {/* Suggested Feedback */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Quick Feedback Options:</h4>
                    <div className="space-y-2">
                      {suggestedFeedback.map((feedback, index) => (
                        <button
                          key={index}
                          onClick={() => setTeacherFeedback(feedback)}
                          className="w-full text-left p-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded border border-gray-200 transition-colors"
                        >
                          {feedback}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Rubric (if available) */}
              {gradingResult.rubricScores && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-600" />
                      <span>Rubric Breakdown</span>
                    </h3>
                    <button
                      onClick={() => setShowRubric(!showRubric)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      {showRubric ? 'Hide' : 'Show'} Details
                    </button>
                  </div>

                  {showRubric && (
                    <div className="space-y-3">
                      {gradingResult.rubricScores.map((rubric, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{rubric.criterionName}</h4>
                            <span className="text-sm text-gray-600">
                              {rubric.teacherScore || rubric.aiScore}/{rubric.maxScore}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${((rubric.teacherScore || rubric.aiScore) / rubric.maxScore) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Graded: {new Date(gradingResult.gradedAt).toLocaleString()}</span>
            </div>
            {gradingResult.reviewedAt && (
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Last reviewed: {new Date(gradingResult.reviewedAt).toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Save className="h-4 w-4" />
              <span>Save Grade</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}