import React, { useState } from 'react';
import { Question } from '../../types';
import { X, Plus, Trash2, Brain, Save } from 'lucide-react';

interface QuestionEditorProps {
  onSave: (question: Question) => void;
  onCancel: () => void;
  question?: Question;
}

export function QuestionEditor({ onSave, onCancel, question }: QuestionEditorProps) {
  const [questionType, setQuestionType] = useState<Question['type']>(question?.type || 'mcq');
  const [content, setContent] = useState(question?.content || '');
  const [options, setOptions] = useState<string[]>(question?.options || ['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(question?.correctAnswer || '');
  const [points, setPoints] = useState(question?.points || 2);
  const [difficulty, setDifficulty] = useState<Question['difficulty']>(question?.difficulty || 'medium');
  const [estimatedTime, setEstimatedTime] = useState(question?.estimatedTime || 2);
  const [rubricCriteria, setRubricCriteria] = useState('');

  const handleAddOption = () => {
    setOptions(prev => [...prev, '']);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    setOptions(prev => prev.map((opt, i) => i === index ? value : opt));
  };

  const generateAIRubric = () => {
    // Mock AI rubric generation
    const mockRubric = `Content Knowledge (40%):
- Excellent (8-10): Demonstrates comprehensive understanding
- Good (6-7): Shows good grasp of concepts
- Fair (4-5): Basic understanding evident
- Poor (0-3): Limited or incorrect understanding

Analysis & Critical Thinking (30%):
- Excellent (6-8): Clear analysis and evaluation
- Good (4-5): Some analysis present
- Fair (2-3): Limited analysis
- Poor (0-1): No clear analysis

Communication (30%):
- Excellent (6-8): Clear, well-organized writing
- Good (4-5): Generally clear communication
- Fair (2-3): Some clarity issues
- Poor (0-1): Unclear communication`;

    setRubricCriteria(mockRubric);
  };

  const handleSave = () => {
    if (!content.trim()) {
      alert('Please enter the question content');
      return;
    }

    if (questionType === 'mcq') {
      const validOptions = options.filter(opt => opt.trim());
      if (validOptions.length < 2) {
        alert('Please provide at least 2 options');
        return;
      }
      if (!correctAnswer) {
        alert('Please select the correct answer');
        return;
      }
    }

    const newQuestion: Question = {
      id: question?.id || `q_${Date.now()}`,
      type: questionType,
      content: content.trim(),
      options: questionType === 'mcq' ? options.filter(opt => opt.trim()) : undefined,
      correctAnswer: questionType === 'mcq' ? correctAnswer : undefined,
      points,
      strandId: 'strand1', // Mock strand
      subStrandId: 'substrand1', // Mock substrand
      difficulty,
      bloomsLevel: 'remember', // Mock bloom's level
      estimatedTime,
      rubric: questionType === 'essay' && rubricCriteria ? {
        id: `rubric_${Date.now()}`,
        totalPoints: points,
        criteria: [{
          id: 'c1',
          name: 'Overall Assessment',
          description: rubricCriteria,
          levels: [
            { score: points, descriptor: 'Excellent', keywords: ['comprehensive', 'clear', 'accurate'] },
            { score: Math.floor(points * 0.7), descriptor: 'Good', keywords: ['adequate', 'mostly clear'] },
            { score: Math.floor(points * 0.5), descriptor: 'Fair', keywords: ['basic', 'some issues'] },
            { score: 0, descriptor: 'Poor', keywords: ['limited', 'unclear', 'incorrect'] }
          ]
        }]
      } : undefined
    };

    onSave(newQuestion);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {question ? 'Edit Question' : 'Add New Question'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Question Type and Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question Type
              </label>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as Question['type'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="mcq">Multiple Choice</option>
                <option value="essay">Essay</option>
                <option value="structured">Structured</option>
                <option value="math">Mathematics</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Points
              </label>
              <input
                type="number"
                value={points}
                onChange={(e) => setPoints(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min={1}
                max={50}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Question['difficulty'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time (minutes)
              </label>
              <input
                type="number"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min={1}
                max={60}
              />
            </div>
          </div>

          {/* Question Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question Content *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your question here..."
            />
          </div>

          {/* Multiple Choice Options */}
          {questionType === 'mcq' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Answer Options *
                </label>
                <button
                  onClick={handleAddOption}
                  className="flex items-center space-x-2 px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Option</span>
                </button>
              </div>
              <div className="space-y-3">
                {options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-600 w-6">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    />
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="correctAnswer"
                        value={option}
                        checked={correctAnswer === option}
                        onChange={(e) => setCorrectAnswer(e.target.value)}
                        className="text-green-600 focus:ring-green-500"
                      />
                      <span className="ml-2 text-sm text-gray-600">Correct</span>
                    </label>
                    {options.length > 2 && (
                      <button
                        onClick={() => handleRemoveOption(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Essay Rubric */}
          {questionType === 'essay' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Marking Rubric
                </label>
                <button
                  onClick={generateAIRubric}
                  className="flex items-center space-x-2 px-3 py-1 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  <Brain className="h-4 w-4" />
                  <span>AI Generate</span>
                </button>
              </div>
              <textarea
                value={rubricCriteria}
                onChange={(e) => setRubricCriteria(e.target.value)}
                rows={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Define the rubric criteria for marking this essay question..."
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4" />
              <span>Save Question</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}