import React, { useState, useEffect } from 'react';
import { 
  Users, 
  User, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Save,
  X,
  Plus,
  Trash2
} from 'lucide-react';
import { QuestionAssignment } from '../../types/grading';
import { Question } from '../../types';

interface QuestionAssignmentProps {
  examId: string;
  questions: Question[];
  onSave: (assignments: QuestionAssignment[]) => void;
  onCancel: () => void;
}

interface Teacher {
  id: string;
  name: string;
  email: string;
  subjects: string[];
}

export function QuestionAssignmentComponent({ examId, questions, onSave, onCancel }: QuestionAssignmentProps) {
  const [assignments, setAssignments] = useState<QuestionAssignment[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [examCreator, setExamCreator] = useState<Teacher | null>(null);

  // Mock data for teachers
  useEffect(() => {
    const mockTeachers: Teacher[] = [
      { id: 'teacher1', name: 'Jane Wanjiku', email: 'jane@school.ac.ke', subjects: ['Mathematics', 'Physics'] },
      { id: 'teacher2', name: 'David Mwangi', email: 'david@school.ac.ke', subjects: ['English', 'Literature'] },
      { id: 'teacher3', name: 'Sarah Akinyi', email: 'sarah@school.ac.ke', subjects: ['Chemistry', 'Biology'] },
      { id: 'teacher4', name: 'Peter Kiprotich', email: 'peter@school.ac.ke', subjects: ['History', 'Geography'] }
    ];
    
    setTeachers(mockTeachers);
    setExamCreator(mockTeachers[0]); // Mock exam creator
    
    // Initialize assignments with exam creator as default
    const defaultAssignments = questions.map(question => ({
      id: `assignment_${question.id}`,
      examId,
      questionId: question.id,
      assignedTeacherId: mockTeachers[0].id,
      assignedBy: 'current_user',
      assignedAt: new Date().toISOString(),
      status: 'assigned' as const
    }));
    
    setAssignments(defaultAssignments);
  }, [examId, questions]);

  const handleAssignmentChange = (questionId: string, teacherId: string) => {
    setAssignments(prev => prev.map(assignment => 
      assignment.questionId === questionId 
        ? { ...assignment, assignedTeacherId: teacherId }
        : assignment
    ));
  };

  const handleBulkAssign = (teacherId: string) => {
    setAssignments(prev => prev.map(assignment => ({
      ...assignment,
      assignedTeacherId: teacherId
    })));
  };

  const handleSave = () => {
    onSave(assignments);
  };

  const getTeacherById = (teacherId: string) => {
    return teachers.find(t => t.id === teacherId);
  };

  const getAssignmentStats = () => {
    const stats = teachers.map(teacher => ({
      teacher,
      count: assignments.filter(a => a.assignedTeacherId === teacher.id).length
    }));
    return stats;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Question Assignment</h2>
            <p className="text-gray-600 mt-1">Assign specific questions to teachers for marking</p>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Assignment Overview */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Assignment Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {getAssignmentStats().map(({ teacher, count }) => (
                <div key={teacher.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{teacher.name}</p>
                      <p className="text-sm text-gray-600">{count} questions</p>
                    </div>
                    <button
                      onClick={() => handleBulkAssign(teacher.id)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Assign All
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Default Assignment Notice */}
          {examCreator && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">Default Assignment</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    All questions are currently assigned to <strong>{examCreator.name}</strong> (exam creator). 
                    You can reassign individual questions to other teachers below.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Question Assignments */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Assignments</h3>
            <div className="space-y-4">
              {questions.map((question, index) => {
                const assignment = assignments.find(a => a.questionId === question.id);
                const assignedTeacher = assignment ? getTeacherById(assignment.assignedTeacherId) : null;
                
                return (
                  <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-medium">
                            Q{index + 1}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            question.type === 'mcq' ? 'bg-green-100 text-green-700' :
                            question.type === 'essay' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {question.type.toUpperCase()}
                          </span>
                          <span className="text-sm text-gray-500">{question.points} marks</span>
                        </div>
                        <p className="text-gray-900 mb-3 line-clamp-2">{question.content}</p>
                      </div>
                      
                      <div className="ml-4 min-w-0 flex-shrink-0">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Assigned to:
                        </label>
                        <select
                          value={assignment?.assignedTeacherId || ''}
                          onChange={(e) => handleAssignmentChange(question.id, e.target.value)}
                          className="w-48 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          {teachers.map(teacher => (
                            <option key={teacher.id} value={teacher.id}>
                              {teacher.name}
                            </option>
                          ))}
                        </select>
                        
                        {assignedTeacher && (
                          <div className="mt-2 flex items-center space-x-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{assignedTeacher.email}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            {questions.length} questions • {teachers.length} teachers available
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
              <span>Save Assignments</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}