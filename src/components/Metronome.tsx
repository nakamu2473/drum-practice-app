import { useMetronome } from '../hooks/useMetronome';

export function Metronome() {
  const { isPlaying, bpm, setBpm, toggle } = useMetronome();

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold mb-6 text-center">🎵 メトロノーム</h2>
      <div className="text-center mb-6">
        <div className="text-5xl font-bold text-indigo-600 mb-1">{bpm}</div>
        <div className="text-sm text-gray-500">BPM</div>
      </div>
      <input
        type="range"
        min="40"
        max="200"
        value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}
        className="w-full mb-6 accent-indigo-600"
      />
      <div className="flex justify-between text-xs text-gray-400 mb-6">
        <span>40</span>
        <span>120</span>
        <span>200</span>
      </div>
      <div className="flex gap-3 justify-center mb-4">
        {[60, 80, 100, 120].map((v) => (
          <button
            key={v}
            onClick={() => setBpm(v)}
            className={`px-3 py-1 rounded-full text-sm ${
              bpm === v ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <button
        onClick={toggle}
        className={`w-full py-4 rounded-xl text-lg font-bold transition-all ${
          isPlaying
            ? 'bg-red-500 text-white hover:bg-red-600'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        {isPlaying ? '⏹ ストップ' : '▶ スタート'}
      </button>
    </div>
  );
}
