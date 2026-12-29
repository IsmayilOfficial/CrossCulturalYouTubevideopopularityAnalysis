import React from 'react';
import { Globe, BarChart3, Sparkles, Youtube, Github } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAiModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenAiModal }) => {
  const navItems = [
    { id: 'overview', label: 'Overview & Compare' },
    { id: 'correlation', label: 'Correlation & Stats' },
    { id: 'title-analysis', label: 'Title & Length' },
    { id: 'leaderboards', label: 'Top Leaderboards' },
    { id: 'sentiment', label: 'Categories & Sentiment' },
    { id: 'explorer', label: 'Raw Data Explorer' },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/30">
              <Youtube className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                Cross-Cultural YouTube Analytics
              </h1>
              <p className="text-xs text-slate-400">Comparing India, Russia, and UK Trending Video Popularity</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenAiModal}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-sm font-medium shadow-lg shadow-red-600/20 hover:from-red-500 hover:to-amber-500 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Gemini AI Insights</span>
            </button>
            <a
              href="https://github.com/IsmayilOfficial/CrossCulturalYouTubevideopopularityAnalysis"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white text-sm font-medium transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repo</span>
            </a>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 overflow-x-auto py-2 scrollbar-none border-t border-slate-800/60">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
