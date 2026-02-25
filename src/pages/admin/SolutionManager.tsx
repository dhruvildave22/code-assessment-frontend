import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useQuestionById } from '../../hooks/useQuestions';
import {
  useCreateReferenceSolution,
  useDeleteReferenceSolution,
  useReferenceSolutions,
  useUpdateReferenceSolution
} from '../../hooks/useReferenceSolutions';
import { LANGUAGE_CONFIG, type LanguageSlug } from '../../utils/languages';
import CodeEditor from '../../components/editor/CodeEditor';

export default function SolutionManager() {
  const { id } = useParams();
  const questionId = id ? Number(id) : undefined;

  const { data: question } = useQuestionById(questionId);
  const { data: solutions, isLoading } = useReferenceSolutions(questionId);
  const createMutation = useCreateReferenceSolution();
  const updateMutation = useUpdateReferenceSolution();
  const deleteMutation = useDeleteReferenceSolution();

  const [newLang, setNewLang] = useState<LanguageSlug>('javascript');
  const [newCode, setNewCode] = useState('// reference solution');

  const handleAdd = async () => {
    if (!questionId) return;
    try {
      await createMutation.mutateAsync({
        questionId,
        language: newLang,
        source_code: newCode
      });
      setNewCode('// reference solution');
    } catch {
      toast.error('Failed to create reference solution');
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-50">
          Manage reference solutions
        </h1>
        {question && (
          <p className="mt-1 text-sm text-slate-400">
            Question #{question.id}: {question.title}
          </p>
        )}
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-sm font-semibold text-slate-100">Existing solutions</h2>
        {isLoading ? (
          <div className="mt-3 space-y-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-md bg-slate-800/60"
              />
            ))}
          </div>
        ) : !solutions || solutions.length === 0 ? (
          <p className="mt-3 text-xs text-slate-400">
            No reference solutions yet. Add one below.
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {solutions.map((s) => {
              const lang = s.language as LanguageSlug;
              const meta = LANGUAGE_CONFIG[lang] ?? LANGUAGE_CONFIG.javascript;
              return (
                <div
                  key={s.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-3 text-xs"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-100">
                        {meta.label}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Created{' '}
                        {new Date(s.createdAt).toLocaleDateString(undefined, {
                          dateStyle: 'medium'
                        })}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          const newSource = window.prompt(
                            'Edit source code:',
                            s.source_code
                          );
                          if (newSource == null) return;
                          await updateMutation.mutateAsync({
                            id: s.id,
                            data: { source_code: newSource }
                          });
                        }}
                        className="text-[11px] text-primary hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!window.confirm('Delete this solution?')) return;
                          await deleteMutation.mutateAsync({
                            id: s.id,
                            questionId: s.questionId
                          });
                        }}
                        className="text-[11px] text-red-400 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="h-56">
                    <CodeEditor
                      language={meta.monaco}
                      value={s.source_code}
                      onChange={() => {}}
                      readOnly
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-sm font-semibold text-slate-100">Add new solution</h2>
        <div className="mt-2 flex items-center gap-2">
          <label className="text-[11px] font-medium text-slate-300">Language</label>
          <select
            value={newLang}
            onChange={(e) => setNewLang(e.target.value as LanguageSlug)}
            className="h-8 rounded-md border border-slate-700 bg-slate-900 px-2 text-xs text-slate-100 focus:border-primary focus:outline-none"
          >
            {(Object.keys(LANGUAGE_CONFIG) as LanguageSlug[]).map((slug) => (
              <option key={slug} value={slug}>
                {LANGUAGE_CONFIG[slug].label}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3 h-64">
          <CodeEditor
            language={LANGUAGE_CONFIG[newLang].monaco}
            value={newCode}
            onChange={(val) => setNewCode(val ?? '')}
          />
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="mt-3 h-8 rounded-md bg-primary px-3 text-xs font-medium text-white hover:bg-blue-500/90"
        >
          Add solution
        </button>
      </div>
    </div>
  );
}

