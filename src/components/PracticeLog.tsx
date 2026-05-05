import { useState } from 'react';
import { PracticeRecord } from '../types';

interface Props {
  currentPhase: number;
  onSave: (record: PracticeRecord) => void;
}

export function PracticeLog({ currentPhase, onSave }: Props) {
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [rating, setRating] = useState<'◎' | '△' | '×' | ''>('');
  const [memo, setMemo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return;
    onSave({
      id: Date.now().toString(),
      date,
      rating,
      phase: currentPhase,
      memo: memo || undefined,
    });
    setRating('');
    setMemo('');
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold mb-3">📝 練習を記録する</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">日付</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">できた感</label>
          <div className="flex gap-3">
            {(['◎', '△', '×'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRating(r)}
                className={`flex-1 py-3 rounded-lg text-2xl transition-all ${
                  rating === r
                    ? 'bg-indigo-100 border-2 border-indigo-500 scale-105'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">メモ（任意）</label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="今日やったこと、気づいたことなど"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm h-20 resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={!rating}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
        >
          記録する
        </button>
      </form>
    </div>
  );
}
