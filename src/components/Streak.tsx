import { PracticeRecord } from '../types';

interface Props {
  records: PracticeRecord[];
}

export function Streak({ records }: Props) {
  const streak = calculateStreak(records);

  return (
    <div className="bg-gradient-to-r from-orange-400 to-pink-500 rounded-xl p-4 text-white">
      <div className="flex items-center gap-3">
        <span className="text-3xl">🔥</span>
        <div>
          <div className="text-2xl font-bold">{streak}日</div>
          <div className="text-sm opacity-90">連続練習</div>
        </div>
      </div>
    </div>
  );
}

function calculateStreak(records: PracticeRecord[]): number {
  if (records.length === 0) return 0;

  const dates = [...new Set(records.map((r) => r.date))].sort().reverse();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (dates[0] !== today && dates[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 0; i < dates.length - 1; i++) {
    const current = new Date(dates[i]);
    const prev = new Date(dates[i + 1]);
    const diff = (current.getTime() - prev.getTime()) / 86400000;
    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
