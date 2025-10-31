import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Star,
  Copy,
  Eye,
  BookOpen
} from 'lucide-react';
import { AssessmentRubric, RubricCriterion, RubricLevel } from '../../types/grading';

interface RubricManagerProps {
  examId?: string;
  questionId?: string;
  onSave: (rubric: AssessmentRubric) => void;
  onCancel: () => void;
  existingRubric?: AssessmentRubric;
}

export function RubricManager({ examId, questionId, onSave, onCancel, existingRubric }: RubricManagerProps) {
  const [rubric, setRubric] = useState<Partial<AssessmentRubric>>({
    name: '',
    description: '',
    examId,
    questionId,
    criteria: [],
    totalPoints: 0,
    isTemplate: false
  });
  const [templates, setTemplates] = useState<AssessmentRubric[]>([]);
  const [showTemplates, setShowTemplates] = useState(false);

  useEffect(() => {
    if (existingRubric) {
      setRubric(existingRubric);
    }
    
    // Load rubric templates
    const mockTemplates: AssessmentRubric[] = [
      {
        id: 'template1',
        name: 'Essay Writing Rubric',
        description: 'Standard rubric for essay assessment',
        criteria: [
          {
            id: 'c1',
            name: 'Content & Ideas',
            description: 'Quality and relevance of ideas presented',
            maxPoints: 25,
            levels: [
              { id: 'l1', score: 25, descriptor: 'Excellent', description: 'Ideas are original, well-developed, and highly relevant' },
              { id: 'l2', score: 20, descriptor: 'Good', description: 'Ideas are clear, developed, and relevant' },
              { id: 'l3', score: 15, descriptor: 'Satisfactory', description: 'Ideas are adequate and mostly relevant' },
              { id: 'l4', score: 10, descriptor: 'Needs Improvement', description: 'Ideas are unclear or not well developed' },
              { id: 'l5', score: 0, descriptor: 'Inadequate', description: 'Ideas are missing or irrelevant' }
            ]
          },
          {
            id: 'c2',
            name: 'Organization & Structure',
            description: 'Logical flow and structure of the response',
            maxPoints: 20,
            levels: [
              { id: 'l1', score: 20, descriptor: 'Excellent', description: 'Clear introduction, body, and conclusion with smooth transitions' },
              { id: 'l2', score: 16, descriptor: 'Good', description: 'Well-organized with clear structure' },
              { id: 'l3', score: 12, descriptor: 'Satisfactory', description: 'Generally organized with some structure' },
              { id: 'l4', score: 8, descriptor: 'Needs Improvement', description: 'Some organization but lacks clear structure' },
              { id: 'l5', score: 0, descriptor: 'Inadequate', description: 'No clear organization or structure' }
            ]
          }
        ],
        totalPoints: 45,
        createdBy: 'system',
        createdAt: '2024-01-01T00:00:00Z',
        isTemplate: true
      }
    ];
    setTemplates(mockTemplates);
  }, [existingRubric, examId, questionId]);

  const addCriterion = () => {
    const newCriterion: RubricCriterion = {
      id: `criterion_${Date.now()}`,
      name: '',
      description: '',
      maxPoints: 10,
      levels: [
        { id: `level_${Date.now()}_1`, score: 10, descriptor: 'Excellent', description: '' },
        { id: `level_${Date.now()}_2`, score: 8, descriptor: 'Good', description: '' },
        { id: `level_${Date.now()}_3`, score: 6, descriptor: 'Satisfactory', description: '' },
        { id: `level_${Date.now()}_4`, score: 4, descriptor: 'Needs Improvement', description: '' },
        { id: `level_${Date.now()}_5`, score: 0, descriptor: 'Inadequate', description: '' }
      ]
    };
    
    setRubric(prev => ({
      ...prev,
      criteria: [...(prev.criteria || []), newCriterion]
    }));
    updateTotalPoints();
  };

  const removeCriterion = (criterionId: string) => {
    setRubric(prev => ({
      ...prev,
      criteria: prev.criteria?.filter(c => c.id !== criterionId) || []
    }));
    updateTotalPoints();
  };

  const updateCriterion = (criterionId: string, updates: Partial<RubricCriterion>) => {
    setRubric(prev => ({
      ...prev,
      criteria: prev.criteria?.map(c => 
        c.id === criterionId ? { ...c, ...updates } : c
      ) || []
    }));
    updateTotalPoints();
  };

  const updateLevel = (criterionId: string, levelId: string, updates: Partial<RubricLevel>) => {
    setRubric(prev => ({
      ...prev,
      criteria: prev.criteria?.map(c => 
        c.id === criterionId 
          ? {
              ...c,
              levels: c.levels.map(l => 
                l.id === levelId ? { ...l, ...updates } : l
              )
            }
          : c
      ) || []
    }));
  };

  const updateTotalPoints = () => {
    const total = rubric.criteria?.reduce((sum, criterion) => sum + criterion.maxPoints, 0) || 0;
    setRubric(prev => ({ ...prev, totalPoints: total }));
  };

  const loadTemplate = (template: AssessmentRubric) => {
    setRubric({
      ...template,
      id: undefined,
      examId,
      questionId,
      isTemplate: false,
      name: `${template.name} (Copy)`
    });
    setShowTemplates(false);
  };

  const handleSave = () => {
    if (!rubric.name || !rubric.criteria?.length) {
      alert('Please provide a name and at least one criterion');
      return;
    }

    const completeRubric: AssessmentRubric = {
      id: rubric.id || `rubric_${Date.now()}`,
      name: rubric.name,
      description: rubric.description || '',
      examId,
      questionId,
      criteria: rubric.criteria,
      totalPoints: rubric.totalPoints || 0,
      createdBy: 'current_user',
      createdAt: new Date().toISOString(),
      isTemplate: rubric.isTemplate || false
    };

    onSave(completeRubric);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {existingRubric ? 'Edit Rubric' : 'Create Assessment Rubric'}
            </h2>
            <p className="text-gray-600 mt-1">Define criteria and scoring levels for consistent evaluation</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              <BookOpen className="h-4 w-4" />
              <span>Templates</span>
            </button>
            <button
              onClick={onCancel}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Templates Panel */}
          {showTemplates && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-3">Rubric Templates</h3>
              <div className="space-y-2">
                {templates.map(template => (
                  <div key={template.id} className="flex items-center justify-between p-3 bg-white rounded border">
                    <div>
                      <h4 className="font-medium text-gray-900">{template.name}</h4>
                      <p className="text-sm text-gray-600">{template.description}</p>
                      <p className="text-xs text-gray-500">{template.criteria.length} criteria • {template.totalPoints} points</p>
                    </div>
                    <button
                      onClick={() => loadTemplate(template)}
                      className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      <Copy className="h-4 w-4" />
                      <span>Use Template</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Basic Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rubric Name *
                </label>
                <input
                  type="text"
                  value={rubric.name || ''}
                  onChange={(e) => setRubric(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Essay Writing Rubric"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Points
                </label>
                <input
                  type="number"
                  value={rubric.totalPoints || 0}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={rubric.description || ''}
                onChange={(e) => setRubric(prev => ({ ...prev, description: e.target.value }))}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Brief description of what this rubric assesses"
              />
            </div>
          </div>

          {/* Criteria */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Assessment Criteria</h3>
              <button
                onClick={addCriterion}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <Plus className="h-4 w-4" />
                <span>Add Criterion</span>
              </button>
            </div>

            <div className="space-y-6">
              {rubric.criteria?.map((criterion, index) => (
                <div key={criterion.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Criterion Name *
                        </label>
                        <input
                          type="text"
                          value={criterion.name}
                          onChange={(e) => updateCriterion(criterion.id, { name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., Content & Ideas"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Max Points *
                        </label>
                        <input
                          type="number"
                          value={criterion.maxPoints}
                          onChange={(e) => {
                            updateCriterion(criterion.id, { maxPoints: Number(e.target.value) });
                            setTimeout(updateTotalPoints, 0);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          min="1"
                        />
                      </div>
                      <div className="flex items-end">
                        <button
                          onClick={() => removeCriterion(criterion.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={criterion.description}
                      onChange={(e) => updateCriterion(criterion.id, { description: e.target.value })}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Describe what this criterion assesses"
                    />
                  </div>

                  {/* Performance Levels */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Performance Levels</h4>
                    <div className="space-y-3">
                      {criterion.levels.map((level, levelIndex) => (
                        <div key={level.id} className="grid grid-cols-1 md:grid-cols-4 gap-3 p-3 bg-gray-50 rounded">
                          <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1">Score</label>
                            <input
                              type="number"
                              value={level.score}
                              onChange={(e) => updateLevel(criterion.id, level.id, { score: Number(e.target.value) })}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                              min="0"
                              max={criterion.maxPoints}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1">Level</label>
                            <input
                              type="text"
                              value={level.descriptor}
                              onChange={(e) => updateLevel(criterion.id, level.id, { descriptor: e.target.value })}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                              placeholder="e.g., Excellent"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                            <input
                              type="text"
                              value={level.description}
                              onChange={(e) => updateLevel(criterion.id, level.id, { description: e.target.value })}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                              placeholder="Describe this performance level"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )) || (
                <div className="text-center py-8 text-gray-500">
                  <Star className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No criteria added yet. Click "Add Criterion" to get started.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            {rubric.criteria?.length || 0} criteria • {rubric.totalPoints || 0} total points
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
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4" />
              <span>Save Rubric</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}