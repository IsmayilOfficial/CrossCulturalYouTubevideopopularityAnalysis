import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { OverviewTab } from './components/OverviewTab';
import { CorrelationTab } from './components/CorrelationTab';
import { TitleLengthTab } from './components/TitleLengthTab';
import { LeaderboardTab } from './components/LeaderboardTab';
import { SentimentTab } from './components/SentimentTab';
import { DataExplorerTab } from './components/DataExplorerTab';
import { AiInsightsModal } from './components/AiInsightsModal';

export function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAiModal={() => setIsAiModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'correlation' && <CorrelationTab />}
        {activeTab === 'title-analysis' && <TitleLengthTab />}
        {activeTab === 'leaderboards' && <LeaderboardTab />}
        {activeTab === 'sentiment' && <SentimentTab />}
        {activeTab === 'explorer' && <DataExplorerTab />}
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        Cross-Cultural YouTube Video Popularity Analysis • Migrated from GitHub Repository & R Markdown / Jupyter Pipelines
      </footer>

      <AiInsightsModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />
    </div>
  );
}

export default App;
