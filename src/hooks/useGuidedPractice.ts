import { useRef, useState, useCallback } from 'react';

interface PracticeStep {
  type: 'speech' | 'metronome';
  /** speech時のテキスト */
  text?: string;
  /** metronome時のBPM */
  bpm?: number;
  /** metronome時の小節数（4拍×n小節） */
  bars?: number;
  /** metronome中に拍ごとに読み上げるパターン（例: ['右','左','右','左']） */
  callout?: string[];
  /** metronome中にアクセントを置く拍（0-indexed） */
  accentBeats?: number[];
}

export function useGuidedPractice() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentLabel, setCurrentLabel] = useState('');
  const stoppedRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timeoutRef = useRef<number | null>(null);

  function getAudioCtx() {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }

  function playClick(time: number, accent: boolean) {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = accent ? 1000 : 800;
    const vol = accent ? 0.6 : 0.3;
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
    osc.start(time);
    osc.stop(time + 0.05);
  }

  function speakSync(text: string): Promise<void> {
    return new Promise((resolve) => {
      if (stoppedRef.current) { resolve(); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP';
      u.rate = 1.0;
      u.pitch = 1.0;
      u.volume = 1.0;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    });
  }

  function wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      timeoutRef.current = window.setTimeout(resolve, ms);
    });
  }

  async function runMetronome(step: PracticeStep): Promise<void> {
    const bpm = step.bpm || 60;
    const bars = step.bars || 4;
    const totalBeats = bars * 4;
    const interval = 60000 / bpm;
    const callout = step.callout;
    const accentBeats = step.accentBeats || [0]; // default: 1拍目アクセント

    const ctx = getAudioCtx();

    for (let i = 0; i < totalBeats; i++) {
      if (stoppedRef.current) return;

      const beatInBar = i % 4;
      const isAccent = accentBeats.includes(beatInBar);
      playClick(ctx.currentTime + 0.01, isAccent);

      // コールアウト読み上げ（拍と同時に短い言葉）
      if (callout && callout.length > 0) {
        const word = callout[i % callout.length];
        if (word) {
          const u = new SpeechSynthesisUtterance(word);
          u.lang = 'ja-JP';
          u.rate = 1.5;
          u.pitch = 1.2;
          u.volume = 0.8;
          window.speechSynthesis.speak(u);
        }
      }

      await wait(interval);
    }
  }

  async function runSteps(steps: PracticeStep[]) {
    stoppedRef.current = false;
    setIsRunning(true);

    // 初回のspeakはユーザージェスチャ内で呼ぶ（Chrome対策）
    for (const step of steps) {
      if (stoppedRef.current) break;

      if (step.type === 'speech' && step.text) {
        setCurrentLabel(step.text);
        await speakSync(step.text);
        await wait(300);
      } else if (step.type === 'metronome') {
        setCurrentLabel(`♩ BPM${step.bpm || 60}`);
        await wait(500);
        await runMetronome(step);
      }
    }

    setIsRunning(false);
    setCurrentLabel('');
  }

  const stop = useCallback(() => {
    stoppedRef.current = true;
    window.speechSynthesis.cancel();
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsRunning(false);
    setCurrentLabel('');
  }, []);

  return { isRunning, currentLabel, runSteps, stop, getAudioCtx };
}

// Phase 1 平日の練習シーケンス
export function getPhase1WeekdaySequence(): PracticeStep[] {
  return [
    // グリップ確認
    {
      type: 'speech',
      text: '練習を始めます。まずグリップを確認しましょう。',
    },
    {
      type: 'speech',
      text: 'スティックの下から3分の1あたりを、親指と人差し指でつまみます。残りの指は軽く添えるだけ。卵を持つくらいの力で握ってください。',
    },
    {
      type: 'speech',
      text: 'OKですか？では両手交互打ちにいきます。BPM60、右左右左。メトロノームに合わせて打ってください。',
    },
    // 両手交互打ち（2分 = BPM60で8小節 × 2セット）
    {
      type: 'speech',
      text: '最初の1分。音に合わせて、右、左、右、左。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 8,
      callout: ['右', '左', '右', '左'],
      accentBeats: [0],
    },
    {
      type: 'speech',
      text: 'いい感じ。もう1分続けます。手首だけで打って、音の大きさを左右そろえましょう。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 8,
      callout: ['右', '左', '右', '左'],
      accentBeats: [0],
    },
    // アクセント移動（2分）
    {
      type: 'speech',
      text: '次はアクセント移動。4打ちのうち1打目だけ強く打ちます。強、弱、弱、弱。やってみましょう。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      callout: ['強', '弱', '弱', '弱'],
      accentBeats: [0],
    },
    {
      type: 'speech',
      text: '次は2打目を強くします。弱、強、弱、弱。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      callout: ['弱', '強', '弱', '弱'],
      accentBeats: [1],
    },
    {
      type: 'speech',
      text: '次は3打目。弱、弱、強、弱。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      callout: ['弱', '弱', '強', '弱'],
      accentBeats: [2],
    },
    {
      type: 'speech',
      text: '最後は4打目。弱、弱、弱、強。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      callout: ['弱', '弱', '弱', '強'],
      accentBeats: [3],
    },
    // 終了
    {
      type: 'speech',
      text: 'お疲れさま！今日の練習は終わりです。いい感じだったっちゃ！',
    },
  ];
}
