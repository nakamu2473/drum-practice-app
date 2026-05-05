import { useState } from 'react';
import { dailyMenu } from '../data/roadmap';

interface Props {
  currentPhase: number;
}

export function TodayPractice({ currentPhase }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const day = new Date().getDay();
  const isWeekend = day === 0 || day === 6;
  const phaseMenu = dailyMenu[currentPhase] ?? dailyMenu[1];
  const menu = isWeekend ? phaseMenu.weekend : phaseMenu.weekday;
  const totalMinutes = menu.reduce((sum, item) => sum + item.minutes, 0);

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
        📋 今日の練習メニュー
        <span className="text-sm font-normal text-gray-500">
          ({isWeekend ? '週末がっつり' : '平日5分'})
        </span>
      </h2>
      <div className="text-sm text-gray-500 mb-3">合計 {totalMinutes}分 ─ Phase {currentPhase}</div>
      <ul className="space-y-2">
        {menu.map((item, i) => (
          <li key={i}>
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              className="w-full flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left"
            >
              <span className="text-sm">{item.task}</span>
              <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{item.minutes}分</span>
            </button>
            {openIdx === i && (
              <div className="mt-1 px-3 py-2 text-xs text-gray-600 bg-indigo-50 rounded-lg">
                💡 {item.guide}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
