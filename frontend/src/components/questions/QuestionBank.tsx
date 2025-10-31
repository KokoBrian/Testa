import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Download, 
  Upload, 
  Brain, 
  Star,
  Share2,
  FileText,
  BookOpen,
  Target,
  Users,
  ChevronDown,
  X,
  Check,
  AlertCircle,
  Copy,
  ExternalLink
} from 'lucide-react';
import { Question } from '../../types';
import { QuestionEditor } from '../exams/QuestionEditor';
import { QuestionPreview } from './QuestionPreview';
import { BulkUpload } from './BulkUpload';
import { AssessmentBuilder } from './AssessmentBuilder';

interface QuestionBankProps {
  onCreateAssessment?: (questions: Question[]) => void;
}

interface QuestionFilters {
  subject: string;
  form: string;
  topic: string;
  difficulty: string;
  type: string;
  bloomsLevel: string;
  source: string;
  skills: string[];
  searchTerm: string;
}

interface QuestionWithMetadata extends Question {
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

export function QuestionBank({ onCreateAssessment }: QuestionBankProps) {
  const [questions, setQuestions] = useState<QuestionWithMetadata[]>([]);
  const [filteredQuestions, setFilteredQuestions] = useState<QuestionWithMetadata[]>([]);
  const [selectedQuestions, setSelectedQuestions] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [showQuestionEditor, setShowQuestionEditor] = useState(false);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [showAssessmentBuilder, setShowAssessmentBuilder] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<QuestionWithMetadata | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [currentView, setCurrentView] = useState<'grid' | 'list'>('list');

  const [filters, setFilters] = useState<QuestionFilters>({
    subject: '',
    form: '',
    topic: '',
    difficulty: '',
    type: '',
    bloomsLevel: '',
    source: '',
    skills: [],
    searchTerm: ''
  });

  // Mock data
  useEffect(() => {
    const mockQuestions: QuestionWithMetadata[] = [
      {
        id: 'q1',
        type: 'mcq',
        content: 'What is the derivative of x³ + 2x² - 5x + 3?',
        options: ['3x² + 4x - 5', '3x² + 4x + 5', 'x² + 4x - 5', '3x³ + 4x² - 5x'],
        correctAnswer: '3x² + 4x - 5',
        points: 3,
        strandId: 'calculus',
        subStrandId: 'differentiation',
        difficulty: 'medium',
        bloomsLevel: 'apply',
        estimatedTime: 3,
        source: 'teacher_made',
        uploadDate: '2024-01-15',
        usageCount: 12,
        averageScore: 78,
        rating: 4.5,
        tags: ['calculus', 'derivatives', 'polynomials'],
        createdBy: 'Jane Wanjiku',
        isShared: true,
        approvalStatus: 'approved'
      },
      {
        id: 'q2',
        type: 'essay',
        content: 'Discuss the impact of climate change on agricultural practices in Kenya. Include specific examples and suggest mitigation strategies. (20 marks)',
        points: 20,
        strandId: 'environment',
        subStrandId: 'climate_change',
        difficulty: 'hard',
        bloomsLevel: 'analyze',
        estimatedTime: 25,
        source: 'past_paper',
        uploadDate: '2024-01-10',
        usageCount: 8,
        averageScore: 65,
        rating: 4.8,
        tags: ['climate change', 'agriculture', 'Kenya', 'environment'],
        createdBy: 'System',
        isShared: true,
        approvalStatus: 'approved',
        rubric: {
          id: 'r1',
          totalPoints: 20,
          criteria: [
            {
              id: 'c1',
              name: 'Content Knowledge',
              description: 'Understanding of climate change concepts',
              levels: [
                { score: 5, descriptor: 'Excellent understanding', keywords: ['comprehensive', 'detailed', 'accurate'] },
                { score: 3, descriptor: 'Good understanding', keywords: ['clear', 'mostly accurate'] },
                { score: 1, descriptor: 'Basic understanding', keywords: ['simple', 'limited'] }
              ]
            }
          ]
        }
      },
      {
        id: 'q3',
        type: 'mcq',
        content: 'Which of the following is the correct formula for the area of a circle?',
        options: ['πr²', '2πr', 'πd', 'r²'],
        correctAnswer: 'πr²',
        points: 2,
        strandId: 'geometry',
        subStrandId: 'circles',
        difficulty: 'easy',
        bloomsLevel: 'remember',
        estimatedTime: 1,
        source: 'ai_generated',
        uploadDate: '2024-01-20',
        usageCount: 25,
        averageScore: 92,
        rating: 4.2,
        tags: ['geometry', 'circles', 'area', 'formulas'],
        createdBy: 'AI Assistant',
        isShared: false,
        approvalStatus: 'approved'
      }
    ];
    setQuestions(mockQuestions);
    setFilteredQuestions(mockQuestions);
  }, []);

  // Filter questions based on current filters
  useEffect(() => {
    let filtered = questions.filter(question => {
      const matchesSearch = !filters.searchTerm || 
        question.content.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        question.tags.some(tag => tag.toLowerCase().includes(filters.searchTerm.toLowerCase()));
      
      const matchesSubject = !filters.subject || question.strandId.includes(filters.subject.toLowerCase());
      const matchesDifficulty = !filters.difficulty || question.difficulty === filters.difficulty;
      const matchesType = !filters.type || question.type === filters.type;
      const matchesBloomsLevel = !filters.bloomsLevel || question.bloomsLevel === filters.bloomsLevel;
      const matchesSource = !filters.source || question.source === filters.source;

      return matchesSearch && matchesSubject && matchesDifficulty && matchesType && matchesBloomsLevel && matchesSource;
    });

    setFilteredQuestions(filtered);
  }, [questions, filters]);

  const handleFilterChange = (key: keyof QuestionFilters, value: string | string[]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      subject: '',
      form: '',
      topic: '',
      difficulty: '',
      type: '',
      bloomsLevel: '',
      source: '',
      skills: [],
      searchTerm: ''
    });
  };

  const handleQuestionSelect = (questionId: string) => {
    setSelectedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedQuestions.size === filteredQuestions.length) {
      setSelectedQuestions(new Set());
    } else {
      setSelectedQuestions(new Set(filteredQuestions.map(q => q.id)));
    }
  };

  const handleDeleteSelected = () => {
    if (window.confirm(`Delete ${selectedQuestions.size} selected questions?`)) {
      setQuestions(prev => prev.filter(q => !selectedQuestions.has(q.id)));
      setSelectedQuestions(new Set());
    }
  };

  const handleRateQuestion = (questionId: string, rating: number) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId ? { ...q, rating } : q
    ));
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'past_paper': return <FileText className="h-4 w-4 text-blue-600" />;
      case 'teacher_made': return <Users className="h-4 w-4 text-green-600" />;
      case 'ai_generated': return <Brain className="h-4 w-4 text-purple-600" />;
      default: return <BookOpen className="h-4 w-4 text-gray-600" />;
    }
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

  if (showQuestionEditor) {
    return (
      <QuestionEditor
        onSave={(question) => {
          const newQuestion: QuestionWithMetadata = {
            ...question,
            source: 'teacher_made',
            uploadDate: new Date().toISOString().split('T')[0],
            usageCount: 0,
            averageScore: 0,
            rating: 0,
            tags: [],
            createdBy: 'Current User',
            isShared: false,
            approvalStatus: 'pending'
          };
          setQuestions(prev => [...prev, newQuestion]);
          setShowQuestionEditor(false);
        }}
        onCancel={() => setShowQuestionEditor(false)}
      />
    );
  }

  if (showBulkUpload) {
    return (
      <BulkUpload
        onUpload={(uploadedQuestions) => {
          const questionsWithMetadata = uploadedQuestions.map(q => ({
            ...q,
            source: 'teacher_made' as const,
            uploadDate: new Date().toISOString().split('T')[0],
            usageCount: 0,
            averageScore: 0,
            rating: 0,
            tags: [],
            createdBy: 'Current User',
            isShared: false,
            approvalStatus: 'pending' as const
          }));
          setQuestions(prev => [...prev, ...questionsWithMetadata]);
          setShowBulkUpload(false);
        }}
        onCancel={() => setShowBulkUpload(false)}
      />
    );
  }

  if (showAssessmentBuilder) {
    const selectedQuestionObjects = questions.filter(q => selectedQuestions.has(q.id));
    return (
      <AssessmentBuilder
        questions={selectedQuestionObjects}
        onSave={(assessment) => {
          console.log('Assessment created:', assessment);
          setShowAssessmentBuilder(false);
          setSelectedQuestions(new Set());
        }}
        onCancel={() => setShowAssessmentBuilder(false)}
      />
    );
  }

  return (
  <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
      <h1 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Question Bank</h1>
      <p className="text-blue-100 mb-4 text-sm sm:text-base">
        Manage, create, and organize your question repository
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setShowQuestionEditor(true)}
          className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg flex items-center space-x-2 transition-all text-sm sm:text-base"
        >
          <Plus className="h-4 w-4" />
          <span>Create Question</span>
        </button>
        <button
          onClick={() => setShowBulkUpload(true)}
          className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg flex items-center space-x-2 transition-all text-sm sm:text-base"
        >
          <Upload className="h-4 w-4" />
          <span>Bulk Upload</span>
        </button>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg flex items-center space-x-2 transition-all text-sm sm:text-base"
        >
          <Filter className="h-4 w-4" />
          <span>Filters</span>
        </button>
      </div>
    </div>

    {/* Search and Actions Bar */}
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1 max-w-full sm:max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions, topics, or tags..."
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
              aria-label="Search questions"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3 flex-wrap">
          <span className="text-sm text-gray-600 whitespace-nowrap">
            {filteredQuestions.length} questions
            {selectedQuestions.size > 0 && ` • ${selectedQuestions.size} selected`}
          </span>

          {selectedQuestions.size > 0 && (
            <>
              <button
                onClick={() => setShowAssessmentBuilder(true)}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2 text-sm"
              >
                <FileText className="h-4 w-4" />
                <span>Build Assessment</span>
              </button>
              <button
                onClick={handleDeleteSelected}
                className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center space-x-2 text-sm"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>

    {/* Filters Panel */}
    {showFilters && (
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          <button
            onClick={clearFilters}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            aria-label="Clear all filters"
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <select
              id="subject"
              value={filters.subject}
              onChange={(e) => handleFilterChange('subject', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">All Subjects</option>
              <option value="mathematics">Mathematics</option>
              <option value="english">English</option>
              <option value="kiswahili">Kiswahili</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="biology">Biology</option>
            </select>
          </div>

          <div>
            <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 mb-1">
              Difficulty
            </label>
            <select
              id="difficulty"
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">All Levels</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
              Question Type
            </label>
            <select
              id="type"
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">All Types</option>
              <option value="mcq">Multiple Choice</option>
              <option value="essay">Essay</option>
              <option value="structured">Structured</option>
              <option value="math">Mathematics</option>
            </select>
          </div>

          <div>
            <label htmlFor="source" className="block text-sm font-medium text-gray-700 mb-1">
              Source
            </label>
            <select
              id="source"
              value={filters.source}
              onChange={(e) => handleFilterChange('source', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">All Sources</option>
              <option value="past_paper">Past Papers</option>
              <option value="teacher_made">Teacher Made</option>
              <option value="ai_generated">AI Generated</option>
            </select>
          </div>
        </div>
      </div>
    )}

    {/* Questions List */}
    <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
      {/* List Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50 min-w-[600px]">
        <div className="flex items-center space-x-4">
          <label className="flex items-center flex-shrink-0">
            <input
              type="checkbox"
              checked={selectedQuestions.size === filteredQuestions.length && filteredQuestions.length > 0}
              onChange={handleSelectAll}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              aria-label="Select all questions"
            />
            <span className="ml-2 text-sm text-gray-700">Select All</span>
          </label>
          <div className="flex-1 grid grid-cols-6 gap-4 text-sm font-medium text-gray-700">
            <span>Question</span>
            <span>Type</span>
            <span>Difficulty</span>
            <span>Source</span>
            <span>Usage</span>
            <span>Actions</span>
          </div>
        </div>
      </div>

      {/* Questions */}
      <div className="divide-y divide-gray-200 min-w-[600px]">
        {filteredQuestions.map((question) => (
          <div key={question.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start space-x-4">
              <label className="flex items-center mt-1 flex-shrink-0">
                <input
                  type="checkbox"
                  checked={selectedQuestions.has(question.id)}
                  onChange={() => handleQuestionSelect(question.id)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  aria-label={`Select question ${question.content.slice(0, 20)}...`}
                />
              </label>

              <div className="flex-1 grid grid-cols-6 gap-4">
                {/* Question Content */}
                <div className="col-span-1">
                  <p className="text-sm text-gray-900 line-clamp-2 mb-2">{question.content}</p>
                  <div className="flex flex-wrap gap-1">
                    {question.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {question.tags.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        +{question.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>

                {/* Type */}
                <div className="flex items-center">
                  <span
                    className={`px-2 py-1 text-xs rounded-full font-medium ${getTypeColor(
                      question.type
                    )}`}
                  >
                    {question.type.toUpperCase()}
                  </span>
                </div>

                {/* Difficulty */}
                <div className="flex items-center">
                  <span
                    className={`px-2 py-1 text-xs rounded-full font-medium ${getDifficultyColor(
                      question.difficulty
                    )}`}
                  >
                    {question.difficulty}
                  </span>
                </div>

                {/* Source */}
                <div className="flex items-center space-x-2">
                  {getSourceIcon(question.source)}
                  <span className="text-sm text-gray-600 capitalize">
                    {question.source.replace('_', ' ')}
                  </span>
                </div>

                {/* Usage Stats */}
                <div className="text-sm text-gray-600">
                  <div>Used: {question.usageCount}x</div>
                  <div>Avg: {question.averageScore}%</div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                    <span>{question.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setSelectedQuestion(question);
                      setShowPreview(true);
                    }}
                    className="p-1 text-gray-400 hover:text-blue-600 rounded"
                    title="Preview"
                    aria-label="Preview question"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedQuestion(question);
                      setShowQuestionEditor(true);
                    }}
                    className="p-1 text-gray-400 hover:text-green-600 rounded"
                    title="Edit"
                    aria-label="Edit question"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this question?')) {
                        setQuestions((prev) => prev.filter((q) => q.id !== question.id));
                      }
                    }}
                    className="p-1 text-gray-400 hover:text-red-600 rounded"
                    title="Delete"
                    aria-label="Delete question"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    className="p-1 text-gray-400 hover:text-purple-600 rounded"
                    title="Share"
                    aria-label="Share question"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Questions Found */}
      {filteredQuestions.length === 0 && (
        <div className="p-12 text-center">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
          <p className="text-gray-600 mb-4 max-w-xs mx-auto">
            {filters.searchTerm ||
            Object.values(filters).some((f) =>
              Array.isArray(f) ? f.length > 0 : f
            )
              ? 'Try adjusting your search or filters'
              : 'Start building your question bank by creating or uploading questions'}
          </p>
          <button
            onClick={() => setShowQuestionEditor(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Create First Question
          </button>
        </div>
      )}
    </div>

    {/* Question Preview Modal */}
    {showPreview && selectedQuestion && (
      <QuestionPreview
        question={selectedQuestion}
        onClose={() => {
          setShowPreview(false);
          setSelectedQuestion(null);
        }}
        onEdit={() => {
          setShowPreview(false);
          setShowQuestionEditor(true);
        }}
        onRate={(rating) => handleRateQuestion(selectedQuestion.id, rating)}
      />
    )}
  </div>
);
}