import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { ReferenceSolution } from '../types';
import {
  ReferenceSolutionInput,
  createReferenceSolution,
  deleteReferenceSolution,
  fetchReferenceSolutionsByQuestion,
  updateReferenceSolution
} from '../api/referenceSolutions';

export function useReferenceSolutions(questionId?: number) {
  return useQuery({
    queryKey: ['reference-solutions', questionId],
    queryFn: () => fetchReferenceSolutionsByQuestion(questionId as number),
    enabled: !!questionId
  });
}

export function useCreateReferenceSolution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ReferenceSolutionInput) => createReferenceSolution(payload),
    onSuccess: (rs: ReferenceSolution) => {
      toast.success('Reference solution created');
      queryClient.invalidateQueries({ queryKey: ['reference-solutions', rs.questionId] });
    },
    onError: () => {
      toast.error('Failed to create reference solution');
    }
  });
}

export function useUpdateReferenceSolution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data
    }: {
      id: number;
      data: Partial<Omit<ReferenceSolutionInput, 'questionId'>>;
    }) => updateReferenceSolution(id, data),
    onSuccess: (rs: ReferenceSolution) => {
      toast.success('Reference solution updated');
      queryClient.invalidateQueries({ queryKey: ['reference-solutions', rs.questionId] });
    },
    onError: () => {
      toast.error('Failed to update reference solution');
    }
  });
}

export function useDeleteReferenceSolution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: number; questionId: number }) => deleteReferenceSolution(id),
    onSuccess: () => {
      toast.success('Reference solution deleted');
      // Caller should invalidate with questionId context.
    },
    onError: () => {
      toast.error('Failed to delete reference solution');
    }
  });
}

