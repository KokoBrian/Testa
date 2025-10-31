import React, { useState } from 'react';
import { useExam } from '../../contexts/ExamContext';
import { AIGenerationParams, Question, ExamSettings,  } from '../../types';
import { 
  Plus, 
  FileText, 
  Settings, 
  Save, 
  Eye,
  Brain,
  Clock,
  Users,
  Shield,
  BarChart3
} from 'lucide-react';
import { QuestionEditor } from './QuestionEditor';
import { ExamPreview } from './ExamPreview';

export function ExamBuilder() {
  const { createExam } = useExam();
  const [examTitle, setExamTitle] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedForm, setSelectedForm] = useState(1);
  const [duration, setDuration] = useState(90);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [showQuestionEditor, setShowQuestionEditor] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [settings, setSettings] = useState<ExamSettings>({
    randomizeQuestions: false,
    randomizeOptions: true,
    preventCopyPaste: true,
    enableProctoring: true,
    allowCalculator: false,
    showResultsImmediately: false,
    maxAttempts: 1,
    passingScore: 50
  });
/* ---------- STATE ---------- */
const [showAIGenerator, setShowAIGenerator] = useState(false);
const [aiGenerationParams, setAIGenerationParams] = useState({
  subject: selectedSubject || "",
  grade: selectedForm || 1,
  topics: "",
  questionCount: 5,
  questionType: "mixed",
  difficulty: "medium",
});

/* ---------- SUBJECTS ---------- */
const subjects = [
  'Mathematics',
  'English',
  'Kiswahili',
  'Physics',
  'Chemistry',
  'Biology',
  'Geography',
  'History',
  'CRE',
  'Business Studies'
];

/* ---------- ADD QUESTION ---------- */
const handleAddQuestion = (question: Question) => {
  setQuestions(prev => [...prev, { ...question, id: `q_${Date.now()}` }]);
  setShowQuestionEditor(false);
};

/* ---------- SAVE EXAM ---------- */
const handleSaveExam = async () => {
  if (!examTitle || !selectedSubject || questions.length === 0) {
    alert('Please fill in all required fields and add at least one question.');
    return;
  }

  const totalMarks = questions.reduce((sum, q) => sum + q.points, 0);

  await createExam({
    title: examTitle,
    subjectId: selectedSubject,
    form: selectedForm,
    duration,
    totalMarks,
    questions,
    settings,
    scheduledDate: new Date().toISOString(),
    createdBy: 'current_user',
    status: 'draft'
  });

  alert('Exam saved successfully!');
};

/* ---------- AI QUESTION GENERATOR (Mock) ---------- */
const generateAIQuestions = async (params: AIGenerationParams) => {
  // Simulate loading delay
  await new Promise((res) => setTimeout(res, 1000));

  // Create mock questions
 const mockQuestions: Question[] = Array.from({ length: params.questionCount }, (_, i) => {
    const isMCQ = params.questionType === "mcq" || (params.questionType === "mixed" && i % 2 === 0);
    
    return {
      id: `q_${Date.now()}_${i}`,
      type: isMCQ ? "mcq" : "essay",
      content: `${params.subject} Question ${i + 1} on ${params.topics || "General Topic"}`,
      points: isMCQ ? 1 : 5,
      estimatedTime: isMCQ ? 2 : 5,
      options: isMCQ ? ["Option A", "Option B", "Option C", "Option D"] : undefined,
      correctAnswer: isMCQ ? "Option A" : undefined,
      strandId: "mock-strand-id",      // Replace with actual strandId if needed
      subStrandId: "mock-substrand-id",// Replace with actual subStrandId if needed
      difficulty: params.difficulty || "medium",
      bloomsLevel: "Understanding",    // You can randomize this or allow input
      rubric: undefined,               // Optional: Add rubric if needed
    };
  });

  setQuestions((prev) => [...prev, ...mockQuestions]);
  alert(`${params.questionCount} questions generated using AI (mock).`);
};

/* ---------- PREVIEW ---------- */
if (showPreview) {
  return (
    <ExamPreview
      title={examTitle}
      questions={questions}
      duration={duration}
      onClose={() => setShowPreview(false)}
      onEdit={() => setShowPreview(false)}
    />
  );
}

 return (
  <div className="max-w-full mx-auto p-4 sm:p-6 space-y-4 sm:space-y-6">

    {/* Header */}
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Create New Exam</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">
            Build secure, AI-enhanced assessments for your students
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
          <button
            onClick={() => setShowPreview(true)}
            disabled={questions.length === 0}
            className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto text-xs sm:text-sm"
          >
            <Eye className="h-4 w-4 sm:h-5 sm:w-5"/>
            <span>Preview</span>
          </button>
          <button
            onClick={handleSaveExam}
            className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 w-full sm:w-auto text-xs sm:text-sm"
          >
            <Save className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>Save Exam</span>
          </button>
        </div>
      </div>

      {/* Basic Information */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Exam Title *</label>
          <input
            type="text"
            value={examTitle}
            onChange={(e) => setExamTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
            placeholder="e.g. Mathematics End Term Exam"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
          >
            <option value="">Select Subject</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Form</label>
          <select
            value={selectedForm}
            onChange={(e) => setSelectedForm(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
          >
            <option value={1}>Form 1</option>
            <option value={2}>Form 2</option>
            <option value={3}>Form 3</option>
            <option value={4}>Form 4</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
            min={30}
            max={240}
          />
        </div>
      </div>
    </div>

    {/* Questions Section */}
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Questions ({questions.length})</h2>
          <p className="text-sm text-gray-600">
            Total Marks: {questions.reduce((sum, q) => sum + q.points, 0)}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
          <button
            onClick={()=> setShowAIGenerator(true)}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 w-full sm:w-auto"
          >
            <Brain className="h-4 w-4" />
            <span>AI Generate</span>
          </button>
          <button
            onClick={() => setShowQuestionEditor(true)}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Add Question</span>
          </button>
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No questions added yet</h3>
          <p className="text-gray-600 mb-4">Start building your exam by adding questions or using AI generation</p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-3">
            <button
              onClick={() => setShowQuestionEditor(true)}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full sm:w-auto"
            >
              <Plus className="h-4 w-4" />
              <span>Add First Question</span>
            </button>
            <button
              onClick={()=> setShowAIGenerator(true)}
              className="flex items-center justify-center space-x-2 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 w-full sm:w-auto"
            >
              <Brain className="h-4 w-4" />
              <span>Generate with AI</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((question, index) => (
            <div key={question.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 space-y-2 sm:space-y-0">
                <div className="flex items-center space-x-2">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-medium">Q{index + 1}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    question.type === 'mcq' ? 'bg-green-100 text-green-700' :
                    question.type === 'essay' ? 'bg-purple-100 text-purple-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>{question.type.toUpperCase()}</span>
                  <span className="text-sm text-gray-500">{question.points} marks</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-500">{question.estimatedTime} min</span>
                </div>
              </div>
              <p className="text-gray-900 mb-3">{question.content}</p>
              {question.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {question.options.map((option, optionIndex) => (
                    <div key={optionIndex} className={`p-2 text-sm rounded ${
                      option === question.correctAnswer 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-gray-50 text-gray-600'
                    }`}>
                      {String.fromCharCode(65 + optionIndex)}. {option}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>

    {/* Exam Settings */}
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      <div className="flex items-center space-x-2 mb-4 sm:mb-6">
        <Settings className="h-5 w-5 text-gray-600" />
        <h2 className="text-lg font-semibold text-gray-900">Exam Settings</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Security */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900 flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Security</span>
          </h3>
          <div className="space-y-2">
            <label className="flex items-center space-x-3">
              <input type="checkbox" checked={settings.enableProctoring} onChange={e => setSettings(prev => ({ ...prev, enableProctoring: e.target.checked }))} className="rounded border-gray-300 text-green-600 focus:ring-green-500"/>
              <span className="text-sm text-gray-700">Enable Proctoring</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" checked={settings.preventCopyPaste} onChange={e => setSettings(prev => ({ ...prev, preventCopyPaste: e.target.checked }))} className="rounded border-gray-300 text-green-600 focus:ring-green-500"/>
              <span className="text-sm text-gray-700">Prevent Copy/Paste</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" checked={settings.randomizeQuestions} onChange={e => setSettings(prev => ({ ...prev, randomizeQuestions: e.target.checked }))} className="rounded border-gray-300 text-green-600 focus:ring-green-500"/>
              <span className="text-sm text-gray-700">Randomize Questions</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" checked={settings.randomizeOptions} onChange={e => setSettings(prev => ({ ...prev, randomizeOptions: e.target.checked }))} className="rounded border-gray-300 text-green-600 focus:ring-green-500"/>
              <span className="text-sm text-gray-700">Randomize Options</span>
            </label>
          </div>
        </div>

        {/* Student Access */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900 flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Student Access</span>
          </h3>
          <div className="space-y-2">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Max Attempts</label>
              <input type="number" value={settings.maxAttempts} onChange={e => setSettings(prev => ({ ...prev, maxAttempts: Number(e.target.value) }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base" min={1} max={5} />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Passing Score (%)</label>
              <input type="number" value={settings.passingScore} onChange={e => setSettings(prev => ({ ...prev, passingScore: Number(e.target.value) }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base" min={0} max={100} />
            </div>
            <label className="flex items-center space-x-3">
              <input type="checkbox" checked={settings.allowCalculator} onChange={e => setSettings(prev => ({ ...prev, allowCalculator: e.target.checked }))} className="rounded border-gray-300 text-green-600 focus:ring-green-500"/>
              <span className="text-sm text-gray-700">Allow Calculator</span>
            </label>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900 flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Results</span>
          </h3>
          <label className="flex items-center space-x-3">
            <input type="checkbox" checked={settings.showResultsImmediately} onChange={e => setSettings(prev => ({ ...prev, showResultsImmediately: e.target.checked }))} className="rounded border-gray-300 text-green-600 focus:ring-green-500"/>
            <span className="text-sm text-gray-700">Show Results Immediately</span>
          </label>
        </div>
      </div>
    </div>

    {/* Question Editor Modal */}
    {showQuestionEditor && (
      <QuestionEditor
        onSave={handleAddQuestion}
        onCancel={() => setShowQuestionEditor(false)}
      />
    )}
 {/* AI Question Generator Modal */}
 {showAIGenerator && (
  <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-900">AI Exam Generator</h3>
        <button onClick={() => setShowAIGenerator(false)} className="text-gray-500 hover:text-gray-700">&times;</button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Subject *</label>
          <input
            type="text"
            value={aiGenerationParams.subject}
            onChange={(e) => setAIGenerationParams(prev => ({ ...prev, subject: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Grade Level</label>
          <select
            value={aiGenerationParams.grade}
            onChange={(e) => setAIGenerationParams(prev => ({ ...prev, grade: parseInt(e.target.value) }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            {[1, 2, 3, 4].map(f => (
              <option key={f} value={f}>Form {f}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Topics (comma-separated)</label>
          <input
            type="text"
            value={aiGenerationParams.topics}
            onChange={(e) => setAIGenerationParams(prev => ({ ...prev, topics: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            placeholder="e.g. Algebra, Geometry"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Number of Questions</label>
            <input
              type="number"
              min={1}
              max={20}
              value={aiGenerationParams.questionCount}
              onChange={(e) => setAIGenerationParams(prev => ({ ...prev, questionCount: parseInt(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Question Type</label>
            <select
              value={aiGenerationParams.questionType}
              onChange={(e) => setAIGenerationParams(prev => ({ ...prev, questionType: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="mcq">Multiple Choice</option>
              <option value="essay">Essay</option>
              <option value="short">Short Answer</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Difficulty</label>
          <select
            value={aiGenerationParams.difficulty}
            onChange={(e) => setAIGenerationParams(prev => ({ ...prev, difficulty: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          onClick={() => setShowAIGenerator(false)}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            setShowAIGenerator(false);
            generateAIQuestions(aiGenerationParams);
          }}
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Generate AI
        </button>
      </div>
    </div>
  </div>
)}
    {/* End of AI Question Generator Modal */}
  </div>
);
}