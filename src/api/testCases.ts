import api from './axios';
import type { TestCase } from '../types';

export async function fetchTestCasesByQuestion(questionId: number) {
  const res = await api.get<TestCase[]>(`/test-cases/question/${questionId}`);
  return res.data;
}

export async function fetchAllTestCases() {
  const res = await api.get<TestCase[]>('/test-cases');
  return res.data;
}

export interface TestCaseInput {
  questionId: number;
  inputs: Record<string, unknown>;
  expectedOutput: Record<string, unknown>;
  isHidden?: boolean;
  weightage?: number;
}

export async function createTestCase(payload: TestCaseInput) {
  const res = await api.post<TestCase>('/test-cases', payload);
  return res.data;
}

export async function bulkCreateTestCases(
  questionId: number,
  testCases: Omit<TestCaseInput, 'questionId'>[]
) {
  const res = await api.post<{ count: number }>('/test-cases/bulk', {
    questionId,
    testCases
  });
  return res.data;
}

export async function updateTestCase(id: number, payload: Partial<TestCaseInput>) {
  const res = await api.put<TestCase>(`/test-cases/${id}`, payload);
  return res.data;
}

export async function deleteTestCase(id: number) {
  await api.delete(`/test-cases/${id}`);
}

export async function deleteTestCasesForQuestion(questionId: number) {
  await api.delete(`/test-cases/question/${questionId}`);
}

