import { PracticeRecord } from '../types';

interface Props {
  records: PracticeRecord[];
  onDelete?: (id: string) => void;
}

const ratingConfig = {
  '◎': { emoji: '🎉', label: 'できた！', color: '#4ECDC4' },
  '△': { emoji: '💪', label: 'まあまあ', color: '#FFD93D' },
  '×': { emoji: '😤', label: 'むずい…', color: '#FF6B6B' },
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function PracticeHistory({ records, onDelete }: Props) {
  const sorted = [...records].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div
      style={{
        background: 'linear-gradient(160deg, #1a1740 0%, #2d2b55 100%)',
        border: '1px solid rgba(255,255,255,0.12)',
      }}
      className="rounded-2xl p-5"
    >
      <h2 className="text-lg font-black text-white mb-4">📋 きろく一覧だっちゃ！</h2>

      {sorted.length === 0 ? (
        <div className="text-center py-10 text-white/40 text-sm">
          まだ記録がないっちゃ…<br />
          最初の1回を頑張るっちゃ！💪
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {sorted.map((record) => {
            const config = ratingConfig[record.rating];
            return (
              <div
                key={record.id}
                style={{
                  background: `${config.color}14`,
                  border: `1px solid ${config.color}33`,
                }}
                className="rounded-xl px-3 py-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl flex-shrink-0">{config.emoji}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">
                      {config.label}
                      <span className="text-white/40 font-normal ml-2 text-xs">Phase {record.phase}</span>
                    </div>
                    <div className="text-xs text-white/50 mt-0.5">
                      {formatDate(record.date)}
                      {record.memo && (
                        <span className="ml-2 text-white/40">💬 {record.memo}</span>
                      )}
                    </div>
                  </div>
                </div>
                {onDelete && (
                  <button
                    onClick={() => onDelete(record.id)}
                    className="text-xs text-white/30 hover:text-white/60 bg-white/5 rounded-lg px-2 py-1 flex-shrink-0"
                  >
                    削除
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
