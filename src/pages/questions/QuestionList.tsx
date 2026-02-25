import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuestionList } from '../../hooks/useQuestions';
import QuestionCard from '../../components/questions/QuestionCard';
import { Input } from '../../components/ui/input';
import { Skeleton } from '../../components/ui/skeleton';

const PAGE_SIZE = 10;

export default function QuestionList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(searchParams.get('search') ?? '');

  const page = Number(searchParams.get('page') ?? '1');
  const difficulty = (searchParams.get('difficulty') as 'EASY' | 'MEDIUM' | 'HARD' | null) ?? undefined;
  const debouncedSearch = useDebouncedValue(searchInput, 300);

  const { data, isLoading, isFetching } = useQuestionList({
    page,
    limit: PAGE_SIZE,
    difficulty,
    search: debouncedSearch || undefined
  });

  const pagination = data?.pagination;

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (debouncedSearch) next.set('search', debouncedSearch);
    else next.delete('search');
    if (difficulty) next.set('difficulty', difficulty);
    else next.delete('difficulty');
    next.set('page', String(page));
    setSearchParams(next, { replace: true });
  }, [debouncedSearch, difficulty, page, searchParams, setSearchParams]);

  const questions = data?.questions ?? [];

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-50">Questions</h1>
          <p className="mt-1 text-xs text-slate-400">
            Browse algorithm questions by difficulty and search by title.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by title…"
            className="h-9 w-56 text-xs"
          />
          <select
            value={difficulty ?? ''}
            onChange={(e) => {
              const value = e.target.value || null;
              const next = new URLSearchParams(searchParams);
              if (value) next.set('difficulty', value);
              else next.delete('difficulty');
              next.set('page', '1');
              setSearchParams(next);
            }}
            className="h-9 rounded-md border border-slate-700 bg-slate-900 px-2 text-xs text-slate-100 focus:border-primary focus:outline-none"
          >
            <option value="">All difficulties</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-3 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-24 rounded-lg" />
          ))}
        </div>
      ) : questions.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-400">
          No questions found.
        </div>
      ) : (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            {questions.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </div>
          {pagination && (
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>
                Page {pagination.page} of {pagination.totalPages}{' '}
                {isFetching && <span className="ml-1 animate-pulse text-primary">Updating…</span>}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.set('page', String(pagination.page - 1));
                    setSearchParams(next);
                  }}
                  className="rounded-md border border-slate-700 px-2 py-1 text-xs disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.set('page', String(pagination.page + 1));
                    setSearchParams(next);
                  }}
                  className="rounded-md border border-slate-700 px-2 py-1 text-xs disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function useDebouncedValue<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return useMemo(() => debounced, [debounced]);
}

