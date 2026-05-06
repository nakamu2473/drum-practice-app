import { useRef, useState, useCallback } from 'react';

interface PracticeStep {
  type: 'speech' | 'metronome';
  /** speech時のテキスト */
  text?: string;
  /** metronome時のBPM */
  bpm?: number;
  /** metronome時の小節数（4拍×n小節） */
  bars?: number;
  /** 右手の拍（0-indexed）: 高めの音 */
  rightBeats?: number[];
  /** 左手の拍（0-indexed）: 低めの音 */
  leftBeats?: number[];
  /** アクセントを置く拍（0-indexed）: 音量大 */
  accentBeats?: number[];
  /** UIに表示するラベル */
  label?: string;
}

export type ActiveHand = 'right' | 'left' | 'both' | null;

export function useGuidedPractice() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentLabel, setCurrentLabel] = useState('');
  const [activeHand, setActiveHand] = useState<ActiveHand>(null);
  const [isAccentBeat, setIsAccentBeat] = useState(false);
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

  /** 右手の音（高め） */
  function playRight(time: number, accent: boolean) {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 1000;
    const vol = accent ? 0.7 : 0.4;
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
    osc.start(time);
    osc.stop(time + 0.04);
  }

  /** 左手の音（低め） */
  function playLeft(time: number, accent: boolean) {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 700;
    const vol = accent ? 0.7 : 0.4;
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
    osc.start(time);
    osc.stop(time + 0.04);
  }

  /** 通常クリック音 */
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
    const rightBeats = step.rightBeats;
    const leftBeats = step.leftBeats;
    const accentBeats = step.accentBeats || [];

    const ctx = getAudioCtx();

    for (let i = 0; i < totalBeats; i++) {
      if (stoppedRef.current) return;

      const beatInBar = i % 4;
      const isAccent = accentBeats.includes(beatInBar);
      const now = ctx.currentTime + 0.01;

      if (rightBeats && leftBeats) {
        // 右手・左手を音色で区別
        if (rightBeats.includes(beatInBar)) {
          playRight(now, isAccent);
          setActiveHand('right');
        } else if (leftBeats.includes(beatInBar)) {
          playLeft(now, isAccent);
          setActiveHand('left');
        }
      } else {
        // 通常クリック（アクセント練習など：両手交互）
        playClick(now, isAccent);
        setActiveHand(beatInBar % 2 === 0 ? 'right' : 'left');
      }
      setIsAccentBeat(isAccent);

      await wait(interval);
      setActiveHand(null);
      setIsAccentBeat(false);
    }
  }

  async function runSteps(steps: PracticeStep[]) {
    stoppedRef.current = false;
    setIsRunning(true);

    for (const step of steps) {
      if (stoppedRef.current) break;

      if (step.type === 'speech' && step.text) {
        setCurrentLabel(step.text);
        await speakSync(step.text);
        await wait(300);
      } else if (step.type === 'metronome') {
        setCurrentLabel(step.label || `♩ BPM${step.bpm || 60}`);
        await wait(400);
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

  return { isRunning, currentLabel, activeHand, isAccentBeat, runSteps, stop, getAudioCtx };
}

// Phase 1 平日の練習シーケンス（約5分）
export function getPhase1WeekdaySequence(): PracticeStep[] {
  return [
    // === グリップ確認（音声のみ） ===
    {
      type: 'speech',
      text: '練習を始めます。まずグリップを確認。スティックの下3分の1を親指と人差し指でつまんで、残りは添えるだけ。卵を持つ力加減で。',
    },

    // === 基礎打ち①: シングルストローク RLRL（30秒 = 4小節） ===
    {
      type: 'speech',
      text: 'では基礎打ち。最初はシングルストローク。右左交互に。高い音が右、低い音が左です。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      rightBeats: [0, 2],
      leftBeats: [1, 3],
      label: '① シングルストローク R L R L',
    },

    // === 基礎打ち②: ダブルストローク RRLL（30秒 = 4小節） ===
    {
      type: 'speech',
      text: '次、ダブルストローク。右右左左。同じ手で2回ずつ打ちます。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      rightBeats: [0, 1],
      leftBeats: [2, 3],
      label: '② ダブルストローク R R L L',
    },

    // === 基礎打ち③: パラディドル RLRR LRLL（30秒 = 4小節） ===
    {
      type: 'speech',
      text: '次、パラディドル。右左右右、左右左左。ちょっと難しいけどゆっくりで大丈夫。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      rightBeats: [0, 2, 3],
      leftBeats: [1],
      label: '③ パラディドル R L R R',
    },

    // === アクセント移動①: 1拍目アクセント（4小節） ===
    {
      type: 'speech',
      text: '次はアクセント練習。1拍目を強く。音が大きくなる拍を強く打って。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      accentBeats: [0],
      label: '④ アクセント: 強 弱 弱 弱',
    },

    // === アクセント移動②: 2拍目（4小節） ===
    {
      type: 'speech',
      text: '次は2拍目を強く。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      accentBeats: [1],
      label: '④ アクセント: 弱 強 弱 弱',
    },

    // === アクセント移動③: 3拍目（4小節） ===
    {
      type: 'speech',
      text: '3拍目。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      accentBeats: [2],
      label: '④ アクセント: 弱 弱 強 弱',
    },

    // === アクセント移動④: 4拍目（4小節） ===
    {
      type: 'speech',
      text: '4拍目。',
    },
    {
      type: 'metronome',
      bpm: 60,
      bars: 4,
      accentBeats: [3],
      label: '④ アクセント: 弱 弱 弱 強',
    },

    // === シングルストローク少し速く（4小節） ===
    {
      type: 'speech',
      text: '最後にシングルストロークをちょっとだけ速く。BPM70。',
    },
    {
      type: 'metronome',
      bpm: 70,
      bars: 4,
      rightBeats: [0, 2],
      leftBeats: [1, 3],
      label: '⑤ シングルストローク BPM70',
    },

    // === 終了 ===
    {
      type: 'speech',
      text: 'お疲れさま！今日の練習おしまい。いい感じだったっちゃ！',
    },
  ];
}
