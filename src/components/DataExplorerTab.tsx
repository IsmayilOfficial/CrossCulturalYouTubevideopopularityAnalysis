import React, { useState } from 'react';
import { MOCK_VIDEOS } from '../data/mockData';
import { Search, Database, Filter, Eye, ThumbsUp, MessageSquare } from 'lucide-react';

export const DataExplorerTab: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState<'ALL' | 'IN' | 'RU' | 'UK'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const categories = Array.from(new Set(MOCK_VIDEOS.map(v => v.category)));

  const filtered = MOCK_VIDEOS.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          v.channelTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = regionFilter === 'ALL' || v.country === regionFilter;
    const matchesCategory = categoryFilter === 'ALL' || v.category === categoryFilter;
    return matchesSearch && matchesRegion && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 w-full md:w-96">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search video title or channel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-red-500"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto justify-end flex-wrap gap-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400">Region:</span>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value as any)}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-red-500"
            >
              <option value="ALL">All Regions</option>
              <option value="IN">India (IN)</option>
              <option value="RU">Russia (RU)</option>
              <option value="UK">United Kingdom (UK)</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400">Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-red-500"
            >
              <option value="ALL">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-lg overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-red-500" />
            <h3 className="text-base font-semibold text-slate-100">Trending Video Dataset Explorer</h3>
          </div>
          <span className="text-xs text-slate-400">Showing {filtered.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/50">
                <th className="p-4">Video Title</th>
                <th className="p-4">Channel</th>
                <th className="p-4">Category</th>
                <th className="p-4">Country</th>
                <th className="p-4 text-right">Views</th>
                <th className="p-4 text-right">Likes</th>
                <th className="p-4 text-right">Comments</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filtered.map((video) => (
                <tr key={video.id} className="hover:bg-slate-800/30">
                  <td className="p-4 font-medium max-w-xs truncate" title={video.title}>
                    {video.title}
                  </td>
                  <td className="p-4 text-slate-300">{video.channelTitle}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-slate-800 text-red-400">
                      {video.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-slate-800 text-slate-300">
                      {video.country}
                    </span>
                  </td>
                  <td className="p-4 text-right font-semibold text-blue-400">{video.views.toLocaleString()}</td>
                  <td className="p-4 text-right font-semibold text-emerald-400">{video.likes.toLocaleString()}</td>
                  <td className="p-4 text-right font-semibold text-amber-400">{video.commentCount.toLocaleString()}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No videos found matching your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
