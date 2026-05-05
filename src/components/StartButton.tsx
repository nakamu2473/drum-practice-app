import { useState, useCallback, useRef } from 'react';
import { dailyMenu } from '../data/roadmap';

interface Props {
  currentPhase: number;
}

export function StartButton({ currentPhase }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const stoppedRef = useRef(false);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speakSequence = useCallback((texts: string[], onDone: () => void) => {
    let index = 0;

    function speakNext() {
      if (stoppedRef.current || index >= texts.length) {
        onDone();
        return;
      }
      const u = new SpeechSynthesisUtterance(texts[index]);
      u.lang = 'ja-JP';
      u.rate = 1.0;
      u.pitch = 1.0;
      u.volume = 1.0;
      u.onend = () => {
        index++;
        speakNext();
      };
      u.onerror = () => {
        index++;
        speakNext();
      };
      currentUtteranceRef.current = u;
      window.speechSynthesis.speak(u);
    }

    speakNext();
  }, []);

  const handleStart = useCallback(() => {
    if (isPlaying) {
      stoppedRef.current = true;
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    stoppedRef.current = false;

    const day = new Date().getDay();
    const isWeekend = day === 0 || day === 6;
    const phaseMenu = dailyMenu[currentPhase] ?? dailyMenu[1];
    const menu = isWeekend ? phaseMenu.weekend : phaseMenu.weekday;
    const totalMinutes = menu.reduce((sum, item) => sum + item.minutes, 0);

    const lines: string[] = [
      `練習を始めます。今日のメニューは合計${totalMinutes}分です。`,
    ];
    menu.forEach((item, i) => {
      lines.push(`${i + 1}つ目、${item.task}、${item.minutes}分。`);
      lines.push(item.guide);
    });
    lines.push('以上です。がんばっていこう！');

    setIsPlaying(true);
    // Chrome対策: cancel()を呼ばずに直接speak
    speakSequence(lines, () => setIsPlaying(false));
  }, [isPlaying, currentPhase, speakSequence]);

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
