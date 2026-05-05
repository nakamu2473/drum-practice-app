import { useCallback } from 'react';
import { useGuidedPractice, getPhase1WeekdaySequence } from '../hooks/useGuidedPractice';

interface Props {
  currentPhase: number;
}

export function StartButton({ currentPhase: _currentPhase }: Props) {
  const { isRunning, currentLabel, runSteps, stop } = useGuidedPractice();

  const handleStart = useCallback(() => {
    if (isRunning) {
      stop();
      return;
    }
    // TODO: フェーズ・曜日に応じてシーケンスを切替
    const sequence = getPhase1WeekdaySequence();
    runSteps(sequence);
  }, [isRunning, stop, runSteps]);

  return (
    <div className="space-y-2">
      <button
        onClick={handleStart}
        className={`w-full py-4 rounded-xl text-lg font-bold transition-all shadow-md ${
          isRunning
            ? 'bg-gray-500 text-white hover:bg-gray-600'
            : 'bg-green-500 text-white hover:bg-green-600 active:scale-95'
        }`}
      >
        {isRunning ? '⏹ ストップ' : '▶ スタート'}
      </button>
      {isRunning && currentLabel && (
        <div className="text-center text-sm text-gray-600 bg-green-50 rounded-lg py-2 px-3 animate-pulse">
          {currentLabel}
        </div>
      )}
    </div>
  );
}
