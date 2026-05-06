import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Streak } from './components/Streak';
import { StartButton } from './components/StartButton';
import { TodayPractice } from './components/TodayPractice';
import { PracticeLog } from './components/PracticeLog';
import { PracticeHistory } from './components/PracticeHistory';
import { Metronome } from './components/Metronome';
import { Roadmap } from './components/Roadmap';
import { useLocalStorage } from './hooks/useLocalStorage';
import { PracticeRecord, Tab } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [records, setRecords] = useLocalStorage<PracticeRecord[]>('drum-records', []);
  const [currentPhase, setCurrentPhase] = useLocalStorage<number>('drum-phase', 1);

  const handleSaveRecord = (record: PracticeRecord) => {
    setRecords((prev) => [...prev, record]);
  };

  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="pb-20 md:pb-0 md:flex-1 md:p-6">
        <div className="max-w-lg mx-auto p-4 space-y-4">
          <header className="text-center py-2">
            <h1 className="text-xl font-bold">🥁 ドラム練習</h1>
            <p className="text-xs text-gray-500">目標：「初恋」を夫氏とセッション</p>
          </header>

          {activeTab === 'home' && (
            <>
              <Streak records={records} />
              <StartButton currentPhase={currentPhase} />
              <TodayPractice currentPhase={currentPhase} />
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-indigo-600 font-bold">現在のフェーズ:</span>
                  <span>PHASE {currentPhase}</span>
                </div>
              </div>
            </>
          )}

          {activeTab === 'log' && (
            <>
              <PracticeLog currentPhase={currentPhase} onSave={handleSaveRecord} />
              <PracticeHistory records={records} onDelete={handleDeleteRecord} />
            </>
          )}

          {activeTab === 'metronome' && <Metronome />}

          {activeTab === 'roadmap' && (
            <Roadmap currentPhase={currentPhase} onPhaseChange={setCurrentPhase} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
