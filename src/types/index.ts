export interface PracticeRecord {
  id: string;
  date: string; // YYYY-MM-DD
  rating: '◎' | '△' | '×';
  phase: number;
  memo?: string;
}

export interface PhaseItem {
  text: string;
  done?: boolean;
}

export interface Phase {
  id: number;
  title: string;
  period: string;
  description: string;
  items: PhaseItem[];
}

export type Tab = 'home' | 'log' | 'metronome' | 'roadmap';
