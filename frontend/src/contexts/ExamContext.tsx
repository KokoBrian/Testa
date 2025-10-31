import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Exam, Question, ExamSitting, AnalyticsData } from '../types';

interface ExamContextType {
  exams: Exam[];
  currentExam: Exam | null;
  currentSitting: ExamSitting | null;
  analytics: AnalyticsData | null;
  createExam: (exam: Partial<Exam>) => Promise<string>;
  startExam: (examId: string, studentId: string) => Promise<string>;
  submitAnswer: (questionId: string, answer: string | string[]) => void;
  submitExam: () => Promise<void>;
  getAnalytics: () => Promise<AnalyticsData>;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

// Mock data
const mockQuestions: Question[] = [
  {
    id: 'q1',
    type: 'mcq',
    content: 'What is the capital of Kenya?',
    options: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru'],
    correctAnswer: 'Nairobi',
    points: 2,
    strandId: 'strand1',
    subStrandId: 'substrand1',
    difficulty: 'easy',
    bloomsLevel: 'remember',
    estimatedTime: 1
  },
  {
    id: 'q2',
    type: 'essay',
    content: 'Discuss the impact of climate change on agricultural practices in Kenya. (20 marks)',
    points: 20,
    strandId: 'strand2',
    subStrandId: 'substrand2',
    difficulty: 'hard',
    bloomsLevel: 'analyze',
    estimatedTime: 25,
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
  }
];

const mockAnalytics: AnalyticsData = {
  subjectPerformance: [
    { subject: 'Mathematics', averageScore: 72, passRate: 85, improvement: 5 },
    { subject: 'English', averageScore: 68, passRate: 78, improvement: -2 },
    { subject: 'Kiswahili', averageScore: 75, passRate: 88, improvement: 8 }
  ],
  strandAnalysis: [
    { 
      strand: 'Algebra', 
      mastery: 68, 
      weakAreas: ['Quadratic Equations', 'Logarithms'], 
      recommendations: ['More practice on factoring', 'Visual aids for complex numbers'] 
    }
  ],
  classComparison: [
    { class: 'Form 4A', averageScore: 74, rank: 1, totalStudents: 42 },
    { class: 'Form 4B', averageScore: 69, rank: 2, totalStudents: 38 }
  ],
  studentProgress: [
    {
      studentId: '2',
      studentName: 'John Kimani',
      overallGrade: 'B+',
      trend: 'improving',
      riskLevel: 'low',
      recommendations: ['Focus on essay writing', 'Join mathematics club']
    }
  ],
  examInsights: {
    totalExams: 45,
    averageDuration: 87,
    completionRate: 94,
    integrityScore: 96,
    commonIssues: ['Time management', 'Essay structure']
  }
};

export function ExamProvider({ children }: { children: ReactNode }) {
  const [exams, setExams] = useState<Exam[]>([]);
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);
  const [currentSitting, setCurrentSitting] = useState<ExamSitting | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);

  const createExam = async (examData: Partial<Exam>): Promise<string> => {
    const newExam: Exam = {
      id: `exam_${Date.now()}`,
      title: examData.title || 'Untitled Exam',
      subjectId: examData.subjectId || '',
      form: examData.form || 1,
      duration: examData.duration || 60,
      totalMarks: examData.totalMarks || 0,
      questions: examData.questions || [],
      settings: examData.settings || {
        randomizeQuestions: false,
        randomizeOptions: false,
        preventCopyPaste: true,
        enableProctoring: true,
        allowCalculator: false,
        showResultsImmediately: false,
        maxAttempts: 1,
        passingScore: 50
      },
      scheduledDate: examData.scheduledDate || new Date().toISOString(),
      createdBy: examData.createdBy || '',
      status: 'draft'
    };

    setExams(prev => [...prev, newExam]);
    return newExam.id;
  };

  const startExam = async (examId: string, studentId: string): Promise<string> => {
    const exam = exams.find(e => e.id === examId);
    if (!exam) throw new Error('Exam not found');

    const sitting: ExamSitting = {
      id: `sitting_${Date.now()}`,
      examId,
      studentId,
      startTime: new Date().toISOString(),
      status: 'in_progress',
      responses: [],
      proctorEvents: [],
      deviceInfo: {
        userAgent: navigator.userAgent,
        screenResolution: `${screen.width}x${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        platform: navigator.platform
      },
      ipAddress: '192.168.1.1' // Mock IP
    };

    setCurrentExam(exam);
    setCurrentSitting(sitting);
    return sitting.id;
  };

  const submitAnswer = (questionId: string, answer: string | string[]) => {
    if (!currentSitting) return;

    setCurrentSitting(prev => {
      if (!prev) return prev;
      
      const existingResponseIndex = prev.responses.findIndex(r => r.questionId === questionId);
      const newResponse = {
        questionId,
        answer,
        timeSpent: Math.floor(Math.random() * 300), // Mock time
        flagged: false
      };

      if (existingResponseIndex >= 0) {
        const updatedResponses = [...prev.responses];
        updatedResponses[existingResponseIndex] = newResponse;
        return { ...prev, responses: updatedResponses };
      } else {
        return { ...prev, responses: [...prev.responses, newResponse] };
      }
    });
  };

  const submitExam = async (): Promise<void> => {
    if (!currentSitting) return;

    // Simulate AI grading
    const gradedResponses = currentSitting.responses.map(response => ({
      ...response,
      aiScore: Math.floor(Math.random() * 10) + 1,
      aiRationale: 'AI analysis shows good understanding of key concepts.'
    }));

    setCurrentSitting(prev => prev ? {
      ...prev,
      endTime: new Date().toISOString(),
      status: 'submitted',
      responses: gradedResponses
    } : null);
  };

  const getAnalytics = async (): Promise<AnalyticsData> => {
    setAnalytics(mockAnalytics);
    return mockAnalytics;
  };

  return (
    <ExamContext.Provider value={{
      exams,
      currentExam,
      currentSitting,
      analytics,
      createExam,
      startExam,
      submitAnswer,
      submitExam,
      getAnalytics
    }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (context === undefined) {
    throw new Error('useExam must be used within an ExamProvider');
  }
  return context;
}