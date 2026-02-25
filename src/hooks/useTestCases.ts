import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { TestCase } from '../types';
import {
  TestCaseInput,
  bulkCreateTestCases,
  createTestCase,
  deleteTestCase,
  fetchTestCasesByQuestion,
  updateTestCase
} from '../api/testCases';

export function useTestCases(questionId?: number) {
  return useQuery({
    queryKey: ['test-cases', questionId],
    queryFn: () => fetchTestCasesByQuestion(questionId as number),
    enabled: !!questionId
  });
}

export function useCreateTestCase() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: TestCaseInput) => createTestCase(payload),
    onSuccess: (tc: TestCase) => {
      toast.success('Test case created');
      queryClient.invalidateQueries({ queryKey: ['test-cases', tc.questionId] });
    },
    onError: () => {
      toast.error('Failed to create test case');
    }
  });
}

export function useBulkCreateTestCases() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      questionId,
      testCases
    }: {
      questionId: number;
      testCases: Omit<TestCaseInput, 'questionId'>[];
    }) => bulkCreateTestCases(questionId, testCases),
    onSuccess: (_res, variables) => {
      toast.success('Bulk test cases created');
      queryClient.invalidateQueries({ queryKey: ['test-cases', variables.questionId] });
    },
    onError: () => {
      toast.error('Failed to bulk create test cases');
    }
  });
}

export function useUpdateTestCase() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<TestCaseInput> }) =>
      updateTestCase(id, data),
    onSuccess: (tc: TestCase) => {
      toast.success('Test case updated');
      queryClient.invalidateQueries({ queryKey: ['test-cases', tc.questionId] });
    },
    onError: () => {
      toast.error('Failed to update test case');
    }
  });
}

export function useDeleteTestCase() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: number; questionId: number }) => deleteTestCase(id),
    onSuccess: () => {
      toast.success('Test case deleted');
      // Caller should invalidate if needed; we don't know questionId here safely.
    },
    onError: () => {
      toast.error('Failed to delete test case');
    }
  });
}

