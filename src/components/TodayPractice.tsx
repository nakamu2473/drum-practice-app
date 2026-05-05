import { useState } from 'react';

interface Props {
  currentPhase: number;
}

const phase1Weekday = [
  {
    task: 'グリップ確認',
    description: 'スティックの下3分の1を親指と人差し指でつまむ。残りは添えるだけ。',
  },
  {
    task: 'シングルストローク（RLRL）',
    description: 'BPM60で右左交互に打つ。手首だけで、音量を左右そろえる。',
  },
  {
    task: 'ダブルストローク（RRLL）',
    description: '同じ手で2回ずつ。跳ね返りを使って2打目も均等に。',
  },
  {
    task: 'パラディドル（RLRR / LRLL）',
    description: '右左右右、左右左左。手順を覚えたらゆっくり繰り返す。',
  },
  {
    task: 'アクセント移動',
    description: '4打のうち強く打つ位置を1拍目→2→3→4と移動させる。',
  },
  {
    task: 'シングルストローク（BPM70）',
    description: '少しテンポを上げて仕上げ。雑にならない範囲で。',
  },
];

const phase1Weekend = [
  {
    task: 'ウォームアップ（基礎打ち）',
    description: 'シングル・ダブルストロークをBPM60〜70で体をほぐす。',
  },
  {
    task: 'シングルストローク強化',
    description: 'BPM60→65→70と徐々に上げていく。粒をそろえる。',
  },
  {
    task: 'ダブルストローク強化',
    description: '2打目の音量を1打目とそろえる。跳ね返りを活かす。',
  },
  {
    task: 'パラディドル応用',
    description: 'アクセントつきパラディドル。強拍を意識して叩く。',
  },
  {
    task: 'リズムゲーム動画で模倣',
    description: 'YouTubeの初心者向けドラム動画を見て真似。楽しむのが大事。',
  },
];

const phaseMenus: Record<number, { weekday: typeof phase1Weekday; weekend: typeof phase1Weekend }> = {
  1: { weekday: phase1Weekday, weekend: phase1Weekend },
  2: {
    weekday: [
      { task: '基礎打ちウォームアップ', description: 'シングル＆ダブルをBPM70で。' },
      { task: '8ビートパターン反復', description: 'ハイハット8分＋スネア2,4拍。足なしでもOK。' },
      { task: 'バスドラ＋手の分離練習', description: '右足で1,3拍を踏みながら手を動かす。' },
    ],
    weekend: [
      { task: '基礎打ちウォームアップ', description: 'シングル＆ダブルをBPM80で。' },
      { task: '8ビート（BPM80〜90）', description: '3点セットで安定して4小節続ける。' },
      { task: '簡単な曲に合わせて叩く', description: '好きな曲で8ビート。合わなくてもOK。' },
      { task: '「初恋」を聴いてリズム確認', description: 'ドラムの音に集中して聴く。エアドラムでも。' },
    ],
  },
  3: {
    weekday: [
      { task: '基礎打ちウォームアップ', description: 'シングル、パラディドルをBPM80で。' },
      { task: '「初恋」パート練習', description: '取り組み中のセクションを2小節ずつ。' },
      { task: 'フィルイン練習', description: 'タカタカドンの基本フィルを繰り返す。' },
    ],
    weekend: [
      { task: '基礎打ちウォームアップ', description: 'BPM80〜90でしっかり。' },
      { task: '「初恋」セクション練習', description: 'Aメロ、Bメロ、サビを分けて練習。' },
      { task: 'フィルイン＋つなぎ練習', description: 'セクション変わり目のフィルを重点的に。' },
      { task: '通し練習（BPM70〜75）', description: '間違えても止まらず最後まで。' },
    ],
  },
  4: {
    weekday: [
      { task: '基礎打ちウォームアップ', description: 'BPM90で体を温める。' },
      { task: '「初恋」通し練習', description: '最初から最後まで。テンポキープ最優先。' },
      { task: '苦手パート反復', description: '引っかかった箇所を5回連続ノーミスまで。' },
    ],
    weekend: [
      { task: 'ウォームアップ', description: '基礎打ち＋ストレッチ。' },
      { task: '「初恋」フル通し×3回', description: '1回目確認、2回目安定、3回目本番。' },
      { task: 'セッション想定で録音', description: 'カラオケや音源に合わせて本番気分で。' },
      { task: '録音聴き返し＆修正', description: 'ズレをメモして次回練習の重点に。' },
    ],
  },
};

export function TodayPractice({ currentPhase }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const day = new Date().getDay();
  const isWeekend = day === 0 || day === 6;
  const menus = phaseMenus[currentPhase] ?? phaseMenus[1];
  const menu = isWeekend ? menus.weekend : menus.weekday;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
        📋 今日の練習メニュー
        <span className="text-sm font-normal text-gray-500">
          ({isWeekend ? '週末がっつり' : '平日5分'})
        </span>
      </h2>
      <div className="text-sm text-gray-500 mb-3">Phase {currentPhase}</div>
      <ul className="space-y-2">
        {menu.map((item, i) => (
          <li key={i}>
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              className="w-full flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left"
            >
              <span className="text-sm">{item.task}</span>
              <span className="text-gray-400 text-xs">{openIdx === i ? '▲' : '▼'}</span>
            </button>
            {openIdx === i && (
              <div className="mt-1 px-3 py-2 text-xs text-gray-600 bg-indigo-50 rounded-lg">
                💡 {item.description}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
