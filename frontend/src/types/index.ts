export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher' | 'hod' | 'exam_officer' | 'principal' | 'parent' | 'admin';
  schoolId: string;
  classId?: string;
  subjects?: string[];
  profileImage?: string;
}

export interface School {
  id: string;
  name: string;
  county: string;
  type: 'public' | 'private';
  students: number;
  teachers: number;
  established: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  form: number;
  strands: Strand[];
}

export interface Strand {
  id: string;
  name: string;
  subStrands: SubStrand[];
}

export interface SubStrand {
  id: string;
  name: string;
  competencies: string[];
}

export interface Question {
  id: string;
  type: 'mcq' | 'essay' | 'structured' | 'math' | 'diagram';
  content: string;
  options?: string[];
  correctAnswer?: string | string[];
  rubric?: Rubric;
  points: number;
  strandId: string;
  subStrandId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  bloomsLevel: string;
  estimatedTime: number;
}

export interface Rubric {
  id: string;
  criteria: RubricCriterion[];
  totalPoints: number;
}

export interface RubricCriterion {
  id: string;
  name: string;
  description: string;
  levels: RubricLevel[];
}

export interface RubricLevel {
  score: number;
  descriptor: string;
  keywords: string[];
}

export interface Exam {
  id: string;
  title: string;
  subjectId: string;
  form: number;
  duration: number;
  totalMarks: number;
  questions: Question[];
  settings: ExamSettings;
  scheduledDate: string;
  createdBy: string;
  status: 'draft' | 'scheduled' | 'active' | 'completed' | 'archived';
}

export interface ExamSettings {
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  preventCopyPaste: boolean;
  enableProctoring: boolean;
  allowCalculator: boolean;
  showResultsImmediately: boolean;
  maxAttempts: number;
  passingScore: number;
}

export interface ExamSitting {
  id: string;
  examId: string;
  studentId: string;
  startTime: string;
  endTime?: string;
  status: 'not_started' | 'in_progress' | 'submitted' | 'auto_submitted';
  responses: ExamResponse[];
  proctorEvents: ProctorEvent[];
  deviceInfo: DeviceInfo;
  ipAddress: string;
}

export interface ExamResponse {
  questionId: string;
  answer: string | string[];
  aiScore?: number;
  teacherScore?: number;
  aiRationale?: string;
  teacherFeedback?: string;
  timeSpent: number;
  flagged: boolean;
}

export interface ProctorEvent {
  id: string;
  type: 'tab_switch' | 'window_blur' | 'paste_attempt' | 'right_click' | 'fullscreen_exit';
  timestamp: string;
  details: string;
  severity: 'low' | 'medium' | 'high';
}

export interface DeviceInfo {
  userAgent: string;
  screenResolution: string;
  timezone: string;
  platform: string;
}

export interface AnalyticsData {
  subjectPerformance: SubjectPerformance[];
  strandAnalysis: StrandAnalysis[];
  classComparison: ClassComparison[];
  studentProgress: StudentProgress[];
  examInsights: ExamInsights;
}

export interface SubjectPerformance {
  subject: string;
  averageScore: number;
  passRate: number;
  improvement: number;
}

export interface StrandAnalysis {
  strand: string;
  mastery: number;
  weakAreas: string[];
  recommendations: string[];
}

export interface ClassComparison {
  class: string;
  averageScore: number;
  rank: number;
  totalStudents: number;
}

export interface StudentProgress {
  studentId: string;
  studentName: string;
  overallGrade: string;
  trend: 'improving' | 'declining' | 'stable';
  riskLevel: 'low' | 'medium' | 'high';
  recommendations: string[];
}

export interface ExamInsights {
  totalExams: number;
  averageDuration: number;
  completionRate: number;
  integrityScore: number;
  commonIssues: string[];
}

// AI Question Generation Parameters
export interface AIGenerationParams {
  subject: string;
  grade: number;
  topics: string;
  questionCount: number;
  questionType: 'mcq' | 'essay' | 'structured' | 'math' | 'diagram' | 'mixed';
  difficulty: 'easy' | 'medium' | 'hard';
  strandId: string;
  subStrandId: string;
  bloomsLevel: string;
}