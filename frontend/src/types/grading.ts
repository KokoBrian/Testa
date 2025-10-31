export interface GradingResult {
  id: string;
  questionId: string;
  studentId: string;
  examId: string;
  studentAnswer: string | string[];
  aiScore: number;
  aiMaxScore: number;
  aiRationale: string;
  aiConfidence: 'high' | 'medium' | 'low';
  aiKeywords: string[];
  teacherScore?: number;
  teacherFeedback?: string;
  finalScore: number;
  status: 'auto_graded' | 'teacher_reviewed' | 'override_needed' | 'finalized';
  rubricScores?: RubricScore[];
  flagged: boolean;
  flagReason?: string;
  gradedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface RubricScore {
  criterionId: string;
  criterionName: string;
  aiScore: number;
  teacherScore?: number;
  maxScore: number;
  feedback?: string;
}

export interface GradingSession {
  id: string;
  examId: string;
  teacherId: string;
  totalQuestions: number;
  autoGraded: number;
  teacherReviewed: number;
  overrideNeeded: number;
  finalized: number;
  status: 'in_progress' | 'completed' | 'locked';
  startedAt: string;
  completedAt?: string;
}

export interface GradingAuditLog {
  id: string;
  gradingResultId: string;
  teacherId: string;
  action: 'score_override' | 'feedback_added' | 'status_changed' | 'finalized';
  previousValue: any;
  newValue: any;
  reason?: string;
  timestamp: string;
}

export interface PlagiarismCheck {
  id: string;
  studentId: string;
  questionId: string;
  similarityScore: number;
  matchedSources: string[];
  flagged: boolean;
  checkedAt: string;
}
export interface QuestionAssignment {
  id: string;
  examId: string;
  questionId: string;
  assignedTeacherId: string;
  assignedBy: string;
  assignedAt: string;
  status: 'assigned' | 'in_progress' | 'completed';
}

export interface AssessmentRubric {
  id: string;
  name: string;
  description: string;
  examId?: string;
  questionId?: string;
  criteria: RubricCriterion[];
  totalPoints: number;
  createdBy: string;
  createdAt: string;
  isTemplate: boolean;
}

export interface RubricCriterion {
  id: string;
  name: string;
  description: string;
  maxPoints: number;
  levels: RubricLevel[];
}

export interface RubricLevel {
  id: string;
  score: number;
  descriptor: string;
  description: string;
}