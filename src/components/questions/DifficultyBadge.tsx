import type { Difficulty } from '../../types';

interface Props {
  difficulty: Difficulty;
}

const colorMap: Record<Difficulty, string> = {
  EASY: 'bg-emerald-900/40 text-emerald-300 border-emerald-700/60',
  MEDIUM: 'bg-amber-900/40 text-amber-300 border-amber-700/60',
  HARD: 'bg-red-900/40 text-red-300 border-red-700/60'
};

export default function DifficultyBadge({ difficulty }: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${colorMap[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

