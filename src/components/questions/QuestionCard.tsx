import { Link } from 'react-router-dom';
import type { Question } from '../../types';
import DifficultyBadge from './DifficultyBadge';
import StatusBadge from './StatusBadge';

interface Props {
  question: Question;
}

export default function QuestionCard({ question }: Props) {
  return (
    <Link
      to={`/questions/${question.slug}`}
      className="block rounded-lg border border-slate-800 bg-slate-900/40 p-4 shadow-sm hover:border-slate-700 hover:bg-slate-900/70"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-50">{question.title}</h2>
          <p className="mt-1 text-xs text-slate-400">
            Created {new Date(question.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <DifficultyBadge difficulty={question.difficulty} />
          <StatusBadge status={question.status} />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span>{question._count?.testCases ?? 0} visible test cases</span>
        <span className="uppercase tracking-wide">
          {question.timeLimit}ms · {question.memoryLimit}MB
        </span>
      </div>
    </Link>
  );
}

