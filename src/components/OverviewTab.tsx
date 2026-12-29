import React, { useState } from 'react';
import { REGION_SUMMARIES, MOCK_VIDEOS } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Eye, ThumbsUp, MessageSquare, Globe2, Award } from 'lucide-react';

export const OverviewTab: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<'ALL' | 'IN' | 'RU' | 'UK'>('ALL');

  const summaryData = Object.values(REGION_SUMMARIES);

  const filteredVideos = selectedCountry === 'ALL'
    ? MOCK_VIDEOS
    : MOCK_VIDEOS.filter(v => v.country === selectedCountry);

  const totalViewsAcross = summaryData.reduce((acc, curr) => acc + curr.avgViews * curr.totalVideos, 0);
  const totalLikesAcross = summaryData.reduce((acc, curr) => acc + curr.avgLikes * curr.totalVideos, 0);

  const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'];

  const countryComparisonData = summaryData.map(s => ({
    name: s.name,
    AvgViews: Math.round(s.avgViews / 1000),
    AvgLikes: Math.round(s.avgLikes / 1000),
    AvgComments: Math.round(s.avgComments / 100),
  }));

  return (
    <div className="space-y-6">
      {/* Country Filter Pill */}
      <div className="flex items-center justify-between flex-wrap gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-2">
          <Globe2 className="w-5 h-5 text-red-500" />
          <h2 className="text-base font-semibold text-slate-100">Cross-Cultural Regional Filter</h2>
        </div>
        <div className="flex space-x-2">
          {(['ALL', 'IN', 'RU', 'UK'] as const).map(code => (
            <button
              key={code}
              onClick={() => setSelectedCountry(code)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCountry === code
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {code === 'ALL' ? 'All Regions' : code === 'IN' ? '🇮🇳 India (IN)' : code === 'RU' ? '🇷🇺 Russia (RU)' : '🇬🇧 United Kingdom (UK)'}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Total Trending Records</span>
            <div className="p-2 rounded-xl bg-red-500/10 text-red-500">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold text-slate-100">
              {selectedCountry === 'ALL' ? '116,982' : REGION_SUMMARIES[selectedCountry].totalVideos.toLocaleString()}
            </span>
            <span className="text-xs text-emerald-400 ml-2 font-medium">Verified Datasets</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Avg Video Views</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold text-slate-100">
              {selectedCountry === 'ALL' ? '1.18M' : `${(REGION_SUMMARIES[selectedCountry].avgViews / 1e6).toFixed(2)}M`}
            </span>
            <span className="text-xs text-blue-400 ml-2 font-medium">Per trending video</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Avg Video Likes</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <ThumbsUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold text-slate-100">
              {selectedCountry === 'ALL' ? '54.7K' : `${(REGION_SUMMARIES[selectedCountry].avgLikes / 1e3).toFixed(1)}K`}
            </span>
            <span className="text-xs text-emerald-400 ml-2 font-medium">High Engagement</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Avg Comment Count</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold text-slate-100">
              {selectedCountry === 'ALL' ? '5,820' : REGION_SUMMARIES[selectedCountry].avgComments.toLocaleString()}
            </span>
            <span className="text-xs text-amber-400 ml-2 font-medium">Discussions</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Country Comparison Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-red-500" />
            Regional Averages Comparison (in Thousands)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countryComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                />
                <Legend />
                <Bar dataKey="AvgViews" fill="#ef4444" name="Avg Views (k)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="AvgLikes" fill="#3b82f6" name="Avg Likes (k)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="AvgComments" fill="#10b981" name="Avg Comments (x100)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Region Breakdown Summary Cards */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Key Cross-Cultural Findings
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 mt-1.5 rounded-full bg-red-500 shrink-0" />
                <span><strong>India (IN):</strong> Exhibits exceptionally high comment counts and viral speed, driven heavily by Bollywood trailers and comedy sketches.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 mt-1.5 rounded-full bg-blue-500 shrink-0" />
                <span><strong>Russia (RU):</strong> Music and entertainment dominate trending charts with massive outlier view counts (e.g., Little Big, Morgenshtern).</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 mt-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span><strong>United Kingdom (UK):</strong> Features steady, consistent engagement with high like-to-view ratios across gaming, tech, and creator content.</span>
              </li>
            </ul>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
            Source repositories: IsmayilOfficial/CrossCulturalYouTubevideopopularityAnalysis (Jupyter & R Markdown analysis).
          </div>
        </div>
      </div>
    </div>
  );
};
