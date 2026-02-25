import api from './axios';
import type { ReferenceSolution } from '../types';

export async function fetchReferenceSolutionsByQuestion(questionId: number) {
  const res = await api.get<ReferenceSolution[]>(`/reference-solutions/question/${questionId}`);
  return res.data;
}

export interface ReferenceSolutionInput {
  questionId: number;
  language: string;
  source_code: string;
}

export async function createReferenceSolution(payload: ReferenceSolutionInput) {
  const res = await api.post<ReferenceSolution>('/reference-solutions', payload);
  return res.data;
}

export async function updateReferenceSolution(
  id: number,
  payload: Partial<Omit<ReferenceSolutionInput, 'questionId'>>
) {
  const res = await api.put<ReferenceSolution>(`/reference-solutions/${id}`, payload);
  return res.data;
}

export async function deleteReferenceSolution(id: number) {
  await api.delete(`/reference-solutions/${id}`);
}

