import React, { useState } from 'react';
import { Sparkles, X, Loader2, Bot } from 'lucide-react';

interface AiInsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiInsightsModal: React.FC<AiInsightsModalProps> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);
  const [country, setCountry] = useState('India, Russia, and the UK');
  const [topic, setTopic] = useState('engagement correlations and viral triggers');

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setLoading(true);
    setInsight(null);
    try {
      const res = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country, topic }),
      });
      const data = await res.json();
      if (res.ok) {
        setInsight(data.insight);
      } else {
        setInsight(data.error || 'Failed to fetch AI insights.');
      }
    } catch (err: any) {
      setInsight('Error connecting to server AI endpoint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 flex items-center justify-center text-white">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Gemini AI Cross-Cultural Analyst</h2>
            <p className="text-xs text-slate-400">Powered by server-side Gemini AI model</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Target Region / Scope</label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-red-500"
              placeholder="e.g. India, Russia, UK"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Analysis Focus Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-red-500"
              placeholder="e.g. title lengths and viral engagement"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white font-semibold text-sm shadow-lg shadow-red-600/20 hover:from-red-500 hover:to-amber-500 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating AI Insights...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Deep AI Analysis</span>
              </>
            )}
          </button>
        </div>

        {insight && (
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed max-h-64 overflow-y-auto">
            <div className="flex items-center space-x-2 mb-2 text-red-400 font-semibold">
              <Bot className="w-4 h-4" />
              <span>AI Data Scientist Report:</span>
            </div>
            <p className="whitespace-pre-line">{insight}</p>
          </div>
        )}
      </div>
    </div>
  );
};
