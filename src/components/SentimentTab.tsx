import React from 'react';
import { CATEGORY_DISTRIBUTION, MOCK_VIDEOS } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Smile, PieChart as PieIcon, Layers } from 'lucide-react';

export const SentimentTab: React.FC = () => {
  const sentimentCounts = {
    Positive: MOCK_VIDEOS.filter(v => v.sentiment === 'Positive').length,
    Neutral: MOCK_VIDEOS.filter(v => v.sentiment === 'Neutral').length,
    Negative: MOCK_VIDEOS.filter(v => v.sentiment === 'Negative').length,
  };

  const sentimentData = [
    { name: 'Positive', count: sentimentCounts.Positive, fill: '#10b981' },
    { name: 'Neutral', count: sentimentCounts.Neutral, fill: '#3b82f6' },
    { name: 'Negative', count: sentimentCounts.Negative, fill: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
          <Layers className="w-5 h-5 text-red-500" />
          Category Distribution & Sentiment Analysis
        </h2>
        <p className="text-sm text-slate-300 mt-1">
          Analyzing video categories and comment sentiment across cultures reveals high concentrations of Music and Entertainment in all three regions (India, Russia, and the UK). Sentiment analysis using lexicon models (`RSentiment` and `sentimentr` in Rmd files) indicates predominantly positive sentiment for music releases, while news and political commentary generate higher proportions of negative user sentiment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Share Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-blue-500" />
            Category Percentage Share by Region (%)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CATEGORY_DISTRIBUTION}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="category" stroke="#94a3b8" tick={{ fontSize: 10 }} />
                <YAxis stroke="#94a3b8" unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                />
                <Legend />
                <Bar dataKey="IN" fill="#ef4444" name="India (IN)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="RU" fill="#3b82f6" name="Russia (RU)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="UK" fill="#10b981" name="UK" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <Smile className="w-5 h-5 text-emerald-500" />
            Comment Sentiment Classification Breakdown
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sentimentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                />
                <Bar dataKey="count" fill="#3b82f6" name="Video Count" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
