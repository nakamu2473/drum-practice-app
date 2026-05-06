import { ActiveHand } from '../hooks/useGuidedPractice';

interface Props {
  activeHand: ActiveHand;
  isAccent: boolean;
}

export function DrumVisual({ activeHand, isAccent }: Props) {
  const leftActive = activeHand === 'left' || activeHand === 'both';
  const rightActive = activeHand === 'right' || activeHand === 'both';

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-center gap-6">
        {/* 左手 */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-xs font-medium text-gray-500">L</div>
          {/* スティック */}
          <div
            className={`transition-all duration-75 ${
              leftActive ? '-translate-y-0 rotate-0' : '-rotate-12 translate-y-1'
            }`}
          >
            <svg width="40" height="80" viewBox="0 0 40 80">
              {/* スティック本体 */}
              <line
                x1="20" y1="5" x2="20" y2="65"
                stroke={leftActive ? '#4f46e5' : '#9ca3af'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* チップ */}
              <circle
                cx="20" cy="5"
                r={leftActive && isAccent ? 5 : 3}
                fill={leftActive ? '#4f46e5' : '#9ca3af'}
              />
              {/* グリップ */}
              <line
                x1="20" y1="55" x2="20" y2="75"
                stroke={leftActive ? '#6366f1' : '#d1d5db'}
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          {/* パッド */}
          <div
            className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-75 ${
              leftActive
                ? isAccent
                  ? 'bg-indigo-500 border-indigo-600 scale-110'
                  : 'bg-indigo-400 border-indigo-500 scale-105'
                : 'bg-gray-100 border-gray-300'
            }`}
          >
            <span className={`text-2xl font-bold ${leftActive ? 'text-white' : 'text-gray-300'}`}>
              L
            </span>
          </div>
        </div>

        {/* 中央のインジケーター */}
        <div className="flex flex-col items-center gap-1">
          {isAccent && activeHand && (
            <div className="text-xs font-bold text-orange-500 animate-ping">強</div>
          )}
        </div>

        {/* 右手 */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-xs font-medium text-gray-500">R</div>
          {/* スティック */}
          <div
            className={`transition-all duration-75 ${
              rightActive ? '-translate-y-0 rotate-0' : 'rotate-12 translate-y-1'
            }`}
          >
            <svg width="40" height="80" viewBox="0 0 40 80">
              <line
                x1="20" y1="5" x2="20" y2="65"
                stroke={rightActive ? '#dc2626' : '#9ca3af'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle
                cx="20" cy="5"
                r={rightActive && isAccent ? 5 : 3}
                fill={rightActive ? '#dc2626' : '#9ca3af'}
              />
              <line
                x1="20" y1="55" x2="20" y2="75"
                stroke={rightActive ? '#ef4444' : '#d1d5db'}
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          {/* パッド */}
          <div
            className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-75 ${
              rightActive
                ? isAccent
                  ? 'bg-red-500 border-red-600 scale-110'
                  : 'bg-red-400 border-red-500 scale-105'
                : 'bg-gray-100 border-gray-300'
            }`}
          >
            <span className={`text-2xl font-bold ${rightActive ? 'text-white' : 'text-gray-300'}`}>
              R
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
