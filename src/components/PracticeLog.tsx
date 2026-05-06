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

  const ratingOptions = [
    { value: '◎' as const, label: 'できた！', emoji: '🎉', color: '#4ECDC4' },
    { value: '△' as const, label: 'まあまあ', emoji: '💪', color: '#FFD93D' },
    { value: '×' as const, label: 'むずい…', emoji: '😤', color: '#FF6B6B' },
  ];

  return (
    <div
      style={{
        background: 'linear-gradient(160deg, #1a1740 0%, #2d2b55 100%)',
        border: '1px solid rgba(255,255,255,0.12)',
      }}
      className="rounded-2xl p-5"
    >
      <h2 className="text-lg font-black text-white mb-4">🥁 今日の練習を記録するっちゃ！</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-white/60 mb-1">日付</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-sm text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-white/60 mb-2">できた感</label>
          <div className="flex gap-2">
            {ratingOptions.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setRating(r.value)}
                style={{
                  background: rating === r.value ? `${r.color}30` : 'rgba(255,255,255,0.06)',
                  border: `2px solid ${rating === r.value ? r.color : 'rgba(255,255,255,0.1)'}`,
                }}
                className="flex-1 py-3 rounded-xl text-center transition-all"
              >
                <div className="text-2xl">{r.emoji}</div>
                <div className="text-xs text-white/70 mt-1">{r.label}</div>
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-white/60 mb-1">メモ（任意）</label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="今日やったこと、気づいたことなど"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 h-20 resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={!rating}
          className="w-full py-3 rounded-xl font-bold text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: rating ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255,255,255,0.1)',
          }}
        >
          記録する 📝
        </button>
      </form>
    </div>
  );
}
