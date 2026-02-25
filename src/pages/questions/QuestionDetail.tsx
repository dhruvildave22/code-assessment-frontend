import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { toast } from 'sonner';
import { useQuestionBySlug } from '../../hooks/useQuestions';
import DifficultyBadge from '../../components/questions/DifficultyBadge';
import StatusBadge from '../../components/questions/StatusBadge';
import CodeEditor from '../../components/editor/CodeEditor';
import { LANGUAGE_CONFIG, type LanguageSlug } from '../../utils/languages';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/button';

export default function QuestionDetail() {
  const { slug } = useParams();
  const { user } = useAuth();
  const { data: question, isLoading, isError } = useQuestionBySlug(slug);

  const defaultLangSlug: LanguageSlug | undefined =
    (question?.allowedLanguages?.[0] as LanguageSlug | undefined) ?? 'javascript';
  const [language, setLanguage] = useState<LanguageSlug>(defaultLangSlug ?? 'javascript');
  const [code, setCode] = useState<string>('');

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-[70vh] rounded-lg border border-slate-800 bg-slate-900/40" />
        <div className="h-[70vh] rounded-lg border border-slate-800 bg-slate-950/60" />
      </div>
    );
  }

  if (isError || !question) {
    return (
      <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-6 text-sm text-red-300">
        Failed to load question.
      </div>
    );
  }

  const langOptions = question.allowedLanguages as LanguageSlug[];
  const langMeta = LANGUAGE_CONFIG[language];

  const handleRun = () => {
    toast.info('Run code is not wired up yet. Judge0 integration pending.');
  };

  const handleSubmit = () => {
    toast.info('Submit code is not wired up yet. Judge0 integration pending.');
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="flex flex-col gap-4 rounded-lg border border-slate-800 bg-slate-900/40 p-4">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold text-slate-50">{question.title}</h1>
            <DifficultyBadge difficulty={question.difficulty} />
            <StatusBadge status={question.status} />
          </div>
          <p className="text-[11px] text-slate-500">
            Time limit: {question.timeLimit}ms · Memory limit: {question.memoryLimit}MB
          </p>
          {user?.role === 'ADMIN' && (
            <Link
              to={`/admin/questions/${question.id}/edit`}
              className="inline-flex items-center rounded-md border border-slate-700 px-2 py-1 text-[11px] text-slate-100 hover:bg-slate-800"
            >
              Edit question
            </Link>
          )}
        </header>

        <div className="prose-dark max-w-none text-sm">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{question.description}</ReactMarkdown>
        </div>

        {question.constraints.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-300">
              Constraints
            </h2>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-400">
              {question.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-300">
            Allowed languages
          </h2>
          <div className="mt-1 flex flex-wrap gap-1">
            {langOptions.map((slug) => (
              <span
                key={slug}
                className="rounded-full bg-slate-800/70 px-2 py-0.5 text-[10px] text-slate-200"
              >
                {LANGUAGE_CONFIG[slug]?.label ?? slug}
              </span>
            ))}
          </div>
        </div>

        {question.testCases && question.testCases.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-300">
              Sample test cases
            </h2>
            <div className="mt-2 flex flex-col gap-2">
              {question.testCases.map((tc) => (
                <div
                  key={tc.id}
                  className="rounded-md border border-slate-800 bg-slate-950/40 p-2 text-[11px]"
                >
                  <div className="mb-1 text-[10px] font-semibold text-slate-400">
                    Case #{tc.id} · Weight {tc.weightage}
                  </div>
                  <div className="grid gap-2 md:grid-cols-2">
                    <pre className="overflow-auto rounded bg-slate-900/80 p-2 text-[11px] text-sky-200">
                      {JSON.stringify(tc.inputs, null, 2)}
                    </pre>
                    <pre className="overflow-auto rounded bg-slate-900/80 p-2 text-[11px] text-emerald-200">
                      {JSON.stringify(tc.expectedOutput, null, 2)}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="flex h-[70vh] flex-col gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-3">
          <div className="flex items-center justify-between gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageSlug)}
            className="h-8 rounded-md border border-slate-700 bg-slate-900 px-2 text-xs text-slate-100 focus:border-primary focus:outline-none"
          >
            {langOptions.map((slug) => (
              <option key={slug} value={slug}>
                {LANGUAGE_CONFIG[slug]?.label ?? slug}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="text-xs px-3"
              onClick={handleRun}
            >
              Run
            </Button>
            <Button
              type="button"
              size="sm"
              className="text-xs px-3"
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </div>
        </div>
        <div className="flex-1">
          <CodeEditor
            language={langMeta?.monaco ?? 'javascript'}
            value={code}
            onChange={(val) => setCode(val ?? '')}
          />
        </div>
      </section>
    </div>
  );
}

