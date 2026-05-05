import { Phase } from '../types';

export const phases: Phase[] = [
  {
    id: 1,
    title: '体を慣らす',
    period: '1〜3ヶ月',
    description: '「ドラムって楽しいかも」を体で覚える段階',
    items: [
      { text: 'グリップを固める（マッチドグリップ一択）' },
      { text: '両手で交互打ち（R L R L）をメトロノームに合わせる' },
      { text: 'BPM60からスタート、焦らない' },
      { text: 'スネア1個だけで練習OK、フルセット使わなくていい' },
      { text: '週1がっつりはリズムゲーム動画模倣でも◎' },
    ],
  },
  {
    id: 2,
    title: 'リズムの基礎を作る',
    period: '3〜6ヶ月',
    description: '「8ビート」が体に入る段階',
    items: [
      { text: '8ビート習得（ハイハット＋バスドラ＋スネアの基本パターン）' },
      { text: 'バスドラを足で踏みながら手を動かす練習' },
      { text: 'BPM80〜90で安定して叩けるを目標に' },
      { text: '簡単な曲に合わせて叩いてみる（童謡・シンプルなポップス）' },
      { text: '「初恋」の音源を聴いてリズム構造を意識し始める' },
    ],
  },
  {
    id: 3,
    title: '初恋に近づく',
    period: '6〜12ヶ月',
    description: '曲として叩ける感覚を掴む段階',
    items: [
      { text: '16ビート・シャッフルリズムに触れる' },
      { text: 'フィルイン（つなぎのフレーズ）を少しずつ覚える' },
      { text: '「初恋」のドラムパートをパーツ分解して練習' },
      { text: 'Aメロ→サビの順で少しずつ組み立てる' },
      { text: 'BPM70〜75で安定して通せるを目標に' },
    ],
  },
  {
    id: 4,
    title: 'セッション本番',
    period: '12ヶ月以降',
    description: '夫氏と音を合わせる段階',
    items: [
      { text: '「初恋」フル通し練習' },
      { text: '夫氏のギターと合わせてみる（ズレても気にしない）' },
      { text: '録音して聴き返す習慣をつける' },
      { text: 'セッション後に次の曲を決める' },
    ],
  },
];

export const dailyMenu: Record<number, { weekday: { task: string; minutes: number }[]; weekend: { task: string; minutes: number }[] }> = {
  1: {
    weekday: [
      { task: 'グリップ確認（マッチドグリップ）', minutes: 1 },
      { task: '両手交互打ち R L R L（BPM60）', minutes: 2 },
      { task: 'アクセント移動（強弱つける練習）', minutes: 2 },
    ],
    weekend: [
      { task: 'グリップ確認＋ストレッチ', minutes: 3 },
      { task: '両手交互打ち BPM60〜70', minutes: 10 },
      { task: 'シングルストローク強化', minutes: 10 },
      { task: 'リズムゲーム動画で模倣', minutes: 10 },
    ],
  },
  2: {
    weekday: [
      { task: '基礎打ちウォームアップ', minutes: 1 },
      { task: '8ビートパターン反復', minutes: 2 },
      { task: 'バスドラ＋手の分離練習', minutes: 2 },
    ],
    weekend: [
      { task: '基礎打ちウォームアップ', minutes: 5 },
      { task: '8ビート（BPM80〜90）', minutes: 15 },
      { task: '簡単な曲に合わせて叩く', minutes: 10 },
      { task: '「初恋」を聴いてリズム確認', minutes: 5 },
    ],
  },
  3: {
    weekday: [
      { task: '基礎打ちウォームアップ', minutes: 1 },
      { task: '「初恋」パート練習', minutes: 3 },
      { task: 'フィルイン練習', minutes: 1 },
    ],
    weekend: [
      { task: '基礎打ちウォームアップ', minutes: 5 },
      { task: '「初恋」セクション練習', minutes: 20 },
      { task: 'フィルイン＋つなぎ練習', minutes: 10 },
      { task: '通し練習（BPM70〜75）', minutes: 15 },
    ],
  },
  4: {
    weekday: [
      { task: '基礎打ちウォームアップ', minutes: 1 },
      { task: '「初恋」通し練習', minutes: 3 },
      { task: '苦手パート反復', minutes: 1 },
    ],
    weekend: [
      { task: 'ウォームアップ', minutes: 5 },
      { task: '「初恋」フル通し×3回', minutes: 20 },
      { task: 'セッション想定で録音', minutes: 15 },
      { task: '録音聴き返し＆修正', minutes: 10 },
    ],
  },
};
