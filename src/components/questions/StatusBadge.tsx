import type { QuestionStatus } from '../../types';

interface Props {
  status: QuestionStatus;
}

const statusColors: Record<QuestionStatus, string> = {
  DRAFT: 'bg-slate-800/60 text-slate-300 border-slate-600/70',
  READY: 'bg-sky-900/40 text-sky-300 border-sky-700/60',
  PUBLISHED: 'bg-emerald-900/40 text-emerald-300 border-emerald-700/60',
  ARCHIVED: 'bg-slate-900/70 text-slate-500 border-slate-800'
};

export default function StatusBadge({ status }: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${statusColors[status]}`}
    >
      {status}
    </span>
  );
}

