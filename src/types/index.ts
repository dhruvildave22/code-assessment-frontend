export type Role = 'ADMIN' | 'MODERATOR' | 'CANDIDATE';
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type QuestionStatus = 'DRAFT' | 'READY' | 'PUBLISHED' | 'ARCHIVED';
export type SubmissionStatus =
  | 'PENDING'
  | 'RUNNING'
  | 'ACCEPTED'
  | 'WRONG_ANSWER'
  | 'TIME_LIMIT_EXCEEDED'
  | 'MEMORY_LIMIT_EXCEEDED'
  | 'RUNTIME_ERROR';

export interface User {
  id: number;
  email: string;
  name: string;
  role: Role;
  profilePicture?: string;
  createdAt: string;
}

export interface TestCase {
  id: number;
  questionId: number;
  inputs: Record<string, unknown>;
  expectedOutput: Record<string, unknown>;
  isHidden: boolean;
  weightage: number;
  createdAt: string;
  updatedAt: string;
}

export interface ReferenceSolution {
  id: number;
  questionId: number;
  language: string;
  source_code: string;
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: number;
  slug: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  status: QuestionStatus;
  constraints: string[];
  allowedLanguages: string[];
  timeLimit: number;
  memoryLimit: number;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  testCases?: TestCase[];
  referenceSolutions?: ReferenceSolution[];
  _count?: { testCases: number; submissions?: number };
}

export interface PaginatedResponse<T> {
  questions: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

