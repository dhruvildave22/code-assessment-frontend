import { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useCreateQuestion, useQuestionById, useUpdateQuestion } from '../../hooks/useQuestions';
import { LANGUAGE_CONFIG, type LanguageSlug } from '../../utils/languages';
import type { Difficulty } from '../../types';

const schema = z.object({
  title: z.string().min(3, 'Title is required'),
  slug: z
    .string()
    .min(3, 'Slug is required')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug can only contain lowercase letters, numbers, and dashes'),
  description: z.string().min(10, 'Description is required'),
  difficulty: z.custom<Difficulty>().refine((v) => v === 'EASY' || v === 'MEDIUM' || v === 'HARD', {
    message: 'Difficulty is required'
  }),
  constraints: z.array(z.object({ value: z.string().min(1, 'Constraint cannot be empty') })),
  allowedLanguages: z.array(z.string()).min(1, 'Select at least one language'),
  timeLimit: z.coerce.number().int().positive('Time limit must be positive'),
  memoryLimit: z.coerce.number().int().positive('Memory limit must be positive')
});

type FormValues = z.infer<typeof schema>;

export default function QuestionForm() {
  const { id } = useParams();
  const questionId = id ? Number(id) : undefined;
  const isEdit = !!questionId;

  const { data: question, isLoading } = useQuestionById(questionId);
  const createMutation = useCreateQuestion();
  const updateMutation = useUpdateQuestion(questionId);
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      slug: '',
      description: '',
      difficulty: 'EASY',
      constraints: [{ value: '' }],
      allowedLanguages: ['javascript'],
      timeLimit: 2000,
      memoryLimit: 256
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'constraints'
  });

  const title = watch('title');

  useEffect(() => {
    if (title && !isEdit) {
      const generated = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setValue('slug', generated);
    }
  }, [title, isEdit, setValue]);

  useEffect(() => {
    if (question) {
      setValue('title', question.title);
      setValue('slug', question.slug);
      setValue('description', question.description);
      setValue('difficulty', question.difficulty);
      setValue(
        'constraints',
        (question.constraints.length ? question.constraints : ['']).map((c) => ({ value: c }))
      );
      setValue('allowedLanguages', question.allowedLanguages);
      setValue('timeLimit', question.timeLimit);
      setValue('memoryLimit', question.memoryLimit);
    }
  }, [question, setValue]);

  const onSubmit = async (values: FormValues) => {
    const payload = {
      title: values.title,
      slug: values.slug,
      description: values.description,
      difficulty: values.difficulty,
      constraints: values.constraints.map((c) => c.value),
      allowedLanguages: values.allowedLanguages,
      timeLimit: values.timeLimit,
      memoryLimit: values.memoryLimit,
      createdBy: 0, // backend sets this from auth; value ignored
      createdAt: '',
      updatedAt: '',
      id: 0
    };

    try {
      if (isEdit) {
        await updateMutation.mutateAsync(payload);
        navigate(`/admin`, { replace: true });
      } else {
        await createMutation.mutateAsync(payload);
        navigate(`/admin`, { replace: true });
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      toast.error('Failed to save question');
    }
  };

  if (isEdit && isLoading && !question) {
    return (
      <div className="h-64 animate-pulse rounded-lg border border-slate-800 bg-slate-900/40" />
    );
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-slate-50">
        {isEdit ? 'Edit question' : 'New question'}
      </h1>
      <p className="mt-1 text-sm text-slate-400">
        {isEdit
          ? 'Update the question metadata, description and constraints.'
          : 'Create a new coding question with metadata, constraints and language limits.'}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        <div className="grid gap-4 md:grid-cols-[2fr,1fr]">
          <div>
            <label className="text-xs font-medium text-slate-200">Title</label>
            <input
              {...register('title')}
              className="mt-1 h-9 w-full rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100 focus:border-primary focus:outline-none"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-400">{errors.title.message}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-slate-200">Slug</label>
            <input
              {...register('slug')}
              className="mt-1 h-9 w-full rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100 focus:border-primary focus:outline-none"
            />
            {errors.slug && <p className="mt-1 text-xs text-red-400">{errors.slug.message}</p>}
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-200">Description (Markdown)</label>
          <textarea
            {...register('description')}
            rows={10}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-primary focus:outline-none"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="text-xs font-medium text-slate-200">Difficulty</label>
            <select
              {...register('difficulty')}
              className="mt-1 h-9 w-full rounded-md border border-slate-700 bg-slate-900 px-2 text-xs text-slate-100 focus:border-primary focus:outline-none"
            >
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
            {errors.difficulty && (
              <p className="mt-1 text-xs text-red-400">{errors.difficulty.message}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-slate-200">Time limit (ms)</label>
            <input
              type="number"
              {...register('timeLimit')}
              className="mt-1 h-9 w-full rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100 focus:border-primary focus:outline-none"
            />
            {errors.timeLimit && (
              <p className="mt-1 text-xs text-red-400">{errors.timeLimit.message}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-slate-200">Memory limit (MB)</label>
            <input
              type="number"
              {...register('memoryLimit')}
              className="mt-1 h-9 w-full rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100 focus:border-primary focus:outline-none"
            />
            {errors.memoryLimit && (
              <p className="mt-1 text-xs text-red-400">{errors.memoryLimit.message}</p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-200">Constraints</label>
            <button
              type="button"
              onClick={() => append({ value: '' })}
              className="text-xs text-primary hover:underline"
            >
              Add constraint
            </button>
          </div>
          <div className="mt-2 space-y-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-2">
                <input
                  {...register(`constraints.${index}.value` as const)}
                  className="h-8 flex-1 rounded-md border border-slate-700 bg-slate-900 px-3 text-xs text-slate-100 focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="h-8 rounded-md border border-slate-700 px-2 text-[11px] text-slate-300 hover:bg-slate-800"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          {errors.constraints && (
            <p className="mt-1 text-xs text-red-400">
              {errors.constraints.message ?? 'Please review constraint values.'}
            </p>
          )}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-200">Allowed languages</label>
          <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3">
            {(Object.keys(LANGUAGE_CONFIG) as LanguageSlug[]).map((slug) => (
              <label
                key={slug}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-800 bg-slate-900/60 px-2 py-1 text-xs text-slate-100 hover:border-slate-600"
              >
                <input
                  type="checkbox"
                  value={slug}
                  {...register('allowedLanguages')}
                  className="h-3 w-3 rounded border-slate-600 bg-slate-900 text-primary"
                />
                <span>{LANGUAGE_CONFIG[slug].label}</span>
              </label>
            ))}
          </div>
          {errors.allowedLanguages && (
            <p className="mt-1 text-xs text-red-400">{errors.allowedLanguages.message}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}
            className="h-9 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-blue-500/90 disabled:opacity-60"
          >
            {isEdit ? 'Save changes' : 'Create question'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="h-9 rounded-md border border-slate-700 px-4 text-sm text-slate-200 hover:bg-slate-800"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

