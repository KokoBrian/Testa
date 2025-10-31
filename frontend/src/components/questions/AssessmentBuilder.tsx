import React, { useState } from 'react';
import { X, Plus, Trash2, Save, Eye, Shuffle, BarChart3, Clock, Target } from 'lucide-react';
import { Question } from '../../types';

interface AssessmentBuilderProps {
  questions: Question[];
  onSave: (assessment: any) => void;
  onCancel: () => void;
}

interface AssessmentSettings {
  title: string;
  instructions: string;
  duration: number;
  totalMarks: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  showResults: boolean;
  passingScore: number;
}

export function AssessmentBuilder({ questions, onSave, onCancel }: AssessmentBuilderProps) {
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>(questions);
  const [settings, setSettings] = useState<AssessmentSettings>({
    title: '',
    instructions: 'Read all questions carefully before answering. Show all working where applicable.',
    duration: 60,
    totalMarks: questions.reduce((sum, q) => sum + q.points, 0),
    shuffleQuestions: false,
    shuffleOptions: true,
    showResults: false,
    passingScore: 50
  });
  const [currentStep, setCurrentStep] = useState<'questions' | 'settings' | 'preview'>('questions');

  const handleQuestionRemove = (questionId: string) => {
    setSelectedQuestions(prev => prev.filter(q => q.id !== questionId));
    updateTotalMarks();
  };

  const updateTotalMarks = () => {
    const total = selectedQuestions.reduce((sum, q) => sum + q.points, 0);
    setSettings(prev => ({ ...prev, totalMarks: total }));
  };

  const handleSave = () => {
    const assessment = {
      id: `assessment_${Date.now()}`,
      title: settings.title,
      instructions: settings.instructions,
      duration: settings.duration,
      totalMarks: settings.totalMarks,
      questions: selectedQuestions,
      settings: {
        shuffleQuestions: settings.shuffleQuestions,
        shuffleOptions: settings.shuffleOptions,
        showResults: settings.showResults,
        passingScore: settings.passingScore
      },
      createdAt: new Date().toISOString()
    };
    onSave(assessment);
  };

  const getQuestionStats = () => {
    const stats = {
      total: selectedQuestions.length,
      mcq: selectedQuestions.filter(q => q.type === 'mcq').length,
      essay: selectedQuestions.filter(q => q.type === 'essay').length,
      structured: selectedQuestions.filter(q => q.type === 'structured').length,
      math: selectedQuestions.filter(q => q.type === 'math').length,
      easy: selectedQuestions.filter(q => q.difficulty === 'easy').length,
      medium: selectedQuestions.filter(q => q.difficulty === 'medium').length,
      hard: selectedQuestions.filter(q => q.difficulty === 'hard').length,
      estimatedTime: selectedQuestions.reduce((sum, q) => sum + q.estimatedTime, 0)
    };
    return stats;
  };

  const stats = getQuestionStats();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Assessment Builder</h2>
            <p className="text-gray-600 mt-1">Create a new assessment from selected questions</p>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step Navigation */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'questions', label: 'Questions', icon: BarChart3 },
            { id: 'settings', label: 'Settings', icon: Target },
            { id: 'preview', label: 'Preview', icon: Eye }
          ].map((step) => {
            const Icon = step.icon;
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id as any)}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-medium transition-colors ${
                  currentStep === step.id
                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {currentStep === 'questions' && (
            <div className="space-y-6">
              {/* Stats Overview */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                  <p className="text-sm text-blue-800">Total Questions</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">{settings.totalMarks}</p>
                  <p className="text-sm text-green-800">Total Marks</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-purple-600">{stats.estimatedTime}</p>
                  <p className="text-sm text-purple-800">Est. Time (min)</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-orange-600">{settings.duration}</p>
                  <p className="text-sm text-orange-800">Duration (min)</p>
                </div>
              </div>

              {/* Question Type Distribution */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Question Distribution</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">MCQ:</span>
                    <span className="font-medium">{stats.mcq}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Essay:</span>
                    <span className="font-medium">{stats.essay}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Structured:</span>
                    <span className="font-medium">{stats.structured}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Math:</span>
                    <span className="font-medium">{stats.math}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Easy:</span>
                    <span className="font-medium text-green-600">{stats.easy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Medium:</span>
                    <span className="font-medium text-yellow-600">{stats.medium}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hard:</span>
                    <span className="font-medium text-red-600">{stats.hard}</span>
                  </div>
                </div>
              </div>

              {/* Selected Questions List */}
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Selected Questions ({selectedQuestions.length})</h4>
                <div className="space-y-3">
                  {selectedQuestions.map((question, index) => (
                    <div key={question.id} className="flex items-start space-x-4 p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-medium">
                        Q{index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900 mb-2 line-clamp-2">{question.content}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            question.type === 'mcq' ? 'bg-blue-100 text-blue-700' :
                            question.type === 'essay' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {question.type.toUpperCase()}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                            question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {question.difficulty}
                          </span>
                          <span>{question.points} marks</span>
                          <span>{question.estimatedTime} min</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleQuestionRemove(question.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 'settings' && (
            <div className="space-y-6">
              {/* Basic Settings */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-medium text-gray-900 mb-4">Assessment Details</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Assessment Title *
                    </label>
                    <input
                      type="text"
                      value={settings.title}
                      onChange={(e) => setSettings(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Mathematics Mid-Term Exam"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Instructions to Students
                    </label>
                    <textarea
                      value={settings.instructions}
                      onChange={(e) => setSettings(prev => ({ ...prev, instructions: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration (minutes)
                      </label>
                      <input
                        type="number"
                        value={settings.duration}
                        onChange={(e) => setSettings(prev => ({ ...prev, duration: Number(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min={1}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Total Marks
                      </label>
                      <input
                        type="number"
                        value={settings.totalMarks}
                        onChange={(e) => setSettings(prev => ({ ...prev, totalMarks: Number(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min={1}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Passing Score (%)
                      </label>
                      <input
                        type="number"
                        value={settings.passingScore}
                        onChange={(e) => setSettings(prev => ({ ...prev, passingScore: Number(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min={0}
                        max={100}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Settings */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-medium text-gray-900 mb-4">Assessment Options</h4>
                <div className="space-y-4">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={settings.shuffleQuestions}
                      onChange={(e) => setSettings(prev => ({ ...prev, shuffleQuestions: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-900">Shuffle Questions</span>
                      <p className="text-xs text-gray-600">Randomize the order of questions for each student</p>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={settings.shuffleOptions}
                      onChange={(e) => setSettings(prev => ({ ...prev, shuffleOptions: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-900">Shuffle Answer Options</span>
                      <p className="text-xs text-gray-600">Randomize MCQ options (recommended for security)</p>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={settings.showResults}
                      onChange={(e) => setSettings(prev => ({ ...prev, showResults: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-900">Show Results Immediately</span>
                      <p className="text-xs text-gray-600">Display scores to students after submission</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {currentStep === 'preview' && (
            <div className="space-y-6">
              {/* Assessment Header */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {settings.title || 'Untitled Assessment'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-600" />
                    <span>Duration: {settings.duration} minutes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-gray-600" />
                    <span>Total Marks: {settings.totalMarks}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="h-4 w-4 text-gray-600" />
                    <span>Questions: {selectedQuestions.length}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Shuffle className="h-4 w-4 text-gray-600" />
                    <span>Shuffled: {settings.shuffleQuestions ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Instructions to Students:</h4>
                <p className="text-sm text-blue-800">{settings.instructions}</p>
              </div>

              {/* Questions Preview */}
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Questions Preview</h4>
                <div className="space-y-4">
                  {selectedQuestions.slice(0, 3).map((question, index) => (
                    <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-medium">
                            Question {index + 1}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            question.type === 'mcq' ? 'bg-green-100 text-green-700' :
                            question.type === 'essay' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {question.type.toUpperCase()}
                          </span>
                          <span className="text-sm text-gray-500">({question.points} marks)</span>
                        </div>
                      </div>
                      <p className="text-gray-900 mb-3">{question.content}</p>
                      {question.type === 'mcq' && question.options && (
                        <div className="space-y-2">
                          {question.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center space-x-3">
                              <div className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center text-sm">
                                {String.fromCharCode(65 + optionIndex)}
                              </div>
                              <span className="text-gray-700">{option}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {selectedQuestions.length > 3 && (
                    <div className="text-center py-4 text-gray-500">
                      ... and {selectedQuestions.length - 3} more questions
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-4">
            {currentStep !== 'questions' && (
              <button
                onClick={() => {
                  const steps = ['questions', 'settings', 'preview'];
                  const currentIndex = steps.indexOf(currentStep);
                  setCurrentStep(steps[currentIndex - 1] as any);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Previous
              </button>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            
            {currentStep !== 'preview' ? (
              <button
                onClick={() => {
                  const steps = ['questions', 'settings', 'preview'];
                  const currentIndex = steps.indexOf(currentStep);
                  setCurrentStep(steps[currentIndex + 1] as any);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSave}
                disabled={!settings.title || selectedQuestions.length === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-4 w-4" />
                <span>Create Assessment</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}