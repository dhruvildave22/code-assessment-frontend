import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { PaginatedResponse, Question } from '../types';
import {
  CreateQuestionInput,
  QuestionListParams,
  createQuestion,
  deleteQuestion,
  fetchQuestionById,
  fetchQuestionBySlug,
  fetchQuestions,
  updateQuestion
} from '../api/questions';

export function useQuestionList(params: QuestionListParams) {
  return useQuery({
    queryKey: ['questions', params] as const,
    queryFn: () => fetchQuestions(params) as Promise<PaginatedResponse<Question>>
  });
}

export function useQuestionBySlug(slug?: string) {
  return useQuery({
    queryKey: ['question', slug],
    queryFn: () => fetchQuestionBySlug(slug as string),
    enabled: !!slug
  });
}

export function useQuestionById(id?: number) {
  return useQuery({
    queryKey: ['question-id', id],
    queryFn: () => fetchQuestionById(id as number),
    enabled: !!id
  });
}

export function useCreateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateQuestionInput) => createQuestion(payload),
    onSuccess: (q: Question) => {
      toast.success('Question created');
      queryClient.invalidateQueries({ queryKey: ['questions'] });
      queryClient.setQueryData(['question', q.slug], q);
    },
    onError: (err: unknown) => {
      // eslint-disable-next-line no-console
      console.error(err);
      toast.error('Failed to create question');
    }
  });
}

export function useUpdateQuestion(id?: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<CreateQuestionInput>) => updateQuestion(id as number, payload),
    onSuccess: (q: Question) => {
      toast.success('Question updated');
      queryClient.invalidateQueries({ queryKey: ['questions'] });
      queryClient.setQueryData(['question', q.slug], q);
    },
    onError: (err: unknown) => {
      // eslint-disable-next-line no-console
      console.error(err);
      toast.error('Failed to update question');
    }
  });
}

export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteQuestion(id),
    onSuccess: () => {
      toast.success('Question deleted');
      queryClient.invalidateQueries({ queryKey: ['questions'] });
    },
    onError: (err: unknown) => {
      // eslint-disable-next-line no-console
      console.error(err);
      toast.error('Failed to delete question');
    }
  });
}

