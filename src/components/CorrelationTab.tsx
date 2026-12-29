import React from 'react';
import { CORRELATION_MATRIX, MOCK_VIDEOS } from '../data/mockData';
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ZAxis } from 'recharts';
import { GitCommit, Info } from 'lucide-react';

export const CorrelationTab: React.FC = () => {
  const scatterData = MOCK_VIDEOS.map(v => ({
    title: v.title.substring(0, 30) + '...',
    views: Math.round(v.views / 1000000),
    likes: Math.round(v.likes / 10000),
    comments: Math.round(v.commentCount / 1000),
    country: v.country,
  }));

  return (
    <div className="space-y-6">
      {/* Explanation Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 mt-0.5">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-100">Statistical Correlation Insights</h2>
            <p className="text-sm text-slate-300 mt-1">
              As demonstrated in the R Markdown analyses (`code.Rmd`), correlation analysis across YouTube metrics reveals a strong positive correlation between <strong>Views and Likes</strong> (~0.79). Interestingly, the correlation between <strong>Views and Dislikes</strong> is significantly lower (~0.42), showing that viral reach does not scale linearly with negative user feedback.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Correlation Matrix Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <GitCommit className="w-5 h-5 text-red-500" />
            Correlation Matrix Heatmap
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="p-3">Metric</th>
                  <th className="p-3">Views</th>
                  <th className="p-3">Likes</th>
                  <th className="p-3">Dislikes</th>
                  <th className="p-3">Comments</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {CORRELATION_MATRIX.map((row) => (
                  <tr key={row.metric} className="hover:bg-slate-800/30">
                    <td className="p-3 font-medium text-slate-300">{row.metric}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${row.views > 0.7 ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-300'}`}>
                        {row.views.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${row.likes > 0.7 ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-300'}`}>
                        {row.likes.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-1 rounded text-xs font-semibold bg-slate-800 text-slate-300">
                        {row.dislikes.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${row.comments > 0.6 ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-800 text-slate-300'}`}>
                        {row.comments.toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Scatter Plot: Views vs Likes */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <GitCommit className="w-5 h-5 text-emerald-500" />
            Views (Millions) vs Likes (10k) Scatter
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis type="number" dataKey="views" name="Views (M)" stroke="#94a3b8" unit="M" />
                <YAxis type="number" dataKey="likes" name="Likes (10k)" stroke="#94a3b8" unit="x10k" />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                />
                <Scatter name="Videos" data={scatterData} fill="#ef4444" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
