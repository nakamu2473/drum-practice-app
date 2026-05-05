import { PracticeRecord } from '../types';

interface Props {
  records: PracticeRecord[];
}

export function PracticeHistory({ records }: Props) {
  const sorted = [...records].sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold mb-3">📖 練習履歴</h2>
        <p className="text-gray-400 text-sm text-center py-8">まだ記録がないっちゃ。最初の一歩を踏み出そう！</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold mb-3">📖 練習履歴</h2>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {sorted.map((record) => (
          <div key={record.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
            <span className="text-2xl">{record.rating}</span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{record.date}</div>
              {record.memo && (
                <div className="text-xs text-gray-500 truncate">{record.memo}</div>
              )}
            </div>
            <span className="text-xs text-gray-400">Phase {record.phase}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
