import React, { useState } from 'react';
import { MOCK_VIDEOS, VideoItem } from '../data/mockData';
import { Award, Eye, ThumbsUp, ThumbsDown, MessageSquare, Filter, Globe } from 'lucide-react';

export const LeaderboardTab: React.FC = () => {
  const [regionFilter, setRegionFilter] = useState<'ALL' | 'IN' | 'RU' | 'UK'>('ALL');
  const [metricFilter, setMetricFilter] = useState<'views' | 'likes' | 'dislikes'>('views');

  const filtered = regionFilter === 'ALL'
    ? MOCK_VIDEOS
    : MOCK_VIDEOS.filter(v => v.country === regionFilter);

  const sorted = [...filtered].sort((a, b) => {
    if (metricFilter === 'views') return b.views - a.views;
    if (metricFilter === 'likes') return b.likes - a.likes;
    return b.dislikes - a.dislikes;
  });

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Award className="w-5 h-5 text-red-500" />
          <h2 className="text-base font-semibold text-slate-100">Top Trending Video Leaderboards</h2>
        </div>

        <div className="flex items-center space-x-3 flex-wrap gap-y-2">
          {/* Metric Selector */}
          <div className="flex bg-slate-800 rounded-xl p-1">
            {(['views', 'likes', 'dislikes'] as const).map(m => (
              <button
                key={m}
                onClick={() => setMetricFilter(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  metricFilter === m ? 'bg-red-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Country Selector */}
          <div className="flex bg-slate-800 rounded-xl p-1">
            {(['ALL', 'IN', 'RU', 'UK'] as const).map(c => (
              <button
                key={c}
                onClick={() => setRegionFilter(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  regionFilter === c ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {c === 'ALL' ? 'All' : c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video List */}
      <div className="space-y-4">
        {sorted.map((video, index) => (
          <div
            key={video.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-slate-700 transition-all shadow-lg"
          >
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-sm text-red-500 shrink-0">
                #{index + 1}
              </div>
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="w-28 h-16 object-cover rounded-xl shrink-0"
              />
              <div>
                <h3 className="text-sm font-semibold text-slate-100 line-clamp-1">{video.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{video.channelTitle} • <span className="text-red-400">{video.category}</span></p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300">
                    {video.country === 'IN' ? '🇮🇳 India' : video.country === 'RU' ? '🇷🇺 Russia' : '🇬🇧 UK'}
                  </span>
                  <span className="text-[11px] text-slate-400">Trending: {video.trendingDate}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-sm w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
              <div className="text-right">
                <div className="flex items-center space-x-1.5 text-blue-400 font-semibold">
                  <Eye className="w-4 h-4" />
                  <span>{video.views.toLocaleString()}</span>
                </div>
                <span className="text-[10px] text-slate-400">Views</span>
              </div>

              <div className="text-right">
                <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
                  <ThumbsUp className="w-4 h-4" />
                  <span>{video.likes.toLocaleString()}</span>
                </div>
                <span className="text-[10px] text-slate-400">Likes</span>
              </div>

              <div className="text-right">
                <div className="flex items-center space-x-1.5 text-amber-400 font-semibold">
                  <MessageSquare className="w-4 h-4" />
                  <span>{video.commentCount.toLocaleString()}</span>
                </div>
                <span className="text-[10px] text-slate-400">Comments</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
