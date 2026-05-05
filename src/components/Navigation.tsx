import { Tab } from '../types';

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'ホーム', icon: '🏠' },
  { id: 'log', label: '記録', icon: '📝' },
  { id: 'metronome', label: 'メトロノーム', icon: '🎵' },
  { id: 'roadmap', label: 'ロードマップ', icon: '🗺️' },
];

export function Navigation({ activeTab, onTabChange }: Props) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:static md:border-t-0 md:border-r md:w-48 md:h-screen">
      <div className="flex md:flex-col md:pt-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex flex-col items-center py-2 px-1 text-xs md:flex-row md:gap-3 md:px-4 md:py-3 md:text-sm transition-colors ${
              activeTab === tab.id
                ? 'text-indigo-600 bg-indigo-50'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-lg md:text-xl">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
