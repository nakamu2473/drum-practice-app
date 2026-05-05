import { useState } from 'react';
import { phases } from '../data/roadmap';

interface Props {
  currentPhase: number;
  onPhaseChange: (phase: number) => void;
}

export function Roadmap({ currentPhase, onPhaseChange }: Props) {
  const [expandedId, setExpandedId] = useState<number | null>(currentPhase);

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold mb-4">🗺️ ロードマップ</h2>
      {phases.map((phase) => {
        const isCurrent = phase.id === currentPhase;
        const isExpanded = expandedId === phase.id;
        const isPast = phase.id < currentPhase;

        return (
          <div
            key={phase.id}
            className={`rounded-xl border-2 overflow-hidden transition-all ${
              isCurrent
                ? 'border-indigo-500 bg-indigo-50'
                : isPast
                ? 'border-green-300 bg-green-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <button
              onClick={() => setExpandedId(isExpanded ? null : phase.id)}
              className="w-full p-4 text-left flex items-center gap-3"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  isCurrent
                    ? 'bg-indigo-600 text-white'
                    : isPast
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {isPast ? '✓' : phase.id}
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm">
                  PHASE {phase.id}｜{phase.title}
                </div>
                <div className="text-xs text-gray-500">{phase.period}</div>
              </div>
              <span className="text-gray-400">{isExpanded ? '▲' : '▼'}</span>
            </button>
            {isExpanded && (
              <div className="px-4 pb-4">
                <p className="text-sm text-gray-600 mb-3">{phase.description}</p>
                <ul className="space-y-1">
                  {phase.items.map((item, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-gray-400 mt-0.5">•</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                {!isCurrent && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPhaseChange(phase.id);
                    }}
                    className="mt-3 text-xs text-indigo-600 hover:underline"
                  >
                    このフェーズに変更する
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
