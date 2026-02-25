import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useQuestionById } from '../../hooks/useQuestions';
import {
  useBulkCreateTestCases,
  useCreateTestCase,
  useDeleteTestCase,
  useTestCases,
  useUpdateTestCase
} from '../../hooks/useTestCases';

function parseJsonOrError(text: string) {
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    throw new Error('Invalid JSON');
  }
}

export default function TestCaseManager() {
  const { id } = useParams();
  const questionId = id ? Number(id) : undefined;

  const { data: question } = useQuestionById(questionId);
  const { data: testCases, isLoading } = useTestCases(questionId);
  const createMutation = useCreateTestCase();
  const updateMutation = useUpdateTestCase();
  const deleteMutation = useDeleteTestCase();
  const bulkMutation = useBulkCreateTestCases();

  const [inputsJson, setInputsJson] = useState('{}');
  const [expectedJson, setExpectedJson] = useState('{}');
  const [bulkJson, setBulkJson] = useState('[]');

  const handleAdd = async () => {
    try {
      if (!questionId) return;
      const inputs = parseJsonOrError(inputsJson);
      const expectedOutput = parseJsonOrError(expectedJson);
      await createMutation.mutateAsync({
        questionId,
        inputs,
        expectedOutput,
        isHidden: false,
        weightage: 1
      });
      setInputsJson('{}');
      setExpectedJson('{}');
    } catch (err) {
      toast.error((err as Error).message ?? 'Invalid JSON for test case');
    }
  };

  const handleBulk = async () => {
    try {
      if (!questionId) return;
      const parsed = JSON.parse(bulkJson) as Array<{
        inputs: Record<string, unknown>;
        expectedOutput: Record<string, unknown>;
        isHidden?: boolean;
        weightage?: number;
      }>;
      await bulkMutation.mutateAsync({ questionId, testCases: parsed });
      setBulkJson('[]');
    } catch {
      toast.error('Bulk JSON must be an array of test case objects');
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-50">Manage test cases</h1>
        {question && (
          <p className="mt-1 text-sm text-slate-400">
            Question #{question.id}: {question.title}
          </p>
        )}
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-100">Existing test cases</h2>
        </div>
        {isLoading ? (
          <div className="mt-3 space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-md bg-slate-800/60"
              />
            ))}
          </div>
        ) : !testCases || testCases.length === 0 ? (
          <p className="mt-3 text-xs text-slate-400">
            No test cases yet. Use the form below to add one or bulk import.
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-2 py-1 text-left">ID</th>
                  <th className="px-2 py-1 text-left">Inputs</th>
                  <th className="px-2 py-1 text-left">Expected Output</th>
                  <th className="px-2 py-1 text-left">Hidden</th>
                  <th className="px-2 py-1 text-left">Weight</th>
                  <th className="px-2 py-1 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {testCases.map((tc) => (
                  <tr
                    key={tc.id}
                    className="rounded-md bg-slate-950/70"
                  >
                    <td className="px-2 py-2 align-top text-slate-300">{tc.id}</td>
                    <td className="px-2 py-2 align-top">
                      <pre className="max-h-32 overflow-auto rounded bg-slate-900/80 p-2 text-[11px] text-sky-200">
                        {JSON.stringify(tc.inputs, null, 2)}
                      </pre>
                    </td>
                    <td className="px-2 py-2 align-top">
                      <pre className="max-h-32 overflow-auto rounded bg-slate-900/80 p-2 text-[11px] text-emerald-200">
                        {JSON.stringify(tc.expectedOutput, null, 2)}
                      </pre>
                    </td>
                    <td className="px-2 py-2 align-top text-center">
                      {tc.isHidden ? 'Yes' : 'No'}
                    </td>
                    <td className="px-2 py-2 align-top text-center">
                      {tc.weightage}
                    </td>
                    <td className="px-2 py-2 align-top text-right">
                      <button
                        type="button"
                        onClick={async () => {
                          const nextHidden = !tc.isHidden;
                          await updateMutation.mutateAsync({
                            id: tc.id,
                            data: { isHidden: nextHidden }
                          });
                        }}
                        className="mr-2 text-[11px] text-primary hover:underline"
                      >
                        Toggle hidden
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!window.confirm('Delete this test case?')) return;
                          await deleteMutation.mutateAsync({
                            id: tc.id,
                            questionId: tc.questionId
                          });
                        }}
                        className="text-[11px] text-red-400 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Add single test case</h2>
          <p className="mt-1 text-xs text-slate-400">
            Provide JSON objects for inputs and expected output.
          </p>
          <label className="mt-3 block text-[11px] font-medium text-slate-300">
            Inputs (JSON)
          </label>
          <textarea
            rows={6}
            value={inputsJson}
            onChange={(e) => setInputsJson(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 focus:border-primary focus:outline-none"
          />
          <label className="mt-3 block text-[11px] font-medium text-slate-300">
            Expected output (JSON)
          </label>
          <textarea
            rows={6}
            value={expectedJson}
            onChange={(e) => setExpectedJson(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 focus:border-primary focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAdd}
            className="mt-3 h-8 rounded-md bg-primary px-3 text-xs font-medium text-white hover:bg-blue-500/90"
          >
            Add test case
          </button>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Bulk import</h2>
          <p className="mt-1 text-xs text-slate-400">
            Paste an array of test case objects: {'{ inputs, expectedOutput, isHidden?, weightage? }'}.
          </p>
          <textarea
            rows={12}
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            className="mt-3 w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 focus:border-primary focus:outline-none"
          />
          <button
            type="button"
            onClick={handleBulk}
            className="mt-3 h-8 rounded-md bg-primary px-3 text-xs font-medium text-white hover:bg-blue-500/90"
          >
            Import test cases
          </button>
        </div>
      </div>
    </div>
  );
}

