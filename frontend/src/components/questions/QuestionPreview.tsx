import React, { useState } from 'react';
import { X, Edit, Star, Share2, Copy, Download, Flag, Clock, Target, BookOpen } from 'lucide-react';

interface QuestionWithMetadata {
  id: string;
  type: 'mcq' | 'essay' | 'structured' | 'math' | 'diagram';
  content: string;
  options?: string[];
  correctAnswer?: string | string[];
  rubric?: any;
  points: number;
  strandId: string;
  subStrandId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  bloomsLevel: string;
  estimatedTime: number;
  source: 'past_paper' | 'teacher_made' | 'ai_generated';
  uploadDate: string;
  usageCount: number;
  averageScore: number;
  rating: number;
  tags: string[];
  createdBy: string;
  isShared: boolean;
  approvalStatus: 'pending' | 'approved' | 'rejected';
}

interface QuestionPreviewProps {
  question: QuestionWithMetadata;
  onClose: () => void;
  onEdit: () => void;
  onRate: (rating: number) => void;
}

export function QuestionPreview({ question, onClose, onEdit, onRate }: QuestionPreviewProps) {
  const [userRating, setUserRating] = useState(0);
  const [showFullRubric, setShowFullRubric] = useState(false);

  const handleRating = (rating: number) => {
    setUserRating(rating);
    onRate(rating);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'mcq': return 'bg-blue-100 text-blue-700';
      case 'essay': return 'bg-purple-100 text-purple-700';
      case 'structured': return 'bg-orange-100 text-orange-700';
      case 'math': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getSourceLabel = (source: string) => {
    switch (source) {
      case 'past_paper': return 'Past Paper';
      case 'teacher_made': return 'Teacher Made';
      case 'ai_generated': return 'AI Generated';
      default: return 'Unknown';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className={`px-3 py-1 text-sm rounded-full font-medium ${getTypeColor(question.type)}`}>
                {question.type.toUpperCase()}
              </span>
              <span className={`px-3 py-1 text-sm rounded-full font-medium ${getDifficultyColor(question.difficulty)}`}>
                {question.difficulty}
              </span>
              <span className="px-3 py-1 text-sm rounded-full font-medium bg-gray-100 text-gray-700">
                {question.points} marks
              </span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{question.estimatedTime} min</span>
              </div>
              <div className="flex items-center space-x-1">
                <Target className="h-4 w-4" />
                <span>{getSourceLabel(question.source)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <BookOpen className="h-4 w-4" />
                <span>Used {question.usageCount} times</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onEdit}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Edit className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Question Content */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Question</h3>
            <div className="prose max-w-none">
              <p className="text-gray-900 text-base leading-relaxed">
                {question.content}
              </p>
            </div>
          </div>

          {/* Multiple Choice Options */}
          {question.type === 'mcq' && question.options && (
            <div className="mb-8">
              <h4 className="font-medium text-gray-900 mb-3">Options</h4>
              <div className="space-y-2">
                {question.options.map((option, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 p-3 rounded-lg border ${
                      option === question.correctAnswer
                        ? 'bg-green-50 border-green-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${
                      option === question.correctAnswer
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-gray-900 flex-1">{option}</span>
                    {option === question.correctAnswer && (
                      <span className="text-green-600 text-sm font-medium">Correct Answer</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rubric for Essay Questions */}
          {question.type === 'essay' && question.rubric && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Marking Rubric</h4>
                <button
                  onClick={() => setShowFullRubric(!showFullRubric)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  {showFullRubric ? 'Hide Details' : 'Show Details'}
                </button>
              </div>
              {showFullRubric ? (
                <div className="bg-gray-50 rounded-lg p-4">
                  {question.rubric.criteria.map((criterion: any, index: number) => (
                    <div key={index} className="mb-4 last:mb-0">
                      <h5 className="font-medium text-gray-900 mb-2">{criterion.name}</h5>
                      <p className="text-sm text-gray-600 mb-3">{criterion.description}</p>
                      <div className="space-y-2">
                        {criterion.levels.map((level: any, levelIndex: number) => (
                          <div key={levelIndex} className="flex items-center justify-between p-2 bg-white rounded border">
                            <div>
                              <span className="font-medium text-gray-900">{level.descriptor}</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {level.keywords.map((keyword: string, keyIndex: number) => (
                                  <span key={keyIndex} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                    {keyword}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <span className="font-bold text-blue-600">{level.score} pts</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">
                    Detailed rubric with {question.rubric.criteria.length} criteria available.
                    Total points: {question.rubric.totalPoints}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Question Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Question Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subject Area:</span>
                  <span className="font-medium text-gray-900 capitalize">{question.strandId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sub-topic:</span>
                  <span className="font-medium text-gray-900 capitalize">{question.subStrandId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bloom's Level:</span>
                  <span className="font-medium text-gray-900 capitalize">{question.bloomsLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Created by:</span>
                  <span className="font-medium text-gray-900">{question.createdBy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Upload Date:</span>
                  <span className="font-medium text-gray-900">{question.uploadDate}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Performance Stats</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Times Used:</span>
                  <span className="font-medium text-gray-900">{question.usageCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Score:</span>
                  <span className="font-medium text-gray-900">{question.averageScore}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Rating:</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium text-gray-900">{question.rating.toFixed(1)}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    question.approvalStatus === 'approved' ? 'bg-green-100 text-green-700' :
                    question.approvalStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {question.approvalStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          {question.tags.length > 0 && (
            <div className="mb-8">
              <h4 className="font-medium text-gray-900 mb-3">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {question.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Rating Section */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-medium text-gray-900 mb-3">Rate this Question</h4>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  className={`p-1 rounded ${
                    star <= (userRating || question.rating)
                      ? 'text-yellow-400'
                      : 'text-gray-300 hover:text-yellow-400'
                  }`}
                >
                  <Star className="h-6 w-6 fill-current" />
                </button>
              ))}
              <span className="ml-2 text-sm text-gray-600">
                {userRating ? 'Your rating' : `Current: ${question.rating.toFixed(1)}`}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 rounded-lg hover:bg-gray-100">
              <Copy className="h-4 w-4" />
              <span>Copy</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 rounded-lg hover:bg-gray-100">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 rounded-lg hover:bg-gray-100">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-3 py-2 text-red-600 hover:text-red-800 rounded-lg hover:bg-red-50">
              <Flag className="h-4 w-4" />
              <span>Report Issue</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}