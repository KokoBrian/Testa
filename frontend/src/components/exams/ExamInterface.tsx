import React, { useState, useEffect } from 'react';
import { useExam } from '../../contexts/ExamContext';
import { useAuth } from '../../contexts/AuthContext';
import { Question, ExamResponse } from '../../types';
import { 
  Clock, 
  Flag, 
  ChevronLeft, 
  ChevronRight, 
  AlertTriangle,
  Shield,
  Eye,                 
  EyeOff,
  CheckCircle
} from 'lucide-react';

interface ExamInterfaceProps {
  examId: string;
  onComplete: () => void;
}

export function ExamInterface({ examId, onComplete }: ExamInterfaceProps) {
  const { currentExam, currentSitting, submitAnswer, submitExam, startExam } = useExam();
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());
  const [isProctorWarningVisible, setIsProctorWarningVisible] = useState(false);
  const [proctorEvents, setProctorEvents] = useState(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Initialize exam
  useEffect(() => {
    if (!currentSitting && user) {
      startExam(examId, user.id);
    }
  }, [examId, user, currentSitting, startExam]);

  // Timer
  useEffect(() => {
    if (!currentExam || !currentSitting) return;

    const startTime = new Date(currentSitting.startTime).getTime();
    const duration = currentExam.duration * 60 * 1000; // Convert to milliseconds
    const endTime = startTime + duration;

    const timer = setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, endTime - now);
      setTimeRemaining(remaining);

      if (remaining === 0) {
        handleSubmit();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentExam, currentSitting]);

  // Proctoring
  useEffect(() => {
    if (!currentExam?.settings.enableProctoring) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setProctorEvents(prev => prev + 1);
        setIsProctorWarningVisible(true);
        setTimeout(() => setIsProctorWarningVisible(false), 3000);
      }
    };

    const handleContextMenu = (e: Event) => {
      e.preventDefault();
      setProctorEvents(prev => prev + 1);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'x')) {
        e.preventDefault();
        setProctorEvents(prev => prev + 1);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentExam]);

  if (!currentExam || !currentSitting) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading exam...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = currentExam.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === currentExam.questions.length - 1;
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = currentExam.questions.length;

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, answer: string | string[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    submitAnswer(questionId, answer);
  };

  const handleFlagQuestion = (questionId: string) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleSubmit = async () => {
    await submitExam();
    onComplete();
  };

  const getQuestionStatus = (index: number, questionId: string) => {
    const isAnswered = answers[questionId] !== undefined;
    const isFlagged = flaggedQuestions.has(questionId);
    const isCurrent = index === currentQuestionIndex;

    if (isCurrent) return 'current';
    if (isFlagged) return 'flagged';
    if (isAnswered) return 'answered';
    return 'unanswered';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Proctor Warning */}
      {isProctorWarningVisible && (
        <div className="fixed top-4 right-4 z-50 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5" />
          <span>Suspicious activity detected!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{currentExam.title}</h1>
              <p className="text-sm text-gray-500">
                Question {currentQuestionIndex + 1} of {totalQuestions}
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Progress */}
              <div className="text-sm text-gray-600">
                Progress: {answeredCount}/{totalQuestions}
              </div>
              
              {/* Timer */}
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${
                timeRemaining < 300000 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
              }`}>
                <Clock className="h-4 w-4" />
                <span className="font-mono font-medium">
                  {formatTime(timeRemaining)}
                </span>
              </div>

              {/* Proctoring Status */}
              {currentExam.settings.enableProctoring && (
                <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${
                  proctorEvents === 0 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  <Shield className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {proctorEvents === 0 ? 'Secure' : `${proctorEvents} Events`}
                  </span>
                </div>
              )}

              <button
                onClick={() => setShowSubmitModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
              >
                Submit Exam
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-4 sticky top-24">
              <h3 className="font-medium text-gray-900 mb-4">Question Navigator</h3>
              <div className="grid grid-cols-5 gap-2">
                {currentExam.questions.map((question, index) => {
                  const status = getQuestionStatus(index, question.id);
                  return (
                    <button
                      key={question.id}
                      onClick={() => setCurrentQuestionIndex(index)}
                      className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                        status === 'current' 
                          ? 'bg-blue-600 text-white' 
                          : status === 'answered'
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : status === 'flagged'
                          ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-100 rounded"></div>
                  <span className="text-gray-600">Answered</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-orange-100 rounded"></div>
                  <span className="text-gray-600">Flagged</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-gray-100 rounded"></div>
                  <span className="text-gray-600">Not attempted</span>
                </div>
              </div>
            </div>
          </div>

          {/* Question Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              {/* Question Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    Question {currentQuestionIndex + 1}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    currentQuestion.type === 'mcq' ? 'bg-green-100 text-green-700' :
                    currentQuestion.type === 'essay' ? 'bg-purple-100 text-purple-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {currentQuestion.type.toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({currentQuestion.points} marks)
                  </span>
                </div>
                <button
                  onClick={() => handleFlagQuestion(currentQuestion.id)}
                  className={`p-2 rounded-lg ${
                    flaggedQuestions.has(currentQuestion.id)
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-gray-100 text-gray-400 hover:text-orange-600'
                  }`}
                >
                  <Flag className="h-5 w-5" />
                </button>
              </div>

              {/* Question Content */}
              <div className="prose max-w-none mb-8">
                <p className="text-gray-900 text-base leading-relaxed">
                  {currentQuestion.content}
                </p>
              </div>

              {/* Answer Input */}
              <div className="space-y-4">
                {currentQuestion.type === 'mcq' && currentQuestion.options && (
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, optionIndex) => (
                      <label
                        key={optionIndex}
                        className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name={`question_${currentQuestion.id}`}
                          value={option}
                          checked={answers[currentQuestion.id] === option}
                          onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                          className="mt-1 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <span className="font-medium text-gray-700 mr-2">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          <span className="text-gray-900">{option}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                )}

                {currentQuestion.type === 'essay' && (
                  <div>
                    <textarea
                      value={answers[currentQuestion.id] as string || ''}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      rows={8}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      placeholder="Type your answer here..."
                    />
                    <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                      <span>
                        {((answers[currentQuestion.id] as string) || '').length} characters
                      </span>
                      <span>
                        Estimated time: {currentQuestion.estimatedTime} minutes
                      </span>
                    </div>
                  </div>
                )}

                {(currentQuestion.type === 'structured' || currentQuestion.type === 'math') && (
                  <div>
                    <textarea
                      value={answers[currentQuestion.id] as string || ''}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono"
                      placeholder="Show your working and final answer..."
                    />
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center space-x-2">
                  {answers[currentQuestion.id] !== undefined ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <div className="h-5 w-5 border-2 border-gray-300 rounded-full"></div>
                  )}
                  <span className="text-sm text-gray-600">
                    {answers[currentQuestion.id] !== undefined ? 'Answered' : 'Not answered'}
                  </span>
                </div>

                <button
                  onClick={() => setCurrentQuestionIndex(Math.min(totalQuestions - 1, currentQuestionIndex + 1))}
                  disabled={isLastQuestion}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Submit Exam?</h3>
            <div className="space-y-3 mb-6">
              <p className="text-sm text-gray-600">
                You have answered {answeredCount} out of {totalQuestions} questions.
              </p>
              {answeredCount < totalQuestions && (
                <p className="text-sm text-orange-600">
                  Warning: {totalQuestions - answeredCount} questions remain unanswered.
                </p>
              )}
              <p className="text-sm text-gray-600">
                Time remaining: {formatTime(timeRemaining)}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Continue Exam
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}