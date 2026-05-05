import { useState, useCallback } from 'react';
import { dailyMenu } from '../data/roadmap';

interface Props {
  currentPhase: number;
}

export function StartButton({ currentPhase }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleStart = useCallback(() => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const day = new Date().getDay();
    const isWeekend = day === 0 || day === 6;
    const phaseMenu = dailyMenu[currentPhase] ?? dailyMenu[1];
    const menu = isWeekend ? phaseMenu.weekend : phaseMenu.weekday;
    const totalMinutes = menu.reduce((sum, item) => sum + item.minutes, 0);

    const text = [
      `練習を始めます。今日のメニューは合計${totalMinutes}分です。`,
      ...menu.map((item, i) => `${i + 1}つ目、${item.task}、${item.minutes}分。`),
      'がんばっていこう！',
    ].join(' ');

    // 最もシンプルなパターン: 1つのUtteranceに全文結合
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    u.rate = 1.0;
    u.pitch = 1.0;
    u.volume = 1.0;
    u.onend = () => setIsPlaying(false);
    u.onerror = (e) => {
      console.error('Speech error:', e);
      setIsPlaying(false);
    };

    setIsPlaying(true);
    window.speechSynthesis.speak(u);
  }, [isPlaying, currentPhase]);

  return (
    <button
      onClick={handleStart}
      className={`w-full py-4 rounded-xl text-lg font-bold transition-all shadow-md ${
        isPlaying
          ? 'bg-gray-500 text-white hover:bg-gray-600'
          : 'bg-green-500 text-white hover:bg-green-600 active:scale-95'
      }`}
    >
      {isPlaying ? '⏹ ストップ' : '▶ スタート'}
    </button>
  );
}
