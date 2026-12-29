import React from 'react';
import { TITLE_LENGTH_ANALYSIS } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { Type, FileText } from 'lucide-react';

export const TitleLengthTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
          <Type className="w-5 h-5 text-red-500" />
          Title & Description Length Impact on YouTube Popularity
        </h2>
        <p className="text-sm text-slate-300 mt-1">
          Based on the notebook analysis (`descriptionLengthAnalysis.ipynb` & `correlation&Title length analysis.ipynb`), videos with title lengths between 40 and 60 characters consistently achieve optimal viewership and engagement rates. Titles that are too short lack context, while excessively long titles suffer from truncation and reduced click-through rates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Title Length vs Views */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <Type className="w-5 h-5 text-blue-500" />
            Average Views by Title Character Length
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TITLE_LENGTH_ANALYSIS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="lengthRange" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip
                  formatter={(val: any) => [`${Number(val).toLocaleString()} views`, 'Avg Views']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                />
                <Bar dataKey="avgViews" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Title Length vs Engagement Rate */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-500" />
            Engagement Rate (%) by Title Length
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TITLE_LENGTH_ANALYSIS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="lengthRange" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" unit="%" />
                <Tooltip
                  formatter={(val: any) => [`${val}%`, 'Engagement Rate']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                />
                <Line type="monotone" dataKey="engagementRate" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
