let _audioCtx: AudioContext | null = null;

export function unlockAudio() {
  if (!_audioCtx) {
    _audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  if (_audioCtx.state === 'suspended') {
    _audioCtx.resume();
  }
}

let _queue: string[] = [];
let _stopped = false;
let _onAllDone: (() => void) | null = null;

function speakOne(text: string, onEnd: () => void) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = 1.05;
  u.pitch = 1.1;
  u.volume = 1.0;
  u.onend = onEnd;
  u.onerror = onEnd;
  window.speechSynthesis.speak(u);
}

function next() {
  if (_stopped || _queue.length === 0) {
    if (_onAllDone) _onAllDone();
    _onAllDone = null;
    return;
  }
  const text = _queue.shift()!;
  speakOne(text, () => next());
}

export function speakAll(texts: string[], onDone?: () => void) {
  if (!window.speechSynthesis) return;
  _stopped = false;
  _onAllDone = onDone || null;
  _queue = texts.slice(1);

  // 最初の1文はユーザージェスチャ内で即実行（setTimeoutなし）
  window.speechSynthesis.cancel();
  speakOne(texts[0], () => next());
}

export function stopSpeech() {
  _stopped = true;
  _queue = [];
  _onAllDone = null;
  window.speechSynthesis.cancel();
}
