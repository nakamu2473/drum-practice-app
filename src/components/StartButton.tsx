import { useCallback } from 'react';
import { useGuidedPractice, getPhase1WeekdaySequence } from '../hooks/useGuidedPractice';
import { DrumVisual } from './DrumVisual';

interface Props {
  currentPhase: number;
}

export function StartButton({ currentPhase: _currentPhase }: Props) {
  const { isRunning, currentLabel, activeHand, isAccentBeat, runSteps, stop, getAudioCtx } = useGuidedPractice();

  const handleStart = useCallback(() => {
    if (isRunning) {
      stop();
      return;
    }

    // ユーザージェスチャ内でAudioContextをunlock（Chrome/iOS対策）
    const ctx = getAudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.value = 0;
    osc.start();
    osc.stop(ctx.currentTime + 0.01);

    // TODO: フェーズ・曜日に応じてシーケンスを切替
    const sequence = getPhase1WeekdaySequence();
    runSteps(sequence);
  }, [isRunning, stop, runSteps, getAudioCtx]);

  return (
    <div className="space-y-3">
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

      {isRunning && (
        <>
          <DrumVisual activeHand={activeHand} isAccent={isAccentBeat} />
          {currentLabel && (
            <div className="text-center text-sm text-gray-600 bg-green-50 rounded-lg py-2 px-3">
              {currentLabel}
            </div>
          )}
        </>
      )}
    </div>
  );
}
