import api from './axios';
import type { PaginatedResponse, Question } from '../types';

export interface QuestionListParams {
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  search?: string;
  page?: number;
  limit?: number;
}

export async function fetchQuestions(params: QuestionListParams) {
  const res = await api.get<PaginatedResponse<Question>>('/questions', { params });
  return res.data;
}

export async function fetchQuestionBySlug(slug: string) {
  const res = await api.get<Question>(`/questions/slug/${slug}`);
  return res.data;
}

export async function fetchQuestionById(id: number) {
  const res = await api.get<Question>(`/questions/${id}`);
  return res.data;
}

export type CreateQuestionInput = Omit<
  Question,
  'id' | 'createdBy' | 'createdAt' | 'updatedAt' | 'testCases' | 'referenceSolutions' | '_count' | 'status'
>;

export async function createQuestion(payload: CreateQuestionInput) {
  const res = await api.post<Question>('/questions', payload);
  return res.data;
}

export async function updateQuestion(id: number, payload: Partial<CreateQuestionInput>) {
  const res = await api.put<Question>(`/questions/${id}`, payload);
  return res.data;
}

export async function deleteQuestion(id: number) {
  await api.delete(`/questions/${id}`);
}

