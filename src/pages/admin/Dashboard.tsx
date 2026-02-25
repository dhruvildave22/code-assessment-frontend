import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchQuestions } from '../../api/questions';
import { fetchAllTestCases } from '../../api/testCases';

export default function AdminDashboard() {
  const { data: questionsData, isLoading: loadingQuestions } = useQuery({
    queryKey: ['admin-questions-summary'],
    queryFn: () => fetchQuestions({ page: 1, limit: 1000 })
  });

  const { data: testCases, isLoading: loadingTestCases } = useQuery({
    queryKey: ['admin-testcases-summary'],
    queryFn: () => fetchAllTestCases()
  });

  const questions = questionsData?.questions ?? [];
  const totalQuestions = questions.length;

  const statusCounts = questions.reduce(
    (acc, q) => {
      acc[q.status] = (acc[q.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const totalTestCases = testCases?.length ?? 0;

  const recentQuestions = questions.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-50">Admin dashboard</h1>
          <p className="mt-1 text-sm text-slate-400">
            Overview of questions, test cases, and quick actions.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/questions/new"
            className="h-9 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-blue-500/90"
          >
            New Question
          </Link>
          <Link
            to="/questions"
            className="h-9 rounded-md border border-slate-700 px-4 text-sm text-slate-200 hover:bg-slate-800"
          >
            Browse Questions
          </Link>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <StatCard
          label="Total questions"
          value={loadingQuestions ? '…' : totalQuestions}
          hint="Across all statuses"
        />
        <StatCard
          label="Total test cases"
          value={loadingTestCases ? '…' : totalTestCases}
          hint="Visible and hidden"
        />
        <StatCard
          label="Published"
          value={loadingQuestions ? '…' : statusCounts.PUBLISHED ?? 0}
          hint="Ready for candidates"
        />
        <StatCard
          label="Draft / Ready"
          value={
            loadingQuestions
              ? '…'
              : (statusCounts.DRAFT ?? 0) + (statusCounts.READY ?? 0)
          }
          hint="Work in progress"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-[2fr,1fr]">
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Recent questions</h2>
            <Link
              to="/questions"
              className="text-xs text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-3 divide-y divide-slate-800 text-xs">
            {loadingQuestions ? (
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-10 animate-pulse rounded-md bg-slate-800/60"
                  />
                ))}
              </div>
            ) : recentQuestions.length === 0 ? (
              <p className="py-6 text-center text-slate-500">
                No questions yet. Create one to get started.
              </p>
            ) : (
              recentQuestions.map((q) => (
                <Link
                  key={q.id}
                  to={`/admin/questions/${q.id}/edit`}
                  className="flex items-center justify-between py-2 hover:bg-slate-900/80"
                >
                  <div className="flex flex-col">
                    <span className="text-slate-100">{q.title}</span>
                    <span className="text-[11px] text-slate-500">
                      {q.status} · {q.difficulty}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {new Date(q.createdAt).toLocaleDateString(undefined, {
                      dateStyle: 'medium'
                    })}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-xs text-slate-300">
            <h2 className="mb-2 text-sm font-semibold text-slate-100">
              Quick actions
            </h2>
            <ul className="space-y-1">
              <li>
                <Link
                  to="/admin/questions/new"
                  className="text-primary hover:underline"
                >
                  Create a new question
                </Link>
              </li>
              <li>
                <span className="text-slate-400">
                  Attach sample test cases and reference solutions from the
                  question detail admin pages.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
  hint?: string;
}

function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
      <div className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </div>
      <div className="mt-1 text-2xl font-semibold text-slate-50">{value}</div>
      {hint && <div className="mt-1 text-[11px] text-slate-500">{hint}</div>}
    </div>
  );
}

